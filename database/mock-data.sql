-- Mock Data for News Website
-- Run this after schema.sql to populate the database with sample data

-- ============================================
-- MOCK PROFILES
-- ============================================
-- Note: These profiles reference auth.users, so you'll need to create users in Supabase Auth first
-- For testing, you can temporarily disable the foreign key constraint or use placeholder UUIDs
-- In production, profiles are created automatically via the trigger when users sign up

-- For mock data, we'll insert profiles with placeholder UUIDs
-- Replace these with actual user IDs from your Supabase auth.users table
-- Or temporarily modify the schema to allow inserts without auth.users reference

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

-- ============================================
-- TOPICS (Additional topics beyond what might exist)
-- ============================================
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

-- ============================================
-- ARTICLES (Published Articles)
-- ============================================
-- Get category and region IDs (assuming they exist from schema.sql seed data)
-- We'll use subqueries to get the IDs

-- Featured Article 1
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Revolutionary AI Breakthrough Transforms Healthcare Diagnostics',
  'New machine learning system achieves 99% accuracy in early disease detection',
  '<p>In a groundbreaking development that could reshape medical diagnostics, researchers have unveiled an artificial intelligence system capable of detecting diseases with unprecedented accuracy. The new technology, developed over five years by an international team of scientists, uses advanced neural networks to analyze medical imaging data.</p><p>"This represents a paradigm shift in how we approach early disease detection," said Dr. Sarah Mitchell, lead researcher on the project. "The system can identify conditions that would typically require multiple specialists and extensive testing."</p><p>The AI platform has been trained on millions of medical images and patient records, learning to recognize patterns that are imperceptible to the human eye. In clinical trials, the system demonstrated a 99.2% accuracy rate in detecting early-stage cancers, cardiovascular conditions, and neurological disorders.</p><p>Hospitals in three countries have already begun pilot programs, with early results showing significant improvements in patient outcomes. The technology is expected to become widely available within the next two years, pending regulatory approval.</p><p>However, some experts caution that while the technology is promising, it should complement rather than replace human medical judgment. "AI is a powerful tool, but the human element in medicine remains irreplaceable," noted Dr. James Chen, a medical ethics professor.</p>',
  'A new AI system achieves 99% accuracy in early disease detection, potentially revolutionizing medical diagnostics and improving patient outcomes worldwide.',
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
);

-- Featured Article 2
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000002',
  'Global Stock Markets Surge Following Economic Policy Announcements',
  'Major indices reach record highs as investors respond to new fiscal measures',
  '<p>Stock markets around the world experienced significant gains today following announcements of new economic policies from several major economies. The Dow Jones Industrial Average closed up 3.2%, while European and Asian markets saw similar rallies.</p><p>The surge comes after coordinated policy announcements from central banks and finance ministries, signaling a unified approach to economic stimulus. Analysts suggest that the measures, which include infrastructure investment and tax incentives, could spur sustained growth.</p><p>"This is exactly the kind of coordinated action we needed to see," said economist Dr. Maria Rodriguez. "The markets are responding to what they perceive as a clear path forward for global economic recovery."</p><p>Technology stocks led the gains, with major tech companies seeing increases of 5-8%. Energy and financial sectors also posted strong performances, reflecting optimism about economic expansion.</p><p>However, some market watchers remain cautious. "While today''s gains are impressive, we need to see sustained policy implementation and real economic indicators improving," warned investment strategist Robert Kim.</p>',
  'Global stock markets surge to record highs following coordinated economic policy announcements from major economies.',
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
);

