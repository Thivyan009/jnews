import { createClient } from '@/lib/supabase/server'
import type { CustomAd } from '@/lib/types'

export async function getAllAds() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('custom_ads')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data || []) as CustomAd[]
}

export async function getActiveAds(adType?: string) {
  const supabase = await createClient()
  
  const now = new Date().toISOString()
  
  // Build base query with is_active filter
  let query = supabase
    .from('custom_ads')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (adType) {
    query = query.eq('ad_type', adType)
  }

  const { data, error } = await query

  if (error) throw error
  
  // Filter ads by date range in memory
  // Ads are active if:
  // - start_date is null or start_date <= now
  // - end_date is null or end_date >= now
  const filtered = (data || []).filter(ad => {
    const startValid = !ad.start_date || new Date(ad.start_date) <= new Date(now)
    const endValid = !ad.end_date || new Date(ad.end_date) >= new Date(now)
    return startValid && endValid
  })
  
  return filtered as CustomAd[]
}

export async function createAd(ad: Omit<CustomAd, 'id' | 'created_at' | 'updated_at' | 'click_count' | 'view_count'>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('custom_ads')
    .insert(ad)
    .select()
    .single()

  if (error) throw error
  return data as CustomAd
}

export async function updateAd(id: string, updates: Partial<CustomAd>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('custom_ads')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as CustomAd
}

export async function deleteAd(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('custom_ads')
    .delete()
    .eq('id', id)

  if (error) throw error
}
