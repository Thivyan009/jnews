import { createClient } from '@/lib/supabase/server'
import type { RipNews } from '@/lib/types'

export async function getAllRipNews() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('rip_news')
    .select('*')
    .order('date_of_death', { ascending: false })

  if (error) throw error
  return (data || []) as RipNews[]
}

export async function getPublishedRipNews(limit?: number) {
  const supabase = await createClient()
  
  let query = supabase
    .from('rip_news')
    .select('*')
    .eq('is_published', true)
    .order('date_of_death', { ascending: false })

  if (limit) {
    query = query.limit(limit)
  }

  const { data, error } = await query

  if (error) throw error
  return (data || []) as RipNews[]
}

export async function getFeaturedRipNews() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('rip_news')
    .select('*')
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('date_of_death', { ascending: false })
    .limit(5)

  if (error) throw error
  return (data || []) as RipNews[]
}

export async function createRipNews(ripNews: Omit<RipNews, 'id' | 'created_at' | 'updated_at' | 'view_count' | 'published_at'>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('rip_news')
    .insert(ripNews)
    .select()
    .single()

  if (error) throw error
  return data as RipNews
}

export async function updateRipNews(id: string, updates: Partial<RipNews>) {
  const supabase = await createClient()
  
  // If publishing, set published_at
  if (updates.is_published && !updates.published_at) {
    updates.published_at = new Date().toISOString()
  }

  const { data, error } = await supabase
    .from('rip_news')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as RipNews
}

export async function deleteRipNews(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('rip_news')
    .delete()
    .eq('id', id)

  if (error) throw error
}
