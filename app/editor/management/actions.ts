'use server'

import { createCategory } from '@/lib/db/categories'
import { createAd } from '@/lib/db/ads'
import { createRipNews } from '@/lib/db/rip-news'
import { getCurrentUserProfile } from '@/lib/db/profile'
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
