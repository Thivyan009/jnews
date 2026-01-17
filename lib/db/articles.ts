import { createClient } from '@/lib/supabase/server'
import type { Article, ArticleStatus } from '@/lib/types'

export async function getPublishedArticles(limit = 10, offset = 0) {
  const supabase = await createClient()
  
  // First, try a simpler query to see if basic structure works
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*),
      article_topics(
        topics(*)
      ),
      article_regions(
        regions(*)
      )
    `)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('Error in getPublishedArticles:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    throw error
  }

  // Transform the data structure
  return data?.map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
    topics: article.article_topics?.map((at: any) => at.topics) || [],
    regions: article.article_regions?.map((ar: any) => ar.regions) || [],
  })) as Article[] || []
}

export async function getFeaturedArticles(limit = 5) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*)
    `)
    .eq('status', 'published')
    .eq('featured', true)
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error in getFeaturedArticles:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    throw error
  }
  
  // Transform to match expected structure
  return (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
  })) as Article[]
}

export async function getBreakingArticles(limit = 5) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*)
    `)
    .eq('status', 'published')
    .eq('breaking', true)
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error in getBreakingArticles:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    throw error
  }
  
  // Transform to match expected structure
  return (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
  })) as Article[]
}

export async function getArticleById(id: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*),
      article_topics(
        topics(*)
      ),
      article_regions(
        regions(*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error in getArticleById:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    throw error
  }

  // Transform the data structure
  if (data) {
    return {
      ...data,
      author: (data as any).profiles,
      category: (data as any).categories,
      primary_region: (data as any).regions,
      topics: (data as any).article_topics?.map((at: any) => at.topics) || [],
      regions: (data as any).article_regions?.map((ar: any) => ar.regions) || [],
    } as Article
  }

  return null
}

export async function getArticlesByAuthor(authorId: string, status?: ArticleStatus) {
  const supabase = await createClient()
  
  let query = supabase
    .from('articles')
    .select(`
      *,
      category:categories(*),
      primary_region:regions!articles_primary_region_id_fkey(*)
    `)
    .eq('author_id', authorId)
    .order('created_at', { ascending: false })

  if (status) {
    query = query.eq('status', status)
  }

  const { data, error } = await query

  if (error) throw error
  return (data || []) as Article[]
}

export async function getPendingArticles() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*)
    `)
    .in('status', ['pending', 'submitted', 'revision-requested'])
    .order('submitted_at', { ascending: false })

  if (error) {
    console.error('Error in getPendingArticles:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    throw error
  }
  
  // Transform to match expected structure
  return (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
  })) as Article[]
}

export async function createArticle(article: {
  headline: string
  subheading?: string
  content: string
  summary?: string
  author_id: string
  category_id?: string
  primary_region_id?: string
  hero_image_url?: string
  image_caption?: string
  status?: ArticleStatus
  topic_ids?: string[]
  region_ids?: string[]
}) {
  const supabase = await createClient()

  // Create the article
  const { data: articleData, error: articleError } = await supabase
    .from('articles')
    .insert({
      headline: article.headline,
      subheading: article.subheading || null,
      content: article.content,
      summary: article.summary || null,
      author_id: article.author_id,
      category_id: article.category_id || null,
      primary_region_id: article.primary_region_id || null,
      hero_image_url: article.hero_image_url || null,
      image_caption: article.image_caption || null,
      status: article.status || 'draft',
    })
    .select()
    .single()

  if (articleError) throw articleError

  // Add topics if provided
  if (article.topic_ids && article.topic_ids.length > 0) {
    const topicLinks = article.topic_ids.map(topic_id => ({
      article_id: articleData.id,
      topic_id,
    }))

    await supabase.from('article_topics').insert(topicLinks)
  }

  // Add regions if provided
  if (article.region_ids && article.region_ids.length > 0) {
    const regionLinks = article.region_ids.map(region_id => ({
      article_id: articleData.id,
      region_id,
    }))

    await supabase.from('article_regions').insert(regionLinks)
  }

  return articleData
}