-- Breaking News Article 1
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000003',
  'Major Climate Summit Reaches Historic Agreement on Carbon Emissions',
  '196 countries commit to 50% reduction target by 2030',
  '<p>In a historic moment for global climate action, representatives from 196 countries have reached a landmark agreement to reduce carbon emissions by 50% by 2030. The agreement, reached after two weeks of intensive negotiations, represents the most ambitious climate target ever set.</p><p>"This is a turning point in human history," said UN Climate Envoy Dr. Elena Vasquez. "For the first time, we have a truly global commitment that matches the scale of the challenge we face."</p><p>The agreement includes binding commitments from all major economies, with developed nations pledging financial support for developing countries'' transition to renewable energy. The deal also establishes a new carbon trading system and creates a fund for climate adaptation in vulnerable regions.</p><p>Environmental groups have praised the agreement while emphasizing the need for rapid implementation. "The target is ambitious, but achievable if we act now," said Green Earth Foundation director Mark Thompson.</p><p>Implementation will begin immediately, with countries required to submit detailed action plans within 90 days. The agreement includes mechanisms for monitoring and enforcement, addressing previous concerns about accountability.</p>',
  '196 countries reach historic agreement to cut carbon emissions by 50% by 2030, marking a major milestone in global climate action.',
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
);

-- Breaking News Article 2
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000004',
  'Healthcare Reform Bill Passes Senate in Narrow Vote',
  'Legislation expands coverage to 15 million additional Americans',
  '<p>The Senate has passed a comprehensive healthcare reform bill in a 52-48 vote, expanding health insurance coverage to an estimated 15 million additional Americans. The legislation, which has been debated for months, represents the largest expansion of healthcare access in over a decade.</p><p>"This is a victory for American families who have struggled to access affordable healthcare," said Senator Patricia Martinez, one of the bill''s primary sponsors. "We''ve taken a significant step toward ensuring that healthcare is a right, not a privilege."</p><p>The bill includes provisions for expanding Medicaid eligibility, creating new subsidies for middle-income families, and establishing a public option in states that choose to participate. It also includes measures to reduce prescription drug costs and expand mental health coverage.</p><p>Opponents of the bill argue that it will increase government spending and could lead to longer wait times for medical services. "This legislation is fiscally irresponsible," said Senator John Mitchell. "We''re creating a system we can''t afford."</p><p>The bill now moves to the House of Representatives, where it is expected to face additional debate. If passed, it would go to the President for signature, with implementation beginning next year.</p>',
  'Senate passes healthcare reform bill expanding coverage to 15 million Americans in narrow 52-48 vote.',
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
);

