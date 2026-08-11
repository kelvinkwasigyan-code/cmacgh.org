-- ==============================================================================
-- C-MAC GHANA: CREATE ADMIN USER IN SUPABASE AUTH
-- Project: https://utbekobzypxxtyrvnjbd.supabase.co
-- ==============================================================================
-- Run this in your Supabase SQL Editor to instantly create an active admin user:
-- https://supabase.com/dashboard/project/utbekobzypxxtyrvnjbd/sql/new
-- ==============================================================================

-- Enable pgcrypto for password hashing
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Insert confirmed Admin user for C-MAC Ghana
-- Email: info@cmacgh.org
-- Default Password: Admin@Cmac2026! (You can change this anytime)
DO $$
DECLARE
  new_user_id UUID := gen_random_uuid();
  user_email TEXT := 'info@cmacgh.org';
  user_password TEXT := 'Admin@Cmac2026!';
BEGIN
  -- Check if user already exists
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = user_email) THEN
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      new_user_id,
      'authenticated',
      'authenticated',
      user_email,
      crypt(user_password, gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"],"role":"admin"}',
      '{"name":"C-MAC Research Director"}',
      now(),
      now()
    );

    -- Insert into auth.identities
    INSERT INTO auth.identities (
      id,
      user_id,
      identity_data,
      provider,
      provider_id,
      last_sign_in_at,
      created_at,
      updated_at
    ) VALUES (
      new_user_id,
      new_user_id,
      json_build_object('sub', new_user_id::text, 'email', user_email),
      'email',
      user_email,
      now(),
      now(),
      now()
    );

    RAISE NOTICE 'Admin user % created successfully!', user_email;
  ELSE
    RAISE NOTICE 'User % already exists in auth.users', user_email;
  END IF;
END $$;
