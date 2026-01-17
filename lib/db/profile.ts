import { createClient } from '@/lib/supabase/server'
import type { Profile } from '@/lib/types'

export async function getCurrentUserProfile() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) throw error
  return data as Profile | null
}

export async function getProfileById(id: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Profile | null
}

export async function getAllUsers() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Profile[]
}

export async function updateUserProfile(
  userId: string,
  updates: {
    full_name?: string | null
    email?: string | null
    role?: 'reporter' | 'editor' | 'admin'
    bio?: string | null
    avatar_url?: string | null
    credentials?: string | null
  }
) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data as Profile
}
