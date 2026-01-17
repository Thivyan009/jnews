/**
 * Script to seed the database with mock data
 * 
 * Usage:
 * 1. Make sure you have NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
 * 2. Run: npx tsx scripts/seed-mock-data.ts
 * 
 * Note: This script uses the service role key for admin access.
 * For production, create a proper admin script with proper authentication.
 */

import { createClient } from '@supabase/supabase-js'

// You'll need to add SUPABASE_SERVICE_ROLE_KEY to your .env.local
// Get it from: Supabase Dashboard > Settings > API > service_role key
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_URL is not set in environment variables')
  process.exit(1)
}

if (!supabaseServiceKey) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_ANON_KEY is not set in environment variables')
  process.exit(1)
}

if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('⚠️  Warning: Using ANON_KEY instead of SERVICE_ROLE_KEY')
  console.warn('   Some operations may fail due to RLS policies.')
  console.warn('   Consider adding SUPABASE_SERVICE_ROLE_KEY to .env.local for better access.\n')
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Mock profiles data
const mockProfiles = [
  {
    id: '00000000-0000-0000-0000-000000000001',
    email: 'sarah.chen@news.com',
    full_name: 'Sarah Chen',
    role: 'reporter' as const,
    bio: 'Award-winning journalist covering technology and innovation.',
    credentials: 'Senior Tech Correspondent, 8 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000002',
    email: 'michael.rodriguez@news.com',
    full_name: 'Michael Rodriguez',
    role: 'reporter' as const,
    bio: 'Political analyst and investigative journalist.',
    credentials: 'Political Correspondent, 12 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000003',
    email: 'emma.watson@news.com',
    full_name: 'Emma Watson',
    role: 'reporter' as const,
    bio: 'Business and economics reporter with focus on global markets.',
    credentials: 'Economics Correspondent, 6 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000004',
    email: 'david.kim@news.com',
    full_name: 'David Kim',
    role: 'reporter' as const,
    bio: 'Science and health journalist covering medical breakthroughs.',
    credentials: 'Science Reporter, 5 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000005',
    email: 'lisa.anderson@news.com',
    full_name: 'Lisa Anderson',
    role: 'editor' as const,
    bio: 'Editor-in-chief with 15 years of experience in digital journalism.',
    credentials: 'Editor-in-Chief, 15 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000006',
    email: 'james.martin@news.com',
    full_name: 'James Martin',
    role: 'editor' as const,
    bio: 'Managing editor overseeing daily news operations.',
    credentials: 'Managing Editor, 10 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000007',
    email: 'priya.patel@news.com',
    full_name: 'Priya Patel',
    role: 'reporter' as const,
    bio: 'Culture and arts journalist covering entertainment industry.',
    credentials: 'Culture Reporter, 4 years experience',
  },
  {
    id: '00000000-0000-0000-0000-000000000008',
    email: 'robert.taylor@news.com',
    full_name: 'Robert Taylor',
    role: 'reporter' as const,
    bio: 'Sports journalist covering major leagues and international events.',
    credentials: 'Sports Correspondent, 7 years experience',
  },
]

const mockTopics = [
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'News and analysis about AI developments' },
  { name: 'Climate Change', slug: 'climate-change', description: 'Environmental news and climate science' },
  { name: 'Elections', slug: 'elections', description: 'Election coverage and political campaigns' },
  { name: 'Stock Market', slug: 'stock-market', description: 'Financial markets and trading news' },
  { name: 'Healthcare Policy', slug: 'healthcare-policy', description: 'Healthcare legislation and policy changes' },
  { name: 'Space Exploration', slug: 'space-exploration', description: 'Space missions and astronomy news' },
  { name: 'Film & TV', slug: 'film-tv', description: 'Entertainment industry news' },
  { name: 'Olympics', slug: 'olympics', description: 'Olympic games coverage' },
  { name: 'Cryptocurrency', slug: 'cryptocurrency', description: 'Digital currency and blockchain news' },
  { name: 'Renewable Energy', slug: 'renewable-energy', description: 'Clean energy and sustainability' },
]

