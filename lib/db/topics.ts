import { createClient } from '@/lib/supabase/server'
import type { Topic } from '@/lib/types'

export async function getAllTopics() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('topics')
    .select('*')
    .order('name')

  if (error) throw error
  return (data || []) as Topic[]
}

export async function getOrCreateTopic(name: string): Promise<string> {
  const supabase = await createClient()
  
  const slug = name.toLowerCase().trim().replace(/\s+/g, '-')
  
  // Try to find existing topic
  const { data: existing } = await supabase
    .from('topics')
    .select('id')
    .eq('slug', slug)
    .single()

  if (existing) {
    return existing.id
  }

  // Create new topic
  const { data: newTopic, error } = await supabase
    .from('topics')
    .insert({
      name: name.trim(),
      slug,
    })
    .select('id')
    .single()

  if (error) throw error
  return newTopic.id
}
