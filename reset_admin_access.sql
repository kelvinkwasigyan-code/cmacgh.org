-- ==============================================================================
-- C-MAC GHANA: CLEAR BROKEN ACCOUNTS
-- ==============================================================================
-- Since manual SQL inserts cause Supabase's "Database error querying schema",
-- we must rename the broken accounts out of the way.
-- Run this in your SQL Editor:

UPDATE auth.users 
SET email = 'broken_' || id || '@cmacgh.org' 
WHERE email IN ('info@cmacgh.org', 'kelvinkwasigyan@gmail.com', 'admin@ktu.edu.gh', 'director@cmacgh.org');

-- After running this, go to Authentication -> Users in your Supabase Dashboard
-- and use the green "Add User" -> "Create new user" button to properly create 
-- director@cmacgh.org with the password Richbanny123.
