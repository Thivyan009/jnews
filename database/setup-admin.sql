-- Setup Admin User Script
-- Run this in Supabase SQL Editor
-- 
-- This script sets up an admin user with:
-- Email: thivyanarul@gmail.com
-- Password: Thivyan@09
-- Role: admin
--
-- IMPORTANT: You must create the user in Supabase Dashboard first!
-- Steps:
-- 1. Go to Supabase Dashboard > Authentication > Users
-- 2. Click "Add User" > "Create new user"
-- 3. Enter email: thivyanarul@gmail.com
-- 4. Enter password: Thivyan@09
-- 5. Set "Auto Confirm User" to true
-- 6. Click "Create User"
-- 7. Then run this SQL script to set the profile role to admin

-- This script will find the user and create/update their profile with admin role
DO $$
DECLARE
  user_uuid UUID;
BEGIN
  -- Get the user ID from auth.users
  SELECT id INTO user_uuid
  FROM auth.users
  WHERE email = 'thivyanarul@gmail.com'
  LIMIT 1;

  IF user_uuid IS NULL THEN
    RAISE EXCEPTION 'User with email thivyanarul@gmail.com not found. Please create the user first via Supabase Dashboard > Authentication > Users > Add User';
  END IF;

  -- Insert or update profile with admin role
  INSERT INTO profiles (id, email, full_name, role, created_at, updated_at)
  VALUES (
    user_uuid,
    'thivyanarul@gmail.com',
    'Admin User',
    'admin',
    NOW(),
    NOW()
  )
  ON CONFLICT (id) 
  DO UPDATE SET
    role = 'admin',
    email = 'thivyanarul@gmail.com',
    full_name = COALESCE(profiles.full_name, 'Admin User'),
    updated_at = NOW();

  RAISE NOTICE '✅ Admin user profile created/updated successfully!';
  RAISE NOTICE '   User ID: %', user_uuid;
  RAISE NOTICE '   Email: thivyanarul@gmail.com';
  RAISE NOTICE '   Role: admin';
END $$;

-- Verify the setup
SELECT 
  p.id,
  p.email,
  p.full_name,
  p.role,
  au.email_confirmed_at,
  au.created_at as user_created_at
FROM profiles p
JOIN auth.users au ON p.id = au.id
WHERE p.email = 'thivyanarul@gmail.com';
