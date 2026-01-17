-- News Website Database Schema
-- This schema is designed for Supabase (PostgreSQL)

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & AUTHENTICATION
-- ============================================
-- Note: Supabase handles authentication via auth.users table
-- This profiles table extends the auth.users with additional fields

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role TEXT NOT NULL CHECK (role IN ('reporter', 'editor', 'admin')),
  bio TEXT,
  avatar_url TEXT,
  credentials TEXT, -- e.g., "Senior Economics Correspondent, 12 years experience"
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies (users can read their own profile and all public info)
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can view all profiles" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- ============================================
-- CATEGORIES
-- ============================================

CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  color TEXT, -- For UI theming
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TOPICS/TAGS
-- ============================================

CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- REGIONS
-- ============================================

CREATE TABLE IF NOT EXISTS regions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  type TEXT CHECK (type IN ('global', 'national', 'regional', 'local')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ARTICLES
-- ============================================

CREATE TYPE article_status AS ENUM (
  'draft',
  'submitted',
  'pending',
  'revision-requested',
  'scheduled',
  'published',
  'archived'
);

CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  headline TEXT NOT NULL,
  subheading TEXT,
  content TEXT NOT NULL, -- HTML content
  summary TEXT, -- Short summary for cards/listing
  
  -- Author information
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  
  -- Content metadata
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  primary_region_id UUID REFERENCES regions(id) ON DELETE SET NULL,
  hero_image_url TEXT,
  image_caption TEXT,
  is_sponsored BOOLEAN DEFAULT FALSE,
  
  -- Status and workflow
  status article_status NOT NULL DEFAULT 'draft',
  submitted_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  scheduled_publish_at TIMESTAMPTZ, -- For scheduled articles
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Editorial information
  editor_notes TEXT, -- Notes from editor for revisions
  revision_requested_at TIMESTAMPTZ,
  last_edited_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Analytics/metadata
  view_count INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE, -- Featured on homepage
  breaking BOOLEAN DEFAULT FALSE, -- Breaking news flag
  
  CONSTRAINT valid_scheduled_date CHECK (
    scheduled_publish_at IS NULL OR 
    (status = 'scheduled' AND scheduled_publish_at > created_at)
  )
);

-- Create indexes for articles
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_author_id ON articles(author_id);
CREATE INDEX idx_articles_category_id ON articles(category_id);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX idx_articles_created_at ON articles(created_at DESC);
CREATE INDEX idx_articles_featured ON articles(featured) WHERE featured = TRUE;
CREATE INDEX idx_articles_breaking ON articles(breaking) WHERE breaking = TRUE;

-- Enable Row Level Security
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Article policies
CREATE POLICY "Anyone can view published articles" ON articles
  FOR SELECT USING (status = 'published');

CREATE POLICY "Users can view their own articles" ON articles
  FOR SELECT USING (auth.uid() = author_id);

CREATE POLICY "Editors can view all articles" ON articles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('editor', 'admin')
    )
  );

CREATE POLICY "Authors can create articles" ON articles
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update their own articles" ON articles
  FOR UPDATE USING (auth.uid() = author_id);

CREATE POLICY "Editors can update any article" ON articles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('editor', 'admin')
    )
  );

-- ============================================
-- ARTICLE TOPICS (Many-to-Many)
-- ============================================

CREATE TABLE IF NOT EXISTS article_topics (
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, topic_id)
);

CREATE INDEX idx_article_topics_article_id ON article_topics(article_id);
CREATE INDEX idx_article_topics_topic_id ON article_topics(topic_id);

-- Enable Row Level Security
ALTER TABLE article_topics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view article topics" ON article_topics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM articles 
      WHERE id = article_topics.article_id 
      AND (status = 'published' OR author_id = auth.uid() OR EXISTS (
        SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('editor', 'admin')
      ))
    )
  );

-- ============================================
-- ARTICLE REGIONS (Many-to-Many)
-- ============================================

CREATE TABLE IF NOT EXISTS article_regions (
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  region_id UUID NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, region_id)
);

CREATE INDEX idx_article_regions_article_id ON article_regions(article_id);
CREATE INDEX idx_article_regions_region_id ON article_regions(region_id);

-- Enable Row Level Security
ALTER TABLE article_regions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view article regions" ON article_regions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM articles 
      WHERE id = article_regions.article_id 
      AND (status = 'published' OR author_id = auth.uid() OR EXISTS (
        SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('editor', 'admin')
      ))
    )
  );

-- ============================================
-- LIVE TICKER (Breaking News Feed)
-- ============================================

CREATE TABLE IF NOT EXISTS live_ticker_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  headline TEXT NOT NULL,
  article_id UUID REFERENCES articles(id) ON DELETE SET NULL, -- Optional link to full article
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  priority INTEGER DEFAULT 0, -- Higher priority appears first
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ -- Optional expiration time
);

CREATE INDEX idx_live_ticker_active ON live_ticker_items(is_active, priority DESC, created_at DESC) WHERE is_active = TRUE;

-- Enable Row Level Security
ALTER TABLE live_ticker_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active live ticker items" ON live_ticker_items
  FOR SELECT USING (is_active = TRUE AND (expires_at IS NULL OR expires_at > NOW()));

CREATE POLICY "Editors can manage live ticker" ON live_ticker_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('editor', 'admin')
    )
  );

