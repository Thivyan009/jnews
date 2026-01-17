export type ArticleStatus = 'draft' | 'submitted' | 'pending' | 'revision-requested' | 'scheduled' | 'published' | 'archived'

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  role: 'reporter' | 'editor' | 'admin'
  bio: string | null
  avatar_url: string | null
  credentials: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  color: string | null
  created_at: string
}

export interface Topic {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Region {
  id: string
  name: string
  slug: string
  type: 'global' | 'national' | 'regional' | 'local'
  created_at: string
}

export interface Article {
  id: string
  headline: string
  subheading: string | null
  content: string
  summary: string | null
  author_id: string
  category_id: string | null
  primary_region_id: string | null
  hero_image_url: string | null
  image_caption: string | null
  is_sponsored: boolean
  status: ArticleStatus
  submitted_at: string | null
  published_at: string | null
  scheduled_publish_at: string | null
  updated_at: string
  created_at: string
  editor_notes: string | null
  revision_requested_at: string | null
  last_edited_by: string | null
  view_count: number
  featured: boolean
  breaking: boolean
  // Joined data
  author?: Profile
  category?: Category
  primary_region?: Region
  topics?: Topic[]
  regions?: Region[]
}

export interface LiveTickerItem {
  id: string
  headline: string
  article_id: string | null
  category_id: string | null
  priority: number
  is_active: boolean
  created_at: string
  expires_at: string | null
  category?: Category
}

export interface CustomAd {
  id: string
  title: string
  description: string | null
  image_url: string | null
  link_url: string | null
  ad_type: 'banner' | 'sidebar' | 'inline' | 'popup'
  position: string | null
  is_active: boolean
  start_date: string | null
  end_date: string | null
  click_count: number
  view_count: number
  created_at: string
  updated_at: string
  created_by: string | null
}

export interface RipNews {
  id: string
  deceased_name: string
  age: number | null
  date_of_birth: string | null
  date_of_death: string
  obituary_text: string
  photo_url: string | null
  funeral_service_date: string | null
  funeral_service_location: string | null
  family_members: string | null
  memorial_donations: string | null
  is_published: boolean
  is_featured: boolean
  view_count: number
  created_at: string
  updated_at: string
  created_by: string | null
  published_at: string | null
}
