# Seeding Mock Data

This guide explains how to populate your database with mock data for development and testing.

## Option 1: Using SQL (Recommended for Development)

**⚠️ Important:** The `profiles` table has a foreign key constraint to `auth.users`. For development, use the dev SQL file that handles this.

### Quick Start (Recommended)

1. Open your Supabase Dashboard
2. Go to **SQL Editor**
3. Run `database/schema.sql` first (if you haven't already)
4. Run `database/mock-data-dev.sql`

The dev SQL file will:
- Temporarily disable the foreign key constraint
- Insert all mock data
- Re-enable the constraint (but allow existing data)

This will:
- Insert 8 mock profiles (reporters and editors)
- Insert 10 topics
- Insert 10 published articles (including featured and breaking news)
- Link articles to topics and regions
- Insert 7 live ticker items

## Option 2: Using the TypeScript Script

The TypeScript script works, but **will fail on profiles** if you don't have corresponding auth.users entries.

### Prerequisites

1. Install `tsx` if you haven't already:
   ```bash
   npm install -D tsx
   ```

2. Make sure your `.env.local` file has:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. (Optional) For better access, add your service role key:
   ```
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
   You can find this in: Supabase Dashboard > Settings > API > service_role key

### Running the Script

```bash
npm run seed
```

**Note:** If you get foreign key errors for profiles, the script will skip them and continue with articles, topics, and live ticker items. Use `mock-data-dev.sql` instead for a complete seed.

## Understanding the Foreign Key Constraint Issue

The `profiles` table has a foreign key constraint that requires each profile to have a corresponding entry in `auth.users`. This is by design for production, but makes seeding mock data tricky.

### Solutions:

1. **Use `mock-data-dev.sql` (Recommended for Development)**
   - This file temporarily disables the constraint, inserts data, then re-enables it
   - Safe for development, not for production

2. **Create Real Users First**
   - Create users in Supabase Auth dashboard
   - Use their actual user IDs in the mock data
   - More realistic but requires manual setup

3. **Skip Profiles in Seed Script**
   - The TypeScript script will skip profiles if they fail
   - Articles will still work, but won't have author information

## What Gets Created

### Profiles (8 total)
- 6 Reporters (Sarah Chen, Michael Rodriguez, Emma Watson, David Kim, Priya Patel, Robert Taylor)
- 2 Editors (Lisa Anderson, James Martin)

### Topics (10 total)
- Artificial Intelligence
- Climate Change
- Elections
- Stock Market
- Healthcare Policy
- Space Exploration
- Film & TV
- Olympics
- Cryptocurrency
- Renewable Energy

### Articles (10 published articles)
- 2 Featured articles (AI Healthcare, Stock Markets)
- 2 Breaking news articles (Climate Summit, Healthcare Bill)
- 6 Regular published articles (covering various topics)

### Live Ticker Items (7 active items)
- Mix of breaking news and regular updates
- Linked to articles where applicable

## Verifying the Data

After seeding, you can verify the data was inserted:

```sql
-- Check articles
SELECT COUNT(*) FROM articles WHERE status = 'published';
-- Should return 10

-- Check featured articles
SELECT COUNT(*) FROM articles WHERE featured = true;
-- Should return 2

-- Check breaking news
SELECT COUNT(*) FROM articles WHERE breaking = true;
-- Should return 2

-- Check live ticker
SELECT COUNT(*) FROM live_ticker_items WHERE is_active = true;
-- Should return 7

-- Check profiles
SELECT COUNT(*) FROM profiles;
-- Should return 8
```

## Troubleshooting

### Error: "duplicate key value violates unique constraint"
- This means the data already exists. The script uses `upsert` so it should handle this, but if using SQL directly, you may need to delete existing data first or use `ON CONFLICT DO NOTHING`.

### Error: "foreign key constraint fails" or "profiles_id_fkey"
- **Solution:** Use `database/mock-data-dev.sql` instead of `mock-data.sql`
- The dev SQL file handles this automatically by temporarily disabling the constraint
- Make sure you've run `schema.sql` first to create all tables

### Error: "permission denied"
- You may need to use the service role key instead of the anon key
- Or temporarily disable RLS policies for the tables you're inserting into

### RLS Policy Issues
If you're having trouble with Row Level Security policies blocking inserts:

```sql
-- Temporarily disable RLS (for development only!)
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE articles DISABLE ROW LEVEL SECURITY;
ALTER TABLE live_ticker_items DISABLE ROW LEVEL SECURITY;

-- After seeding, re-enable:
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_ticker_items ENABLE ROW LEVEL SECURITY;
```

## Next Steps

After seeding:
1. Refresh your homepage - you should see featured articles, breaking news, and live ticker items
2. Navigate to article pages to see full article content
3. Check the editor and reporter dashboards to see article management features
