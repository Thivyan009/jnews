-- Simple Seed Script - Run this in Supabase SQL Editor
-- This drops the constraint, inserts all data, and leaves the constraint dropped

-- Step 1: Drop the foreign key constraint
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey;

-- Step 2: Insert profiles
INSERT INTO profiles (id, email, full_name, role, bio, credentials, created_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'sarah.chen@news.com', 'Sarah Chen', 'reporter', 'Award-winning journalist covering technology and innovation.', 'Senior Tech Correspondent, 8 years experience', NOW() - INTERVAL '2 years'),
  ('00000000-0000-0000-0000-000000000002', 'michael.rodriguez@news.com', 'Michael Rodriguez', 'reporter', 'Political analyst and investigative journalist.', 'Political Correspondent, 12 years experience', NOW() - INTERVAL '3 years'),
  ('00000000-0000-0000-0000-000000000003', 'emma.watson@news.com', 'Emma Watson', 'reporter', 'Business and economics reporter with focus on global markets.', 'Economics Correspondent, 6 years experience', NOW() - INTERVAL '1 year'),
  ('00000000-0000-0000-0000-000000000004', 'david.kim@news.com', 'David Kim', 'reporter', 'Science and health journalist covering medical breakthroughs.', 'Science Reporter, 5 years experience', NOW() - INTERVAL '1 year'),
  ('00000000-0000-0000-0000-000000000005', 'lisa.anderson@news.com', 'Lisa Anderson', 'editor', 'Editor-in-chief with 15 years of experience in digital journalism.', 'Editor-in-Chief, 15 years experience', NOW() - INTERVAL '5 years'),
  ('00000000-0000-0000-0000-000000000006', 'james.martin@news.com', 'James Martin', 'editor', 'Managing editor overseeing daily news operations.', 'Managing Editor, 10 years experience', NOW() - INTERVAL '4 years'),
  ('00000000-0000-0000-0000-000000000007', 'priya.patel@news.com', 'Priya Patel', 'reporter', 'Culture and arts journalist covering entertainment industry.', 'Culture Reporter, 4 years experience', NOW() - INTERVAL '1 year'),
  ('00000000-0000-0000-0000-000000000008', 'robert.taylor@news.com', 'Robert Taylor', 'reporter', 'Sports journalist covering major leagues and international events.', 'Sports Correspondent, 7 years experience', NOW() - INTERVAL '2 years')
ON CONFLICT (id) DO NOTHING;

-- Step 3: Insert topics
INSERT INTO topics (name, slug, description) VALUES
  ('Artificial Intelligence', 'artificial-intelligence', 'News and analysis about AI developments'),
  ('Climate Change', 'climate-change', 'Environmental news and climate science'),
  ('Elections', 'elections', 'Election coverage and political campaigns'),
  ('Stock Market', 'stock-market', 'Financial markets and trading news'),
  ('Healthcare Policy', 'healthcare-policy', 'Healthcare legislation and policy changes'),
  ('Space Exploration', 'space-exploration', 'Space missions and astronomy news'),
  ('Film & TV', 'film-tv', 'Entertainment industry news'),
  ('Olympics', 'olympics', 'Olympic games coverage'),
  ('Cryptocurrency', 'cryptocurrency', 'Digital currency and blockchain news'),
  ('Renewable Energy', 'renewable-energy', 'Clean energy and sustainability')
ON CONFLICT (slug) DO NOTHING;

