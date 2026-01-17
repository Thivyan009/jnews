-- Migration: Add User Management Policies
-- Allows editors and admins to update user profiles
-- Date: 2024

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Editors and admins can update any profile" ON profiles;

-- Create policy for editors and admins to update any profile
CREATE POLICY "Editors and admins can update any profile" ON profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('editor', 'admin')
    )
  );

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Editors and admins can view all profiles" ON profiles;

-- Note: The existing "Users can view all profiles" policy already allows viewing,
-- but we can be more explicit if needed. The above update policy is the critical one.
