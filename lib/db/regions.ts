import { createClient } from '@/lib/supabase/server'
import type { Region } from '@/lib/types'

export async function getAllRegions() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('regions')
    .select('*')
    .order('name')

  if (error) throw error
  return (data || []) as Region[]
}

export async function getRegionBySlug(slug: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('regions')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) throw error
  return data as Region | null
}
