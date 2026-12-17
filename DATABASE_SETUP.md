# ProofHire AI — Supabase Database Setup Guide

1. **Create a Supabase Project**
   - Go to [https://supabase.com](https://supabase.com) and create a new project.
   - Note your **Project URL**, **Anon Public Key**, and **Service Role Key** from **Project Settings → API**.

2. **Run the SQL Migration**
   - Open the **SQL Editor** in your Supabase dashboard.
   - Copy the contents of `backend/supabase/migrations/001_initial_schema.sql` and click **Run**.
   - This creates `profiles`, `jobs`, `candidates`, `evaluations`, indexes, and Row Level Security (RLS) policies.

3. **Configure Environment Variables**
   - Copy `backend/.env.example` to `backend/.env` and fill in `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
   - Copy `.env.example` to `frontend/.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
