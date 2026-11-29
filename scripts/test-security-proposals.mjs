import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const invitation = await readFile(new URL("../supabase/proposals/membership-invitations-proposal.sql", import.meta.url), "utf8");
const audit = await readFile(new URL("../supabase/proposals/admin-audit-log-proposal.sql", import.meta.url), "utf8");
const signPermissions = await readFile(new URL("../supabase/migrations/20261129205932_restrict_public_sign_columns.sql", import.meta.url), "utf8");

const has = (source, pattern, message) => assert.match(source, pattern, message);
const lacks = (source, pattern, message) => assert.doesNotMatch(source, pattern, message);

// Invitation proposal: scoped, one-time, hashed tokens; no browser access.
has(invitation, /create schema if not exists private/i, "Invitation storage must be in a private schema");
has(invitation, /token_hash bytea not null unique[\s\S]*octet_length\(token_hash\) = 32/i, "Store a 32-byte token hash, not a raw token");
has(invitation, /role in \('sponsor', 'municipality'\)/i, "Self-service invitations must exclude admin role");
has(invitation, /alter table private\.membership_invitation enable row level security/i, "Invitation table must enable RLS");
has(invitation, /grant select, insert, update on table private\.membership_invitation\s+to service_role/i, "Only trusted server role gets invitation operations");
lacks(invitation, /grant\s+(?:all|delete)\b[^;]*on\s+table/i, "Browser/public roles must never receive broad or delete table grants");
lacks(invitation, /grant\s+[^;]*\bdelete\b[^;]*on\s+table/i, "Invitation flow must not grant DELETE");
has(invitation, /confirmed email matching email_normalized/i, "Acceptance must verify the confirmed email");
has(invitation, /atomically claim/i, "Acceptance must consume invitation atomically");

// Audit proposal: admins read, server inserts, no mutable history.
has(audit, /alter table public\.admin_audit_event enable row level security/i, "Audit table must enable RLS");
has(audit, /grant select on public\.admin_audit_event to authenticated/i, "Authenticated role gets read privilege, gated by RLS");
has(audit, /grant insert on public\.admin_audit_event to service_role/i, "Only backend service role inserts audit events");
lacks(audit, /grant\s+[^;]*\b(?:update|delete|truncate)\b[^;]*on\s+public\.admin_audit_event/i, "Audit events must remain append-only");
has(audit, /m\.role = 'admin'/i, "Audit reads must be admin-only");
has(audit, /pg_column_size\(metadata\) <= 8192/i, "Audit metadata must be bounded");
has(audit, /metadata must be allowlisted:[\s\S]*no tokens, passwords, raw IPs/i, "Audit metadata must exclude secrets and sensitive identifiers");

// Public sign access: browser roles may read only the display-safe columns.
has(signPermissions, /revoke select on table public\.sign from anon, authenticated/i, "Browser roles must not retain table-wide SELECT on signs");
has(signPermissions, /grant select \(sign_id, stop_id, type, status\)[\s\S]*to anon, authenticated/i, "Only the explicit public sign columns may be readable");
lacks(signPermissions, /grant select on table public\.sign to anon, authenticated/i, "Do not restore table-wide SELECT on signs");

console.log("Security proposal tests: PASS");
