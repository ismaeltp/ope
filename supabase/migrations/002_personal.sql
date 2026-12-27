create policy personal_email on public.tasks as restrictive for all to authenticated
using (encode(sha256(convert_to(lower((select auth.jwt()->>'email')), 'UTF8')), 'hex') = '5cb4162b5c6486b7efd950bb7e1cfe90b5a04a1ab1f182bd3b0f5fda0b06bdb5');