export async function updateArticle(
  id: string,
  updates: {
    headline?: string
    subheading?: string
    content?: string
    summary?: string
    category_id?: string
    primary_region_id?: string
    hero_image_url?: string
    image_caption?: string
    status?: ArticleStatus
    editor_notes?: string
    last_edited_by?: string
    topic_ids?: string[]
    region_ids?: string[]
  }
) {
  const supabase = await createClient()

  const updateData: any = {}
  if (updates.headline !== undefined) updateData.headline = updates.headline
  if (updates.subheading !== undefined) updateData.subheading = updates.subheading
  if (updates.content !== undefined) updateData.content = updates.content
  if (updates.summary !== undefined) updateData.summary = updates.summary
  if (updates.category_id !== undefined) updateData.category_id = updates.category_id
  if (updates.primary_region_id !== undefined) updateData.primary_region_id = updates.primary_region_id
  if (updates.hero_image_url !== undefined) updateData.hero_image_url = updates.hero_image_url
  if (updates.image_caption !== undefined) updateData.image_caption = updates.image_caption
  if (updates.status !== undefined) {
    updateData.status = updates.status
    if (updates.status === 'submitted') {
      updateData.submitted_at = new Date().toISOString()
    }
    if (updates.status === 'published') {
      updateData.published_at = new Date().toISOString()
    }
    if (updates.status === 'revision-requested') {
      updateData.revision_requested_at = new Date().toISOString()
    }
  }
  if (updates.editor_notes !== undefined) updateData.editor_notes = updates.editor_notes
  if (updates.last_edited_by !== undefined) updateData.last_edited_by = updates.last_edited_by

  const { data, error } = await supabase
    .from('articles')
    .update(updateData)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  // Update topics if provided
  if (updates.topic_ids !== undefined) {
    // Delete existing topic links
    await supabase.from('article_topics').delete().eq('article_id', id)

    // Insert new topic links
    if (updates.topic_ids.length > 0) {
      const topicLinks = updates.topic_ids.map(topic_id => ({
        article_id: id,
        topic_id,
      }))
      await supabase.from('article_topics').insert(topicLinks)
    }
  }

  // Update regions if provided
  if (updates.region_ids !== undefined) {
    // Delete existing region links
    await supabase.from('article_regions').delete().eq('article_id', id)

    // Insert new region links
    if (updates.region_ids.length > 0) {
      const regionLinks = updates.region_ids.map(region_id => ({
        article_id: id,
        region_id,
      }))
      await supabase.from('article_regions').insert(regionLinks)
    }
  }

  return data
}

export async function incrementArticleViews(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.rpc('increment_article_views', { article_id: id })
  
  // If the function doesn't exist, do it manually
  if (error) {
    const { data } = await supabase
      .from('articles')
      .select('view_count')
      .eq('id', id)
      .single()

    if (data) {
      await supabase
        .from('articles')
        .update({ view_count: (data.view_count || 0) + 1 })
        .eq('id', id)
    }
  }
}

export async function getArticlesByCategorySlug(slug: string, limit = 20, offset = 0) {
  const supabase = await createClient()
  
  // First get the category by slug
  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id, name, slug')
    .eq('slug', slug)
    .single()

  if (categoryError || !category) {
    return { articles: [], category: null }
  }

  // Then get articles for that category
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*)
    `)
    .eq('status', 'published')
    .eq('category_id', category.id)
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('Error in getArticlesByCategorySlug:', error)
    throw error
  }

  // Transform to match expected structure
  const articles = (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
  })) as Article[]

  return { articles, category }
}

export async function getMostViewedArticles(limit = 10) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*)
    `)
    .eq('status', 'published')
    .order('view_count', { ascending: false })
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error in getMostViewedArticles:', error)
    throw error
  }
  
  // Transform to match expected structure
  return (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
  })) as Article[]
}

export async function getRIPArticles(limit = 10) {
  const supabase = await createClient()
  
  // First try to find RIP/Obituary category by slug or name
  // Try exact slug matches first
  const { data: slugMatches } = await supabase
    .from('categories')
    .select('id')
    .in('slug', ['rip', 'obituary', 'funeral'])
    .limit(1)
  
  let category = slugMatches?.[0] || null
  
  // If no exact slug match, fetch categories and filter by name in memory
  if (!category) {
    const { data: allCategories } = await supabase
      .from('categories')
      .select('id, name')
    
    if (allCategories) {
      const ripCategory = allCategories.find((cat: any) => {
        const name = (cat.name || '').toLowerCase()
        return name.includes('rip') || name.includes('obituary') || name.includes('funeral')
      })
      category = ripCategory || null
    }
  }

  // If no RIP category exists, return empty array
  if (!category) {
    return []
  }

  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      profiles!author_id(*),
      categories(*),
      regions!primary_region_id(*)
    `)
    .eq('status', 'published')
    .eq('category_id', category.id)
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error in getRIPArticles:', error)
    throw error
  }
  
  // Transform to match expected structure
  return (data || []).map((article: any) => ({
    ...article,
    author: article.profiles,
    category: article.categories,
    primary_region: article.regions,
  })) as Article[]
}
