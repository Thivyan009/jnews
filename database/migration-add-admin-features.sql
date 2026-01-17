-- Migration: Add Custom Ads and RIP News Tables
-- Run this migration to add the new admin features
-- Date: 2024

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

CREATE INDEX IF NOT EXISTS idx_custom_ads_active ON custom_ads(is_active, ad_type) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_custom_ads_dates ON custom_ads(start_date, end_date);

-- Enable Row Level Security
ALTER TABLE custom_ads ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view active ads" ON custom_ads;
DROP POLICY IF EXISTS "Admins can manage ads" ON custom_ads;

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

CREATE INDEX IF NOT EXISTS idx_rip_news_published ON rip_news(is_published, date_of_death DESC) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_rip_news_featured ON rip_news(is_featured) WHERE is_featured = TRUE;

-- Enable Row Level Security
ALTER TABLE rip_news ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view published RIP news" ON rip_news;
DROP POLICY IF EXISTS "Admins can manage RIP news" ON rip_news;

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
-- CATEGORIES ADMIN POLICY
-- ============================================

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role = 'admin'
    )
  );

-- ============================================
-- TRIGGERS
-- ============================================

-- Trigger for custom_ads
DROP TRIGGER IF EXISTS update_custom_ads_updated_at ON custom_ads;
CREATE TRIGGER update_custom_ads_updated_at
  BEFORE UPDATE ON custom_ads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for rip_news
DROP TRIGGER IF EXISTS update_rip_news_updated_at ON rip_news;
CREATE TRIGGER update_rip_news_updated_at
  BEFORE UPDATE ON rip_news
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
