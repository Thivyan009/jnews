import { createClient } from '@/lib/supabase/server'
import type { LiveTickerItem } from '@/lib/types'

export async function getActiveLiveTickerItems() {
  const supabase = await createClient()
  
  const now = new Date().toISOString()
  
  // Fetch all active items, then filter for expiration
  // This avoids complex .or() syntax issues
  const { data, error } = await supabase
    .from('live_ticker_items')
    .select(`
      *,
      category:categories(*)
    `)
    .eq('is_active', true)
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching live ticker items:', error)
    throw error
  }
  
  // Filter out expired items
  const filtered = (data || []).filter(item => 
    item.expires_at === null || new Date(item.expires_at) > new Date()
  )
  
  return filtered as LiveTickerItem[]
}

export async function getPreviousHeadlines(limit = 2) {
  const supabase = await createClient()
  
  // Get the most recent headlines from published articles
  const { data, error } = await supabase
    .from('articles')
    .select(`
      id,
      headline,
      published_at,
      categories(name, slug)
    `)
    .eq('status', 'published')
    .not('headline', 'is', null)
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error fetching previous headlines:', error)
    throw error
  }
  
  return (data || []).map((article: any) => ({
    id: article.id,
    headline: article.headline,
    timestamp: new Date(article.published_at),
    category: article.categories?.name || "",
    hasArticle: true,
  }))
}

export async function createLiveTickerItem(item: {
  headline: string
  article_id?: string | null
  category_id?: string | null
  priority?: number
  expires_at?: string | null
}) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('live_ticker_items')
    .insert({
      headline: item.headline,
      article_id: item.article_id || null,
      category_id: item.category_id || null,
      priority: item.priority || 0,
      is_active: true,
      expires_at: item.expires_at || null,
    })
    .select()
    .single()

  if (error) throw error
  return data as LiveTickerItem
}