const mockArticles = [
  {
    id: 'a0000000-0000-0000-0000-000000000001',
    headline: 'Revolutionary AI Breakthrough Transforms Healthcare Diagnostics',
    subheading: 'New machine learning system achieves 99% accuracy in early disease detection',
    content: '<p>In a groundbreaking development that could reshape medical diagnostics, researchers have unveiled an artificial intelligence system capable of detecting diseases with unprecedented accuracy. The new technology, developed over five years by an international team of scientists, uses advanced neural networks to analyze medical imaging data.</p><p>"This represents a paradigm shift in how we approach early disease detection," said Dr. Sarah Mitchell, lead researcher on the project. "The system can identify conditions that would typically require multiple specialists and extensive testing."</p><p>The AI platform has been trained on millions of medical images and patient records, learning to recognize patterns that are imperceptible to the human eye. In clinical trials, the system demonstrated a 99.2% accuracy rate in detecting early-stage cancers, cardiovascular conditions, and neurological disorders.</p>',
    summary: 'A new AI system achieves 99% accuracy in early disease detection, potentially revolutionizing medical diagnostics and improving patient outcomes worldwide.',
    author_id: '00000000-0000-0000-0000-000000000001',
    category_slug: 'tech',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'AI system analyzing medical imaging data',
    status: 'published' as const,
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    featured: true,
    breaking: false,
    view_count: 15420,
    topic_slugs: ['artificial-intelligence', 'healthcare-policy'],
    region_slugs: ['global', 'north-america'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000002',
    headline: 'Global Stock Markets Surge Following Economic Policy Announcements',
    subheading: 'Major indices reach record highs as investors respond to new fiscal measures',
    content: '<p>Stock markets around the world experienced significant gains today following announcements of new economic policies from several major economies. The Dow Jones Industrial Average closed up 3.2%, while European and Asian markets saw similar rallies.</p><p>The surge comes after coordinated policy announcements from central banks and finance ministries, signaling a unified approach to economic stimulus. Analysts suggest that the measures, which include infrastructure investment and tax incentives, could spur sustained growth.</p>',
    summary: 'Global stock markets surge to record highs following coordinated economic policy announcements from major economies.',
    author_id: '00000000-0000-0000-0000-000000000003',
    category_slug: 'business',
    region_slug: 'global',
    hero_image_url: '/economic-policy-world-markets.jpg',
    image_caption: 'Trading floor showing market activity',
    status: 'published' as const,
    published_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    featured: true,
    breaking: false,
    view_count: 12850,
    topic_slugs: ['stock-market'],
    region_slugs: ['global', 'europe', 'asia'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000003',
    headline: 'Major Climate Summit Reaches Historic Agreement on Carbon Emissions',
    subheading: '196 countries commit to 50% reduction target by 2030',
    content: '<p>In a historic moment for global climate action, representatives from 196 countries have reached a landmark agreement to reduce carbon emissions by 50% by 2030. The agreement, reached after two weeks of intensive negotiations, represents the most ambitious climate target ever set.</p><p>"This is a turning point in human history," said UN Climate Envoy Dr. Elena Vasquez. "For the first time, we have a truly global commitment that matches the scale of the challenge we face."</p>',
    summary: '196 countries reach historic agreement to cut carbon emissions by 50% by 2030, marking a major milestone in global climate action.',
    author_id: '00000000-0000-0000-0000-000000000001',
    category_slug: 'world',
    region_slug: 'global',
    hero_image_url: '/climate-science-technology.jpg',
    image_caption: 'World leaders at climate summit',
    status: 'published' as const,
    published_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: true,
    view_count: 45230,
    topic_slugs: ['climate-change', 'renewable-energy'],
    region_slugs: ['global'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000004',
    headline: 'Healthcare Reform Bill Passes Senate in Narrow Vote',
    subheading: 'Legislation expands coverage to 15 million additional Americans',
    content: '<p>The Senate has passed a comprehensive healthcare reform bill in a 52-48 vote, expanding health insurance coverage to an estimated 15 million additional Americans. The legislation, which has been debated for months, represents the largest expansion of healthcare access in over a decade.</p>',
    summary: 'Senate passes healthcare reform bill expanding coverage to 15 million Americans in narrow 52-48 vote.',
    author_id: '00000000-0000-0000-0000-000000000002',
    category_slug: 'politics',
    region_slug: 'national',
    hero_image_url: '/healthcare-politics.jpg',
    image_caption: 'Senate chamber during vote',
    status: 'published' as const,
    published_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: true,
    view_count: 38920,
    topic_slugs: ['healthcare-policy', 'elections'],
    region_slugs: ['national', 'north-america'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000005',
    headline: 'New Museum Exhibition Celebrates Contemporary Art Movement',
    subheading: 'Major retrospective showcases works from emerging artists across five continents',
    content: '<p>A groundbreaking new exhibition opening this weekend at the Metropolitan Art Museum will showcase the work of contemporary artists from around the world. The exhibition, titled "Global Voices: Art in the 21st Century," features over 200 works from 45 artists representing five continents.</p>',
    summary: 'Major new exhibition at Metropolitan Art Museum showcases contemporary works from 45 artists across five continents.',
    author_id: '00000000-0000-0000-0000-000000000007',
    category_slug: 'culture',
    region_slug: 'global',
    hero_image_url: '/museum-art-culture.jpg',
    image_caption: 'Contemporary art installation',
    status: 'published' as const,
    published_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 8750,
    topic_slugs: ['film-tv'],
    region_slugs: ['global'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000006',
    headline: 'Olympic Games Opening Ceremony Wows Global Audience',
    subheading: 'Spectacular show celebrates host nation\'s culture and history',
    content: '<p>The opening ceremony of the 2026 Olympic Games captivated a global audience of over 2 billion viewers with a stunning display of artistry, technology, and cultural celebration. The three-hour ceremony, held in the newly constructed Olympic Stadium, featured performances from hundreds of dancers, musicians, and athletes.</p>',
    summary: 'Olympic Games opening ceremony captivates 2 billion viewers with spectacular cultural celebration and technological displays.',
    author_id: '00000000-0000-0000-0000-000000000008',
    category_slug: 'sports',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'Olympic opening ceremony',
    status: 'published' as const,
    published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 23450,
    topic_slugs: ['olympics'],
    region_slugs: ['global'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000007',
    headline: 'Space Agency Announces Mission to Jupiter\'s Moon Europa',
    subheading: 'Unmanned probe will search for signs of life in subsurface ocean',
    content: '<p>The International Space Agency has announced plans for an ambitious mission to Europa, one of Jupiter\'s largest moons, to search for signs of life in its subsurface ocean. The mission, scheduled to launch in 2028, will send an advanced probe equipped with instruments designed to analyze the moon\'s ice-covered surface and the ocean beneath.</p>',
    summary: 'International Space Agency announces 2028 mission to Europa to search for signs of life in the moon\'s subsurface ocean.',
    author_id: '00000000-0000-0000-0000-000000000004',
    category_slug: 'science',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'Artist\'s rendering of Europa mission',
    status: 'published' as const,
    published_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 15680,
    topic_slugs: ['space-exploration'],
    region_slugs: ['global'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000008',
    headline: 'Renewable Energy Surpasses Fossil Fuels in Global Electricity Generation',
    subheading: 'Wind and solar now account for over 50% of new power capacity',
    content: '<p>For the first time in history, renewable energy sources have surpassed fossil fuels in global electricity generation, according to a new report from the International Energy Agency. Wind and solar power now account for more than 50% of new power capacity added worldwide.</p>',
    summary: 'Renewable energy surpasses fossil fuels in global electricity generation for the first time, marking a historic shift in the world\'s energy landscape.',
    author_id: '00000000-0000-0000-0000-000000000001',
    category_slug: 'science',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'Wind and solar farms',
    status: 'published' as const,
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 12450,
    topic_slugs: ['renewable-energy', 'climate-change'],
    region_slugs: ['global', 'asia'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000009',
    headline: 'Tech Giant Unveils Next-Generation AI Assistant',
    subheading: 'New system promises more natural conversations and better understanding',
    content: '<p>One of the world\'s largest technology companies has unveiled its latest artificial intelligence assistant, promising more natural conversations and improved understanding of context and nuance. The new system, demonstrated at the company\'s annual developer conference, represents a significant leap forward in conversational AI.</p>',
    summary: 'Major tech company unveils advanced AI assistant with improved natural language understanding and conversational abilities.',
    author_id: '00000000-0000-0000-0000-000000000001',
    category_slug: 'tech',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'AI assistant interface',
    status: 'published' as const,
    published_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 18920,
    topic_slugs: ['artificial-intelligence'],
    region_slugs: ['global'],
  },
  {
    id: 'a0000000-0000-0000-0000-000000000010',
    headline: 'Cryptocurrency Market Sees Major Volatility Following Regulatory Announcements',
    subheading: 'Bitcoin and Ethereum prices swing as governments clarify stance on digital assets',
    content: '<p>The cryptocurrency market experienced significant volatility today as several major governments announced new regulatory frameworks for digital assets. Bitcoin prices swung by over 15% during trading, while Ethereum and other major cryptocurrencies saw similar fluctuations.</p>',
    summary: 'Cryptocurrency markets experience major volatility as governments announce new regulatory frameworks for digital assets.',
    author_id: '00000000-0000-0000-0000-000000000003',
    category_slug: 'business',
    region_slug: 'global',
    hero_image_url: '/placeholder.jpg',
    image_caption: 'Cryptocurrency trading chart',
    status: 'published' as const,
    published_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    featured: false,
    breaking: false,
    view_count: 11230,
    topic_slugs: ['cryptocurrency', 'stock-market'],
    region_slugs: ['global'],
  },
]

const mockLiveTickerItems = [
  {
    headline: 'Breaking: Climate Summit Reaches Historic Agreement',
    article_id: 'a0000000-0000-0000-0000-000000000003',
    category_slug: 'world',
    priority: 10,
  },
  {
    headline: 'Healthcare Reform Bill Passes Senate',
    article_id: 'a0000000-0000-0000-0000-000000000004',
    category_slug: 'politics',
    priority: 9,
  },
  {
    headline: 'Stock Markets Reach Record Highs',
    article_id: 'a0000000-0000-0000-0000-000000000002',
    category_slug: 'business',
    priority: 7,
  },
  {
    headline: 'Olympic Games Opening Ceremony Begins',
    article_id: 'a0000000-0000-0000-0000-000000000006',
    category_slug: 'sports',
    priority: 6,
  },
  {
    headline: 'New AI System Transforms Healthcare',
    article_id: 'a0000000-0000-0000-0000-000000000001',
    category_slug: 'tech',
    priority: 5,
  },
  {
    headline: 'Renewable Energy Surpasses Fossil Fuels',
    article_id: null,
    category_slug: 'science',
    priority: 4,
  },
  {
    headline: 'Space Mission to Europa Announced',
    article_id: 'a0000000-0000-0000-0000-000000000007',
    category_slug: 'science',
    priority: 3,
  },
]

async function seedData() {
  console.log('🌱 Starting to seed mock data...\n')

  try {
    // Step 1: Insert profiles (with error handling for existing ones)
    console.log('📝 Inserting profiles...')
    console.log('   Note: Profiles require corresponding auth.users entries.')
    console.log('   If you get foreign key errors, use database/mock-data-dev.sql instead.\n')
    
    let profilesInserted = 0
    let profilesSkipped = 0
    
    for (const profile of mockProfiles) {
      const { error } = await supabase
        .from('profiles')
        .upsert(profile, { onConflict: 'id' })
      
      if (error) {
        if (error.message.includes('foreign key') || error.message.includes('profiles_id_fkey')) {
          console.warn(`   ⚠️  Skipped profile ${profile.email} (foreign key constraint - use mock-data-dev.sql)`)
          profilesSkipped++
        } else if (!error.message.includes('duplicate') && !error.message.includes('unique')) {
          console.error(`   ❌ Error inserting profile ${profile.email}:`, error.message)
        } else {
          profilesSkipped++
        }
      } else {
        profilesInserted++
      }
    }
    
    if (profilesSkipped > 0 && profilesInserted === 0) {
      console.log('\n   ⚠️  All profiles were skipped due to foreign key constraints.')
      console.log('   💡 Solution: Run database/mock-data-dev.sql in Supabase SQL Editor instead.')
      console.log('      This will temporarily disable the constraint for development.\n')
    } else {
      console.log(`✅ Profiles: ${profilesInserted} inserted, ${profilesSkipped} skipped\n`)
    }

    // Step 2: Insert topics
    console.log('🏷️  Inserting topics...')
    for (const topic of mockTopics) {
      const { error } = await supabase
        .from('topics')
        .upsert(topic, { onConflict: 'slug' })
      
      if (error && !error.message.includes('duplicate') && !error.message.includes('unique')) {
        console.error(`Error inserting topic ${topic.slug}:`, error.message)
      }
    }
    console.log('✅ Topics inserted\n')

    // Step 3: Get category and region IDs
    console.log('🔍 Fetching category and region IDs...')
    const { data: categories } = await supabase.from('categories').select('id, slug')
    const { data: regions } = await supabase.from('regions').select('id, slug')
    const { data: topics } = await supabase.from('topics').select('id, slug')

    if (!categories || !regions || !topics) {
      throw new Error('Failed to fetch categories, regions, or topics')
    }

    const categoryMap = new Map(categories.map(c => [c.slug, c.id]))
    const regionMap = new Map(regions.map(r => [r.slug, r.id]))
    const topicMap = new Map(topics.map(t => [t.slug, t.id]))
    console.log('✅ Category and region IDs fetched\n')

    // Step 4: Insert articles
    console.log('📰 Inserting articles...')
    for (const article of mockArticles) {
      const categoryId = categoryMap.get(article.category_slug)
      const regionId = regionMap.get(article.region_slug)

      if (!categoryId || !regionId) {
        console.error(`Missing category or region for article ${article.id}`)
        continue
      }

      const { error: articleError } = await supabase
        .from('articles')
        .upsert({
          id: article.id,
          headline: article.headline,
          subheading: article.subheading,
          content: article.content,
          summary: article.summary,
          author_id: article.author_id,
          category_id: categoryId,
          primary_region_id: regionId,
          hero_image_url: article.hero_image_url,
          image_caption: article.image_caption,
          status: article.status,
          published_at: article.published_at,
          featured: article.featured,
          breaking: article.breaking,
          view_count: article.view_count,
        }, { onConflict: 'id' })

      if (articleError) {
        console.error(`Error inserting article ${article.id}:`, articleError.message)
        continue
      }

      // Insert article topics
      if (article.topic_slugs && article.topic_slugs.length > 0) {
        const topicLinks = article.topic_slugs
          .map(slug => topicMap.get(slug))
          .filter(Boolean)
          .map(topicId => ({
            article_id: article.id,
            topic_id: topicId!,
          }))

        if (topicLinks.length > 0) {
          // Delete existing links first
          await supabase.from('article_topics').delete().eq('article_id', article.id)
          // Insert new links
          await supabase.from('article_topics').insert(topicLinks)
        }
      }

      // Insert article regions
      if (article.region_slugs && article.region_slugs.length > 0) {
        const regionLinks = article.region_slugs
          .map(slug => regionMap.get(slug))
          .filter(Boolean)
          .map(regionId => ({
            article_id: article.id,
            region_id: regionId!,
          }))

        if (regionLinks.length > 0) {
          // Delete existing links first
          await supabase.from('article_regions').delete().eq('article_id', article.id)
          // Insert new links
          await supabase.from('article_regions').insert(regionLinks)
        }
      }
    }
    console.log('✅ Articles inserted\n')

    // Step 5: Insert live ticker items
    console.log('📺 Inserting live ticker items...')
    for (const item of mockLiveTickerItems) {
      const categoryId = categoryMap.get(item.category_slug)
      if (!categoryId) {
        console.error(`Missing category for live ticker item: ${item.headline}`)
        continue
      }

      const { error } = await supabase
        .from('live_ticker_items')
        .upsert({
          headline: item.headline,
          article_id: item.article_id,
          category_id: categoryId,
          priority: item.priority,
          is_active: true,
        }, { onConflict: 'headline' })

      if (error) {
        console.error(`Error inserting live ticker item:`, error.message)
      }
    }
    console.log('✅ Live ticker items inserted\n')

    console.log('🎉 Mock data seeding completed successfully!')
    console.log('\n📊 Summary:')
    console.log(`   - ${mockProfiles.length} profiles`)
    console.log(`   - ${mockTopics.length} topics`)
    console.log(`   - ${mockArticles.length} articles`)
    console.log(`   - ${mockLiveTickerItems.length} live ticker items`)

  } catch (error) {
    console.error('❌ Error seeding data:', error)
    process.exit(1)
  }
}

seedData()
