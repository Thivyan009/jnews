/**
 * Script to create an admin user in Supabase
 * 
 * Usage:
 * 1. Make sure you have NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 * 2. Run: npx tsx scripts/setup-admin.ts
 * 
 * Note: This script requires the service role key for admin access.
 * Get it from: Supabase Dashboard > Settings > API > service_role key
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL is not set in environment variables')
  process.exit(1)
}

if (!supabaseServiceKey) {
  console.error('❌ Error: SUPABASE_SERVICE_ROLE_KEY is not set in environment variables')
  console.error('   Get it from: Supabase Dashboard > Settings > API > service_role key')
  process.exit(1)
}

// Create admin client with service role key
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

const adminEmail = 'thivyanarul@gmail.com'
const adminPassword = 'Thivyan@09'

async function setupAdmin() {
  console.log('🔐 Setting up admin user...\n')
  console.log(`   Email: ${adminEmail}`)
  console.log(`   Role: admin\n`)

  try {
    // Step 1: Check if user already exists
    console.log('📋 Checking if user already exists...')
    const { data: existingUsers, error: listError } = await supabaseAdmin.auth.admin.listUsers()
    
    if (listError) {
      console.error('❌ Error checking existing users:', listError.message)
      process.exit(1)
    }

    const existingUser = existingUsers?.users?.find(u => u.email === adminEmail)
    
    if (existingUser) {
      console.log(`⚠️  User with email ${adminEmail} already exists`)
      console.log(`   User ID: ${existingUser.id}`)
      
      // Update the user's password
      console.log('\n🔑 Updating password...')
      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
        existingUser.id,
        { password: adminPassword }
      )
      
      if (updateError) {
        console.error('❌ Error updating password:', updateError.message)
        process.exit(1)
      }
      console.log('✅ Password updated successfully')
      
      // Ensure profile exists with admin role
      console.log('\n👤 Checking profile...')
      const { data: profile, error: profileError } = await supabaseAdmin
        .from('profiles')
        .select('*')
        .eq('id', existingUser.id)
        .single()
      
      if (profileError && profileError.code !== 'PGRST116') {
        console.error('❌ Error checking profile:', profileError.message)
        process.exit(1)
      }
      
      if (!profile) {
        // Create profile if it doesn't exist
        console.log('   Creating profile...')
        const { error: createProfileError } = await supabaseAdmin
          .from('profiles')
          .insert({
            id: existingUser.id,
            email: adminEmail,
            full_name: 'Admin User',
            role: 'admin'
          })
        
        if (createProfileError) {
          console.error('❌ Error creating profile:', createProfileError.message)
          process.exit(1)
        }
        console.log('✅ Profile created with admin role')
      } else {
        // Update profile to ensure admin role
        if (profile.role !== 'admin') {
          console.log('   Updating profile role to admin...')
          const { error: updateProfileError } = await supabaseAdmin
            .from('profiles')
            .update({ role: 'admin' })
            .eq('id', existingUser.id)
          
          if (updateProfileError) {
            console.error('❌ Error updating profile role:', updateProfileError.message)
            process.exit(1)
          }
          console.log('✅ Profile role updated to admin')
        } else {
          console.log('✅ Profile already has admin role')
        }
      }
      
      console.log('\n🎉 Admin user setup completed!')
      console.log(`\n📊 Summary:`)
      console.log(`   - Email: ${adminEmail}`)
      console.log(`   - Password: ${adminPassword}`)
      console.log(`   - Role: admin`)
      console.log(`   - User ID: ${existingUser.id}`)
      return
    }

    // Step 2: Create new user
    console.log('👤 Creating new admin user...')
    const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        full_name: 'Admin User',
        role: 'admin'
      }
    })

    if (createError) {
      console.error('❌ Error creating user:', createError.message)
      process.exit(1)
    }

    if (!newUser.user) {
      console.error('❌ Error: User was not created')
      process.exit(1)
    }

    console.log('✅ User created successfully')
    console.log(`   User ID: ${newUser.user.id}`)

    // Step 3: Ensure profile exists with admin role
    console.log('\n👤 Setting up profile...')
    
    // Wait a moment for the trigger to potentially create the profile
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', newUser.user.id)
      .single()
    
    if (profileError && profileError.code !== 'PGRST116') {
      console.error('❌ Error checking profile:', profileError.message)
      process.exit(1)
    }
    
    if (!profile) {
      // Create profile if trigger didn't create it
      console.log('   Creating profile...')
      const { error: createProfileError } = await supabaseAdmin
        .from('profiles')
        .insert({
          id: newUser.user.id,
          email: adminEmail,
          full_name: 'Admin User',
          role: 'admin'
        })
      
      if (createProfileError) {
        console.error('❌ Error creating profile:', createProfileError.message)
        process.exit(1)
      }
      console.log('✅ Profile created with admin role')
    } else {
      // Update profile to ensure admin role
      if (profile.role !== 'admin') {
        console.log('   Updating profile role to admin...')
        const { error: updateProfileError } = await supabaseAdmin
          .from('profiles')
          .update({ role: 'admin' })
          .eq('id', newUser.user.id)
        
        if (updateProfileError) {
          console.error('❌ Error updating profile role:', updateProfileError.message)
          process.exit(1)
        }
        console.log('✅ Profile role updated to admin')
      } else {
        console.log('✅ Profile already has admin role')
      }
    }

    console.log('\n🎉 Admin user setup completed successfully!')
    console.log(`\n📊 Summary:`)
    console.log(`   - Email: ${adminEmail}`)
    console.log(`   - Password: ${adminPassword}`)
    console.log(`   - Role: admin`)
    console.log(`   - User ID: ${newUser.user.id}`)
    console.log(`\n💡 You can now log in with these credentials at your sign-in page.`)

  } catch (error) {
    console.error('❌ Unexpected error:', error)
    process.exit(1)
  }
}

setupAdmin()
