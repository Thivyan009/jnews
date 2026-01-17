'use server'

import { createCategory } from '@/lib/db/categories'
import { createAd } from '@/lib/db/ads'
import { createRipNews } from '@/lib/db/rip-news'
import { getCurrentUserProfile, getAllUsers, updateUserProfile } from '@/lib/db/profile'
import { createAdminClient } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

export async function addCategory(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || profile.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required')
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string | null
  const color = formData.get('color') as string | null

  if (!name) {
    throw new Error('Category name is required')
  }

  // Generate slug from name
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')

  try {
    await createCategory({
      name,
      slug,
      description: description || null,
      color: color || null,
    })
    
    revalidatePath('/editor/management')
    return { success: true, message: 'Category added successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to add category' }
  }
}

export async function addCustomAd(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || profile.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required')
  }

  const title = formData.get('title') as string
  const description = formData.get('description') as string | null
  const imageUrl = formData.get('image_url') as string | null
  const linkUrl = formData.get('link_url') as string | null
  const adType = formData.get('ad_type') as 'banner' | 'sidebar' | 'inline' | 'popup'
  const position = formData.get('position') as string | null
  const startDateRaw = formData.get('start_date') as string | null
  const endDateRaw = formData.get('end_date') as string | null
  const isActive = formData.has('is_active') && formData.get('is_active') === 'true'
  
  // Convert datetime-local to ISO string
  const startDate = startDateRaw ? new Date(startDateRaw).toISOString() : null
  const endDate = endDateRaw ? new Date(endDateRaw).toISOString() : null

  if (!title || !adType) {
    throw new Error('Title and ad type are required')
  }

  try {
    await createAd({
      title,
      description: description || null,
      image_url: imageUrl || null,
      link_url: linkUrl || null,
      ad_type: adType,
      position: position || null,
      is_active: isActive,
      start_date: startDate || null,
      end_date: endDate || null,
      created_by: profile.id,
    })
    
    revalidatePath('/editor/management')
    return { success: true, message: 'Custom ad added successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to add custom ad' }
  }
}

export async function addRipNews(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || profile.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required')
  }

  const deceasedName = formData.get('deceased_name') as string
  const age = formData.get('age') as string | null
  const dateOfBirth = formData.get('date_of_birth') as string | null
  const dateOfDeath = formData.get('date_of_death') as string
  const obituaryText = formData.get('obituary_text') as string
  const photoUrl = formData.get('photo_url') as string | null
  const funeralServiceDateRaw = formData.get('funeral_service_date') as string | null
  const funeralServiceDate = funeralServiceDateRaw ? new Date(funeralServiceDateRaw).toISOString() : null
  const funeralServiceLocation = formData.get('funeral_service_location') as string | null
  const familyMembers = formData.get('family_members') as string | null
  const memorialDonations = formData.get('memorial_donations') as string | null
  const isPublished = formData.has('is_published') && formData.get('is_published') === 'true'
  const isFeatured = formData.has('is_featured') && formData.get('is_featured') === 'true'

  if (!deceasedName || !dateOfDeath || !obituaryText) {
    throw new Error('Deceased name, date of death, and obituary text are required')
  }

  try {
    await createRipNews({
      deceased_name: deceasedName,
      age: age ? parseInt(age) : null,
      date_of_birth: dateOfBirth || null,
      date_of_death: dateOfDeath,
      obituary_text: obituaryText,
      photo_url: photoUrl || null,
      funeral_service_date: funeralServiceDate || null,
      funeral_service_location: funeralServiceLocation || null,
      family_members: familyMembers || null,
      memorial_donations: memorialDonations || null,
      is_published: isPublished,
      is_featured: isFeatured,
      created_by: profile.id,
    })
    
    revalidatePath('/editor/management')
    return { success: true, message: 'RIP News added successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to add RIP News' }
  }
}

export async function getUsers() {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    throw new Error('Unauthorized: Editor or Admin access required')
  }

  try {
    const users = await getAllUsers()
    return { success: true, data: users }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to fetch users' }
  }
}

