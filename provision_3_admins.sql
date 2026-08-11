-- ==============================================================================
-- C-MAC GHANA: PROVISION 3 SEPARATE DIRECTORIAL ADMIN ACCOUNTS
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/utbekobzypxxtyrvnjbd/sql
-- ==============================================================================

-- 1. Enable pgcrypto extension for secure bcrypt password hashing
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Create the 3 Director accounts in auth.users
-- Admin 1: Justice Williams Asare (justice@cmacgh.org)
-- Admin 2: Nana Akwasi Asare (nana@cmacgh.org)
-- Admin 3: Emmanuel Akwah Kyei (kyei@cmacgh.org)

DO $$
BEGIN
    -- ADMIN 1: Justice Williams Asare
    IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'justice@cmacgh.org') THEN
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
            gen_random_uuid(),
            'authenticated',
            'authenticated',
            'justice@cmacgh.org',
            crypt('Justice@Cmac2026!', gen_salt('bf')),
            now(),
            '{"provider":"email","providers":["email"]}',
            '{"name":"Justice Williams Asare","role":"Lead AI Researcher & Director","initials":"JA"}',
            now(),
            now()
        );
    END IF;

    -- ADMIN 2: Nana Akwasi Asare
    IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'nana@cmacgh.org') THEN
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
            gen_random_uuid(),
            'authenticated',
            'authenticated',
            'nana@cmacgh.org',
            crypt('Nana@Cmac2026!', gen_salt('bf')),
            now(),
            '{"provider":"email","providers":["email"]}',
            '{"name":"Nana Akwasi Asare","role":"Research Director & Agro Lead","initials":"NA"}',
            now(),
            now()
        );
    END IF;

    -- ADMIN 3: Emmanuel Akwah Kyei
    IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'kyei@cmacgh.org') THEN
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
            gen_random_uuid(),
            'authenticated',
            'authenticated',
            'kyei@cmacgh.org',
            crypt('Kyei@Cmac2026!', gen_salt('bf')),
            now(),
            '{"provider":"email","providers":["email"]}',
            '{"name":"Emmanuel Akwah Kyei","role":"Systems & Policy Director","initials":"EK"}',
            now(),
            now()
        );
    END IF;

    -- Also provision generic directorial fallback: info@cmacgh.org
    IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'info@cmacgh.org') THEN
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
            gen_random_uuid(),
            'authenticated',
            'authenticated',
            'info@cmacgh.org',
            crypt('Admin@Cmac2026!', gen_salt('bf')),
            now(),
            '{"provider":"email","providers":["email"]}',
            '{"name":"C-MAC Executive Board","role":"Board Director","initials":"CM"}',
            now(),
            now()
        );
    END IF;
END $$;
