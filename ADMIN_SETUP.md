# Admin User Setup Guide

This guide explains how to set up an admin user with the following credentials:
- **Email:** thivyanarul@gmail.com
- **Password:** Thivyan@09
- **Role:** admin

## Method 1: Using Supabase Dashboard + SQL (Recommended for Quick Setup)

### Step 1: Create User in Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** > **Users**
3. Click **"Add User"** > **"Create new user"**
4. Fill in the form:
   - **Email:** `thivyanarul@gmail.com`
   - **Password:** `Thivyan@09`
   - **Auto Confirm User:** ✅ (check this box)
5. Click **"Create User"**

### Step 2: Set Admin Role via SQL

1. Go to **SQL Editor** in your Supabase dashboard
2. Open the file `database/setup-admin.sql`
3. Copy and paste the SQL script into the SQL Editor
4. Click **"Run"**

The script will:
- Find the user you just created
- Create or update their profile with the `admin` role
- Display a confirmation message

## Method 2: Using TypeScript Script (Automated)

If you have the `SUPABASE_SERVICE_ROLE_KEY` set in your `.env.local` file:

1. Make sure your `.env.local` has:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
   
   Get the service role key from: **Supabase Dashboard** > **Settings** > **API** > **service_role key**

2. Run the script:
   ```bash
   npx tsx scripts/setup-admin.ts
   ```

This script will:
- Check if the user already exists
- Create the user if needed (or update password if exists)
- Create/update the profile with admin role
- Handle all the setup automatically

## Verification

After setup, you can verify the admin user by:

1. **In Supabase Dashboard:**
   - Go to **Authentication** > **Users** - you should see the user
   - Go to **Table Editor** > **profiles** - you should see the user with `role = 'admin'`

2. **In your application:**
   - Go to the sign-in page
   - Log in with:
     - Email: `thivyanarul@gmail.com`
     - Password: `Thivyan@09`
   - You should have admin access

## Troubleshooting

### User not found error
- Make sure you created the user in Supabase Dashboard first (Method 1, Step 1)
- Check that the email is exactly `thivyanarul@gmail.com`

### Foreign key constraint error
- The profile table requires a corresponding entry in `auth.users`
- Make sure the user exists in Authentication > Users before running the SQL script

### Permission denied errors
- Make sure you're using the service role key (not the anon key) for the TypeScript script
- The SQL script should work with your project's default permissions

## Security Notes

- The service role key has full access to your database - keep it secret!
- Never commit `.env.local` to version control
- Consider using environment-specific admin accounts for production