export async function updateUser(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    throw new Error('Unauthorized: Editor or Admin access required')
  }

  const userId = formData.get('user_id') as string
  const fullName = formData.get('full_name') as string | null
  const email = formData.get('email') as string | null
  const role = formData.get('role') as 'reporter' | 'editor' | 'admin' | null
  const bio = formData.get('bio') as string | null
  const avatarUrl = formData.get('avatar_url') as string | null
  const credentials = formData.get('credentials') as string | null

  if (!userId) {
    throw new Error('User ID is required')
  }

  // Only admins can change roles
  if (role && profile.role !== 'admin') {
    throw new Error('Unauthorized: Only admins can change user roles')
  }

  try {
    const updates: any = {}
    if (fullName !== null) updates.full_name = fullName || null
    if (email !== null) updates.email = email || null
    if (role && profile.role === 'admin') updates.role = role
    if (bio !== null) updates.bio = bio || null
    if (avatarUrl !== null) updates.avatar_url = avatarUrl || null
    if (credentials !== null) updates.credentials = credentials || null

    await updateUserProfile(userId, updates)
    
    revalidatePath('/editor/management')
    return { success: true, message: 'User updated successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to update user' }
  }
}

export async function createUser(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    throw new Error('Unauthorized: Editor or Admin access required')
  }

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('full_name') as string | null
  const role = formData.get('role') as 'reporter' | 'editor' | 'admin'
  const bio = formData.get('bio') as string | null
  const avatarUrl = formData.get('avatar_url') as string | null
  const credentials = formData.get('credentials') as string | null

  if (!email || !password) {
    throw new Error('Email and password are required')
  }

  if (!role) {
    throw new Error('Role is required')
  }

  // Only admins can create admin users
  if (role === 'admin' && profile.role !== 'admin') {
    throw new Error('Unauthorized: Only admins can create admin users')
  }

  try {
    const adminClient = createAdminClient()
    
    // Create user in auth.users
    const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        full_name: fullName || '',
        role: role
      }
    })

    if (authError) throw authError
    if (!authData.user) throw new Error('Failed to create user')

    // The trigger should automatically create the profile, but we'll update it with additional fields
    // Make sure to set the role in the profile table (not just metadata)
    const { error: profileError } = await adminClient
      .from('profiles')
      .update({
        email: email,
        full_name: fullName || null,
        role: role, // Ensure role is set in profile
        bio: bio || null,
        avatar_url: avatarUrl || null,
        credentials: credentials || null,
      })
      .eq('id', authData.user.id)

    if (profileError) {
      // If profile update fails, try to insert it manually
      const { error: insertError } = await adminClient
        .from('profiles')
        .insert({
          id: authData.user.id,
          email: email,
          full_name: fullName || null,
          role: role,
          bio: bio || null,
          avatar_url: avatarUrl || null,
          credentials: credentials || null,
        })
      
      if (insertError) {
        console.error('Failed to create/update profile:', insertError)
        // Don't fail the whole operation, but log the error
      }
    }
    
    revalidatePath('/editor/management')
    return { 
      success: true, 
      message: 'User created successfully. They can now log in with the provided email and password.',
      data: { userId: authData.user.id, email }
    }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to create user' }
  }
}

export async function updateUserPassword(formData: FormData) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || profile.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required')
  }

  const userId = formData.get('user_id') as string
  const newPassword = formData.get('new_password') as string

  if (!userId || !newPassword) {
    throw new Error('User ID and new password are required')
  }

  if (newPassword.length < 6) {
    throw new Error('Password must be at least 6 characters long')
  }

  try {
    const adminClient = createAdminClient()
    
    // Update user password using admin API
    const { error } = await adminClient.auth.admin.updateUserById(userId, {
      password: newPassword
    })

    if (error) throw error
    
    revalidatePath('/editor/management')
    return { success: true, message: 'Password updated successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to update password' }
  }
}
