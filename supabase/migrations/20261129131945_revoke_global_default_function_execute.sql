-- PostgreSQL grants EXECUTE on newly created functions to PUBLIC by default.
-- Schema-local default privileges cannot revoke that global default grant.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- Keep explicit browser-role revocations in the exposed public schema.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated;
