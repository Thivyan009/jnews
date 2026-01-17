# Quick Seed Instructions

## The Problem
The `profiles` table has a foreign key constraint to `auth.users`. Mock data profiles don't have corresponding auth users, so we need to temporarily drop the constraint.

## Solution: Run These Commands in Order

### Step 1: Drop the Constraint
In Supabase SQL Editor, run this FIRST:

```sql
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey;
```

### Step 2: Run the Mock Data Script
Then run the entire `mock-data-dev.sql` file. It will:
- Insert 8 mock profiles
- Insert 10 topics  
- Insert 10 published articles
- Insert article-topic and article-region relationships
- Insert 7 live ticker items

### Step 3: (Optional) Re-add Constraint
If you want to enforce the constraint for future profiles (but keep existing mock data), run:

```sql
ALTER TABLE profiles 
  ADD CONSTRAINT profiles_id_fkey 
  FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
```

**Note:** This will prevent inserting new profiles without auth.users, but existing mock profiles will remain.

## Alternative: One-Line Fix

If you want to do it all at once, you can run:

```sql
-- Drop constraint
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey;

-- Then paste and run the INSERT statements from mock-data-dev.sql
-- (everything after the DROP CONSTRAINT line)
```
