# Supabase Setup Guide

Supabase has been installed and configured in this project. Follow these steps to complete the setup:

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Create a new project
4. Wait for the database to be set up

## 2. Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys")
   - **service_role key** (under "Project API keys" - **⚠️ Keep this secret!**)

## 3. Set Up Environment Variables

Create a `.env.local` file in the root of this project with the following content:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Replace the values with those you copied from Supabase.

**⚠️ Important:** The `SUPABASE_SERVICE_ROLE_KEY` is used for admin operations like creating users. Never expose this key in client-side code. It should only be used in server-side code.

## 4. Usage

### Server Components (App Router)

```typescript
import { createClient } from '@/lib/supabase/server'

export default async function ServerComponent() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('table_name').select()
  // ...
}
```

### Client Components

```typescript
'use client'

import { createClient } from '@/lib/supabase/client'

export default function ClientComponent() {
  const supabase = createClient()
  // Use supabase client...
}
```

## What's Been Set Up

- ✅ `@supabase/supabase-js` and `@supabase/ssr` packages installed
- ✅ Server-side client utility (`lib/supabase/server.ts`)
- ✅ Client-side client utility (`lib/supabase/client.ts`)
- ✅ Middleware for cookie management and auth handling (`middleware.ts`)

## Next Steps

1. Set up your database schema in Supabase
2. Configure authentication providers in Supabase Dashboard (if needed)
3. Update the middleware.ts file to protect routes that require authentication