-- Step 4: Insert articles
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Revolutionary AI Breakthrough Transforms Healthcare Diagnostics',
  'New machine learning system achieves 99% accuracy in early disease detection',
  '<p>In a groundbreaking development that could reshape medical diagnostics, researchers have unveiled an artificial intelligence system capable of detecting diseases with unprecedented accuracy.</p>',
  'A new AI system achieves 99% accuracy in early disease detection, potentially revolutionizing medical diagnostics.',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM categories WHERE slug = 'tech' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'AI system analyzing medical imaging data',
  'published',
  NOW() - INTERVAL '2 days',
  true,
  false,
  15420,
  NOW() - INTERVAL '3 days'
),
(
  'a0000000-0000-0000-0000-000000000002',
  'Global Stock Markets Surge Following Economic Policy Announcements',
  'Major indices reach record highs as investors respond to new fiscal measures',
  '<p>Stock markets around the world experienced significant gains today following announcements of new economic policies from several major economies.</p>',
  'Global stock markets surge to record highs following coordinated economic policy announcements.',
  '00000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug = 'business' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/economic-policy-world-markets.jpg',
  'Trading floor showing market activity',
  'published',
  NOW() - INTERVAL '1 day',
  true,
  false,
  12850,
  NOW() - INTERVAL '2 days'
),
(
  'a0000000-0000-0000-0000-000000000003',
  'Major Climate Summit Reaches Historic Agreement on Carbon Emissions',
  '196 countries commit to 50% reduction target by 2030',
  '<p>In a historic moment for global climate action, representatives from 196 countries have reached a landmark agreement to reduce carbon emissions by 50% by 2030.</p>',
  '196 countries reach historic agreement to cut carbon emissions by 50% by 2030.',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM categories WHERE slug = 'world' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/climate-science-technology.jpg',
  'World leaders at climate summit',
  'published',
  NOW() - INTERVAL '3 hours',
  false,
  true,
  45230,
  NOW() - INTERVAL '4 hours'
),
(
  'a0000000-0000-0000-0000-000000000004',
  'Healthcare Reform Bill Passes Senate in Narrow Vote',
  'Legislation expands coverage to 15 million additional Americans',
  '<p>The Senate has passed a comprehensive healthcare reform bill in a 52-48 vote, expanding health insurance coverage to an estimated 15 million additional Americans.</p>',
  'Senate passes healthcare reform bill expanding coverage to 15 million Americans.',
  '00000000-0000-0000-0000-000000000002',
  (SELECT id FROM categories WHERE slug = 'politics' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'national' LIMIT 1),
  '/healthcare-politics.jpg',
  'Senate chamber during vote',
  'published',
  NOW() - INTERVAL '5 hours',
  false,
  true,
  38920,
  NOW() - INTERVAL '6 hours'
),
(
  'a0000000-0000-0000-0000-000000000005',
  'New Museum Exhibition Celebrates Contemporary Art Movement',
  'Major retrospective showcases works from emerging artists across five continents',
  '<p>A groundbreaking new exhibition opening this weekend at the Metropolitan Art Museum will showcase the work of contemporary artists from around the world.</p>',
  'Major new exhibition at Metropolitan Art Museum showcases contemporary works from 45 artists.',
  '00000000-0000-0000-0000-000000000007',
  (SELECT id FROM categories WHERE slug = 'culture' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/museum-art-culture.jpg',
  'Contemporary art installation',
  'published',
  NOW() - INTERVAL '6 hours',
  false,
  false,
  8750,
  NOW() - INTERVAL '1 day'
),
(
  'a0000000-0000-0000-0000-000000000006',
  'Olympic Games Opening Ceremony Wows Global Audience',
  'Spectacular show celebrates host nation''s culture and history',
  '<p>The opening ceremony of the 2026 Olympic Games captivated a global audience of over 2 billion viewers with a stunning display of artistry, technology, and cultural celebration.</p>',
  'Olympic Games opening ceremony captivates 2 billion viewers.',
  '00000000-0000-0000-0000-000000000008',
  (SELECT id FROM categories WHERE slug = 'sports' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'Olympic opening ceremony',
  'published',
  NOW() - INTERVAL '12 hours',
  false,
  false,
  23450,
  NOW() - INTERVAL '1 day'
),
(
  'a0000000-0000-0000-0000-000000000007',
  'Space Agency Announces Mission to Jupiter''s Moon Europa',
  'Unmanned probe will search for signs of life in subsurface ocean',
  '<p>The International Space Agency has announced plans for an ambitious mission to Europa, one of Jupiter''s largest moons, to search for signs of life in its subsurface ocean.</p>',
  'International Space Agency announces 2028 mission to Europa.',
  '00000000-0000-0000-0000-000000000004',
  (SELECT id FROM categories WHERE slug = 'science' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'Artist''s rendering of Europa mission',
  'published',
  NOW() - INTERVAL '1 day',
  false,
  false,
  15680,
  NOW() - INTERVAL '2 days'
),
(
  'a0000000-0000-0000-0000-000000000008',
  'Renewable Energy Surpasses Fossil Fuels in Global Electricity Generation',
  'Wind and solar now account for over 50% of new power capacity',
  '<p>For the first time in history, renewable energy sources have surpassed fossil fuels in global electricity generation, according to a new report from the International Energy Agency.</p>',
  'Renewable energy surpasses fossil fuels in global electricity generation for the first time.',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM categories WHERE slug = 'science' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'Wind and solar farms',
  'published',
  NOW() - INTERVAL '2 days',
  false,
  false,
  12450,
  NOW() - INTERVAL '3 days'
),
(
  'a0000000-0000-0000-0000-000000000009',
  'Tech Giant Unveils Next-Generation AI Assistant',
  'New system promises more natural conversations and better understanding',
  '<p>One of the world''s largest technology companies has unveiled its latest artificial intelligence assistant, promising more natural conversations and improved understanding.</p>',
  'Major tech company unveils advanced AI assistant.',
  '00000000-0000-0000-0000-000000000001',
  (SELECT id FROM categories WHERE slug = 'tech' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'AI assistant interface',
  'published',
  NOW() - INTERVAL '3 days',
  false,
  false,
  18920,
  NOW() - INTERVAL '4 days'
),
(
  'a0000000-0000-0000-0000-000000000010',
  'Cryptocurrency Market Sees Major Volatility Following Regulatory Announcements',
  'Bitcoin and Ethereum prices swing as governments clarify stance on digital assets',
  '<p>The cryptocurrency market experienced significant volatility today as several major governments announced new regulatory frameworks for digital assets.</p>',
  'Cryptocurrency markets experience major volatility as governments announce new regulatory frameworks.',
  '00000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug = 'business' LIMIT 1),
  (SELECT id FROM regions WHERE slug = 'global' LIMIT 1),
  '/placeholder.jpg',
  'Cryptocurrency trading chart',
  'published',
  NOW() - INTERVAL '4 days',
  false,
  false,
  11230,
  NOW() - INTERVAL '5 days'
)
ON CONFLICT (id) DO NOTHING;

-- Step 5: Link articles to topics
INSERT INTO article_topics (article_id, topic_id) VALUES
  ('a0000000-0000-0000-0000-000000000001', (SELECT id FROM topics WHERE slug = 'artificial-intelligence' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000001', (SELECT id FROM topics WHERE slug = 'healthcare-policy' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000003', (SELECT id FROM topics WHERE slug = 'climate-change' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000003', (SELECT id FROM topics WHERE slug = 'renewable-energy' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000004', (SELECT id FROM topics WHERE slug = 'healthcare-policy' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000004', (SELECT id FROM topics WHERE slug = 'elections' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000005', (SELECT id FROM topics WHERE slug = 'film-tv' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000006', (SELECT id FROM topics WHERE slug = 'olympics' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000007', (SELECT id FROM topics WHERE slug = 'space-exploration' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000008', (SELECT id FROM topics WHERE slug = 'renewable-energy' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000008', (SELECT id FROM topics WHERE slug = 'climate-change' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000009', (SELECT id FROM topics WHERE slug = 'artificial-intelligence' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000010', (SELECT id FROM topics WHERE slug = 'cryptocurrency' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000010', (SELECT id FROM topics WHERE slug = 'stock-market' LIMIT 1))
ON CONFLICT DO NOTHING;

-- Step 6: Link articles to regions
INSERT INTO article_regions (article_id, region_id) VALUES
  ('a0000000-0000-0000-0000-000000000001', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000001', (SELECT id FROM regions WHERE slug = 'north-america' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000002', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000002', (SELECT id FROM regions WHERE slug = 'europe' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000002', (SELECT id FROM regions WHERE slug = 'asia' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000003', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000004', (SELECT id FROM regions WHERE slug = 'national' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000004', (SELECT id FROM regions WHERE slug = 'north-america' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000005', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000006', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000007', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000008', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000008', (SELECT id FROM regions WHERE slug = 'asia' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000009', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1)),
  ('a0000000-0000-0000-0000-000000000010', (SELECT id FROM regions WHERE slug = 'global' LIMIT 1))
ON CONFLICT DO NOTHING;

-- Step 7: Insert live ticker items
INSERT INTO live_ticker_items (headline, article_id, category_id, priority, is_active, created_at) VALUES
  ('Breaking: Climate Summit Reaches Historic Agreement', 'a0000000-0000-0000-0000-000000000003', (SELECT id FROM categories WHERE slug = 'world' LIMIT 1), 10, true, NOW() - INTERVAL '3 hours'),
  ('Healthcare Reform Bill Passes Senate', 'a0000000-0000-0000-0000-000000000004', (SELECT id FROM categories WHERE slug = 'politics' LIMIT 1), 9, true, NOW() - INTERVAL '5 hours'),
  ('Stock Markets Reach Record Highs', 'a0000000-0000-0000-0000-000000000002', (SELECT id FROM categories WHERE slug = 'business' LIMIT 1), 7, true, NOW() - INTERVAL '1 day'),
  ('Olympic Games Opening Ceremony Begins', 'a0000000-0000-0000-0000-000000000006', (SELECT id FROM categories WHERE slug = 'sports' LIMIT 1), 6, true, NOW() - INTERVAL '12 hours'),
  ('New AI System Transforms Healthcare', 'a0000000-0000-0000-0000-000000000001', (SELECT id FROM categories WHERE slug = 'tech' LIMIT 1), 5, true, NOW() - INTERVAL '2 days'),
  ('Renewable Energy Surpasses Fossil Fuels', NULL, (SELECT id FROM categories WHERE slug = 'science' LIMIT 1), 4, true, NOW() - INTERVAL '2 days'),
  ('Space Mission to Europa Announced', 'a0000000-0000-0000-0000-000000000007', (SELECT id FROM categories WHERE slug = 'science' LIMIT 1), 3, true, NOW() - INTERVAL '1 day')
ON CONFLICT DO NOTHING;