-- Add policy for admins to manage categories
CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role = 'admin'
    )
  );

-- ============================================
-- ARTICLE REVISIONS (Version History)
-- ============================================

CREATE TABLE IF NOT EXISTS article_revisions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  headline TEXT NOT NULL,
  subheading TEXT,
  content TEXT NOT NULL,
  summary TEXT,
  revision_number INTEGER NOT NULL,
  created_by UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT, -- Revision notes/commentary
  UNIQUE(article_id, revision_number)
);

CREATE INDEX idx_article_revisions_article_id ON article_revisions(article_id);

-- Enable Row Level Security
ALTER TABLE article_revisions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view revisions of their articles" ON article_revisions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM articles 
      WHERE id = article_revisions.article_id 
      AND (author_id = auth.uid() OR EXISTS (
        SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('editor', 'admin')
      ))
    )
  );

-- ============================================
-- COMMENTS (Optional - for future implementation)
-- ============================================

CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- For nested replies
  is_approved BOOLEAN DEFAULT FALSE, -- Moderation flag
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_article_id ON comments(article_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);

-- Enable Row Level Security
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved comments on published articles" ON comments
  FOR SELECT USING (
    is_approved = TRUE AND 
    EXISTS (
      SELECT 1 FROM articles 
      WHERE id = comments.article_id 
      AND status = 'published'
    )
  );

CREATE POLICY "Users can create comments" ON comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" ON comments
  FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- CUSTOM ADS (Advertisements)
-- ============================================

CREATE TABLE IF NOT EXISTS custom_ads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  link_url TEXT, -- Where the ad should link to
  ad_type TEXT NOT NULL CHECK (ad_type IN ('banner', 'sidebar', 'inline', 'popup')),
  position TEXT, -- e.g., 'header', 'sidebar-top', 'article-bottom'
  is_active BOOLEAN DEFAULT TRUE,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ, -- Optional expiration
  click_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL
);

CREATE INDEX idx_custom_ads_active ON custom_ads(is_active, ad_type) WHERE is_active = TRUE;
CREATE INDEX idx_custom_ads_dates ON custom_ads(start_date, end_date);

-- Enable Row Level Security
ALTER TABLE custom_ads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active ads" ON custom_ads
  FOR SELECT USING (
    is_active = TRUE AND
    (start_date IS NULL OR start_date <= NOW()) AND
    (end_date IS NULL OR end_date >= NOW())
  );

CREATE POLICY "Admins can manage ads" ON custom_ads
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role = 'admin'
    )
  );

-- ============================================
-- RIP NEWS (Obituaries/Memorials)
-- ============================================

CREATE TABLE IF NOT EXISTS rip_news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deceased_name TEXT NOT NULL,
  age INTEGER,
  date_of_birth DATE,
  date_of_death DATE NOT NULL,
  obituary_text TEXT NOT NULL, -- Full obituary content
  photo_url TEXT,
  funeral_service_date TIMESTAMPTZ,
  funeral_service_location TEXT,
  family_members TEXT, -- Comma-separated or JSON
  memorial_donations TEXT, -- Information about memorial donations
  is_published BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  published_at TIMESTAMPTZ
);

CREATE INDEX idx_rip_news_published ON rip_news(is_published, date_of_death DESC) WHERE is_published = TRUE;
CREATE INDEX idx_rip_news_featured ON rip_news(is_featured) WHERE is_featured = TRUE;

-- Enable Row Level Security
ALTER TABLE rip_news ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published RIP news" ON rip_news
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Admins can manage RIP news" ON rip_news
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role = 'admin'
    )
  );

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for articles
CREATE TRIGGER update_articles_updated_at
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for comments
CREATE TRIGGER update_comments_updated_at
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for custom_ads
CREATE TRIGGER update_custom_ads_updated_at
  BEFORE UPDATE ON custom_ads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for rip_news
CREATE TRIGGER update_rip_news_updated_at
  BEFORE UPDATE ON rip_news
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'reporter')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Function to get next revision number for an article
CREATE OR REPLACE FUNCTION get_next_revision_number(art_id UUID)
RETURNS INTEGER AS $$
DECLARE
  max_revision INTEGER;
BEGIN
  SELECT COALESCE(MAX(revision_number), 0) INTO max_revision
  FROM article_revisions
  WHERE article_id = art_id;
  
  RETURN max_revision + 1;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- SEED DATA (Optional - Basic categories and regions)
-- ============================================

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('Business', 'business', 'Business and financial news'),
  ('Tech', 'tech', 'Technology and innovation'),
  ('Politics', 'politics', 'Political news and analysis'),
  ('Culture', 'culture', 'Arts, culture, and entertainment'),
  ('World', 'world', 'International news'),
  ('Sports', 'sports', 'Sports news and updates'),
  ('Health', 'health', 'Health and wellness'),
  ('Science', 'science', 'Science and research')
ON CONFLICT (slug) DO NOTHING;

-- Insert default regions
INSERT INTO regions (name, slug, type) VALUES
  ('Global', 'global', 'global'),
  ('National', 'national', 'national'),
  ('North America', 'north-america', 'regional'),
  ('Europe', 'europe', 'regional'),
  ('Asia', 'asia', 'regional'),
  ('South America', 'south-america', 'regional'),
  ('Africa', 'africa', 'regional'),
  ('Oceania', 'oceania', 'regional')
ON CONFLICT (slug) DO NOTHING;