-- Regular Published Articles
INSERT INTO articles (
  id, headline, subheading, content, summary, author_id, category_id, primary_region_id,
  hero_image_url, image_caption, status, published_at, featured, breaking, view_count, created_at
) VALUES (
  'a0000000-0000-0000-0000-000000000005',
  'New Museum Exhibition Celebrates Contemporary Art Movement',
  'Major retrospective showcases works from emerging artists across five continents',
  '<p>A groundbreaking new exhibition opening this weekend at the Metropolitan Art Museum will showcase the work of contemporary artists from around the world. The exhibition, titled "Global Voices: Art in the 21st Century," features over 200 works from 45 artists representing five continents.</p><p>"This exhibition represents the diversity and dynamism of contemporary art today," said curator Dr. Amanda Chen. "We''re bringing together voices that haven''t always been heard in traditional art institutions."</p><p>The exhibition includes paintings, sculptures, digital installations, and performance art pieces. Many of the works address themes of identity, migration, climate change, and social justice.</p><p>One highlight is a large-scale installation by Brazilian artist Carlos Mendez that uses recycled materials to create a commentary on environmental waste. Another featured piece is a digital projection by Japanese artist Yuki Tanaka that explores the intersection of technology and human emotion.</p><p>The museum has extended its hours for the exhibition, which will run for three months. Special events including artist talks, workshops, and guided tours are scheduled throughout the run.</p>',
  'Major new exhibition at Metropolitan Art Museum showcases contemporary works from 45 artists across five continents.',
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
  '<p>The opening ceremony of the 2026 Olympic Games captivated a global audience of over 2 billion viewers with a stunning display of artistry, technology, and cultural celebration. The three-hour ceremony, held in the newly constructed Olympic Stadium, featured performances from hundreds of dancers, musicians, and athletes.</p><p>"This was a celebration not just of sport, but of humanity coming together," said ceremony director Maria Santos. "We wanted to showcase the beauty of our culture while honoring the Olympic spirit of unity."</p><p>The ceremony included a breathtaking light show using drone technology, traditional dance performances representing the host nation''s diverse regions, and a parade of athletes from 206 participating countries. The lighting of the Olympic cauldron was particularly memorable, with the flame carried by a former Olympic champion who had overcome significant personal challenges.</p><p>Social media was abuzz with praise for the ceremony, with viewers from around the world sharing their favorite moments. The hashtag #Olympics2026 trended globally throughout the broadcast.</p><p>The Games will feature 33 sports and 339 events over the next two weeks, with athletes competing for medals in venues across the host city. Organizers expect record-breaking attendance and viewership.</p>',
  'Olympic Games opening ceremony captivates 2 billion viewers with spectacular cultural celebration and technological displays.',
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
  '<p>The International Space Agency has announced plans for an ambitious mission to Europa, one of Jupiter''s largest moons, to search for signs of life in its subsurface ocean. The mission, scheduled to launch in 2028, will send an advanced probe equipped with instruments designed to analyze the moon''s ice-covered surface and the ocean beneath.</p><p>"Europa represents one of the best opportunities in our solar system to find evidence of life beyond Earth," said mission director Dr. Robert Chen. "The subsurface ocean has all the conditions we believe are necessary for life as we know it."</p><p>The probe will spend three years orbiting Europa, using radar to map the ice shell and spectrometers to analyze surface composition. A lander component will drill through the ice to sample the ocean directly.</p><p>Scientists believe Europa''s ocean, which contains more water than all of Earth''s oceans combined, could harbor microbial life. The mission will test this hypothesis by looking for biomarkers and analyzing the ocean''s chemistry.</p><p>Funding for the mission comes from a consortium of space agencies from 12 countries, representing the largest international space collaboration in history. The total mission cost is estimated at $4.5 billion.</p>',
  'International Space Agency announces 2028 mission to Europa to search for signs of life in the moon''s subsurface ocean.',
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
  '<p>For the first time in history, renewable energy sources have surpassed fossil fuels in global electricity generation, according to a new report from the International Energy Agency. Wind and solar power now account for more than 50% of new power capacity added worldwide.</p><p>"This is a historic milestone," said IEA director Fatih Birol. "We''re witnessing the energy transition accelerate at a pace that exceeded even our most optimistic projections."</p><p>The shift has been driven by falling costs of renewable technology, government incentives, and growing corporate commitments to carbon neutrality. Solar panel costs have dropped by 90% over the past decade, while wind turbine efficiency has improved dramatically.</p><p>China leads the world in renewable energy installation, followed by the United States and European Union. However, developing countries are also making significant investments, with India and Brazil seeing rapid growth in solar and wind capacity.</p><p>Despite this progress, experts warn that much more needs to be done to meet global climate targets. "We''re on the right track, but we need to accelerate even further," said climate scientist Dr. Sarah Johnson.</p>',
  'Renewable energy surpasses fossil fuels in global electricity generation for the first time, marking a historic shift in the world''s energy landscape.',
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
  '<p>One of the world''s largest technology companies has unveiled its latest artificial intelligence assistant, promising more natural conversations and improved understanding of context and nuance. The new system, demonstrated at the company''s annual developer conference, represents a significant leap forward in conversational AI.</p><p>"This isn''t just an incremental improvement," said the company''s AI research director. "We''ve fundamentally rethought how AI understands and responds to human communication."</p><p>The new assistant can maintain context across extended conversations, understand subtle humor and sarcasm, and adapt its communication style based on the user''s preferences. Early demonstrations showed the system engaging in complex discussions about literature, science, and current events.</p><p>The technology will be integrated into the company''s existing products, including smartphones, smart speakers, and productivity software. Developers will also have access to APIs to build their own applications using the technology.</p><p>Privacy advocates have raised concerns about the data collection required to train such systems, though the company has emphasized its commitment to user privacy and data security. The system will be available in beta starting next month.</p>',
  'Major tech company unveils advanced AI assistant with improved natural language understanding and conversational abilities.',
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
  '<p>The cryptocurrency market experienced significant volatility today as several major governments announced new regulatory frameworks for digital assets. Bitcoin prices swung by over 15% during trading, while Ethereum and other major cryptocurrencies saw similar fluctuations.</p><p>"The market is trying to digest what these regulations mean for the future of cryptocurrency," said crypto analyst Michael Park. "There''s uncertainty, but also recognition that clear regulations could actually be positive for adoption."</p><p>The announcements included proposals for consumer protection measures, anti-money laundering requirements, and tax reporting obligations. Some countries are also exploring the creation of central bank digital currencies.</p><p>Proponents of cryptocurrency argue that regulation will bring legitimacy and stability to the market, making digital assets more attractive to institutional investors. Critics, however, worry that excessive regulation could stifle innovation.</p><p>The regulatory landscape is still evolving, with different countries taking different approaches. This patchwork of regulations creates challenges for global cryptocurrency platforms, which must navigate varying requirements in different jurisdictions.</p>',
  'Cryptocurrency markets experience major volatility as governments announce new regulatory frameworks for digital assets.',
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
);

