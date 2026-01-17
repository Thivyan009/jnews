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
  
  let query = supabase
    .from('custom_ads')
    .select('*')
    .eq('is_active', true)
    .or(`start_date.is.null,start_date.lte.${new Date().toISOString()}`)
    .or(`end_date.is.null,end_date.gte.${new Date().toISOString()}`)
    .order('created_at', { ascending: false })

  if (adType) {
    query = query.eq('ad_type', adType)
  }

  const { data, error } = await query

  if (error) throw error
  return (data || []) as CustomAd[]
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