-- ============================================
-- ARTICLE TOPICS (Many-to-Many Relationships)
-- ============================================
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

-- ============================================
-- ARTICLE REGIONS (Many-to-Many Relationships)
-- ============================================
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

-- ============================================
-- LIVE TICKER ITEMS
-- ============================================
INSERT INTO live_ticker_items (headline, article_id, category_id, priority, is_active, created_at) VALUES
  ('Breaking: Climate Summit Reaches Historic Agreement', 'a0000000-0000-0000-0000-000000000003', (SELECT id FROM categories WHERE slug = 'world' LIMIT 1), 10, true, NOW() - INTERVAL '3 hours'),
  ('Healthcare Reform Bill Passes Senate', 'a0000000-0000-0000-0000-000000000004', (SELECT id FROM categories WHERE slug = 'politics' LIMIT 1), 9, true, NOW() - INTERVAL '5 hours'),
  ('Stock Markets Reach Record Highs', 'a0000000-0000-0000-0000-000000000002', (SELECT id FROM categories WHERE slug = 'business' LIMIT 1), 7, true, NOW() - INTERVAL '1 day'),
  ('Olympic Games Opening Ceremony Begins', 'a0000000-0000-0000-0000-000000000006', (SELECT id FROM categories WHERE slug = 'sports' LIMIT 1), 6, true, NOW() - INTERVAL '12 hours'),
  ('New AI System Transforms Healthcare', 'a0000000-0000-0000-0000-000000000001', (SELECT id FROM categories WHERE slug = 'tech' LIMIT 1), 5, true, NOW() - INTERVAL '2 days'),
  ('Renewable Energy Surpasses Fossil Fuels', NULL, (SELECT id FROM categories WHERE slug = 'science' LIMIT 1), 4, true, NOW() - INTERVAL '2 days'),
  ('Space Mission to Europa Announced', 'a0000000-0000-0000-0000-000000000007', (SELECT id FROM categories WHERE slug = 'science' LIMIT 1), 3, true, NOW() - INTERVAL '1 day')
ON CONFLICT DO NOTHING;

-- ============================================
-- NOTES FOR IMPLEMENTATION
-- ============================================
-- 1. Before running this script, ensure you have:
--    - Run schema.sql to create tables and seed basic categories/regions
--    - Created users in Supabase Auth (or temporarily modify profiles table to allow inserts)
--
-- 2. To use with actual Supabase Auth users:
--    - Replace the placeholder UUIDs in profiles with actual user IDs from auth.users
--    - Or create users first and use their IDs
--
-- 3. If you get foreign key constraint errors:
--    - Temporarily disable RLS: ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
--    - Or create a test user in Supabase Auth and use that user's ID
--
-- 4. After inserting mock data, verify:
--    - SELECT COUNT(*) FROM articles WHERE status = 'published';
--    - SELECT COUNT(*) FROM live_ticker_items WHERE is_active = true;
--    - Check that featured and breaking articles are properly flagged
