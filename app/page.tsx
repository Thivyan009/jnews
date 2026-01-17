import Link from "next/link"
import { Header } from "@/components/header"
import { StoryCard } from "@/components/story-card"
import { LiveTicker } from "@/components/live-ticker"
import { Advertisements } from "@/components/advertisements"
import { getPublishedArticles, getFeaturedArticles, getBreakingArticles, getMostViewedArticles, getRIPArticles } from "@/lib/db/articles"
import { getActiveLiveTickerItems, getPreviousHeadlines } from "@/lib/db/live-ticker"
import { getActiveAds } from "@/lib/db/ads"

export default async function HomePage() {
  // Fetch articles from database with error handling
  let featuredArticles: any[] = []
  let breakingArticles: any[] = []
  let recentArticles: any[] = []
  let mostViewedArticles: any[] = []
  let ripArticles: any[] = []
  let liveItems: any[] = []
  let previousHeadlines: any[] = []
  let activeAds: any[] = []

  try {
    activeAds = await getActiveAds('sidebar')
  } catch (error) {
    console.error('Error fetching active ads:', error)
  }

  try {
    featuredArticles = await getFeaturedArticles(1)
  } catch (error) {
    console.error('Error fetching featured articles:', error)
  }

  try {
    breakingArticles = await getBreakingArticles(5)
  } catch (error) {
    console.error('Error fetching breaking articles:', error)
  }

  try {
    recentArticles = await getPublishedArticles(10)
  } catch (error) {
    console.error('Error fetching recent articles:', error)
  }

  try {
    mostViewedArticles = await getMostViewedArticles(5)
  } catch (error) {
    console.error('Error fetching most viewed articles:', error)
  }

  try {
    ripArticles = await getRIPArticles(5)
  } catch (error) {
    console.error('Error fetching RIP articles:', error)
  }

  try {
    liveItems = await getActiveLiveTickerItems()
  } catch (error) {
    console.error('Error fetching live ticker items:', error)
  }

  try {
    previousHeadlines = await getPreviousHeadlines(2)
  } catch (error) {
    console.error('Error fetching previous headlines:', error)
  }

  // Use featured article as main headline, or first published article
  const mainHeadline = featuredArticles[0] || recentArticles[0]
  
  // Filter out main headline from recent articles
  const recentNewsArticles = mainHeadline 
    ? recentArticles.filter(article => article.id !== mainHeadline.id)
    : recentArticles

  // Transform live ticker items for component
  const formattedLiveItems = liveItems.map((item) => ({
    id: item.article_id || item.id,
    headline: item.headline,
    category: item.category?.name || "",
    timestamp: new Date(item.created_at),
    hasArticle: !!item.article_id,
  }))
  return (
    <>
      <Header />
      <main className="bg-background">
        {/* Headlines Section */}
        <div className="border-b border-border">
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              {/* Main Headline */}
              {mainHeadline && (
                <div className="md:col-span-2">
                  <StoryCard
                    id={mainHeadline.id}
                    headline={mainHeadline.headline}
                    summary={mainHeadline.summary || mainHeadline.subheading || ""}
                    image={mainHeadline.hero_image_url || "/placeholder.jpg"}
                    category={mainHeadline.category?.name || ""}
                    timestamp={mainHeadline.published_at ? new Date(mainHeadline.published_at) : new Date(mainHeadline.created_at)}
                    region={mainHeadline.primary_region?.name || ""}
                    variant="hero"
                  />
                </div>
              )}

              {/* Live Widgets with Previous 2 Headlines */}
              <div className="md:col-span-1 space-y-3">
                <LiveTicker items={formattedLiveItems} />
                
                {/* Previous 2 Headlines */}
                {previousHeadlines.length > 0 && (
                  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-foreground text-background px-3 py-2">
                      <h3 className="font-semibold text-xs uppercase tracking-widest">Previous Headlines</h3>
                    </div>
                    <div className="divide-y divide-border p-3">
                      {previousHeadlines.map((item) => (
                        <div key={item.id} className="py-2 first:pt-0 last:pb-0">
                          <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-1">{item.category}</p>
                          <Link
                            href={`/articles/${item.id}`}
                            className="text-xs font-sans font-bold text-foreground hover:text-muted-foreground transition-colors line-clamp-2 block"
                          >
                            {item.headline}
                          </Link>
                          <time className="text-xs text-muted-foreground mt-1 block">
                            {item.timestamp.toLocaleDateString()}
                          </time>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recent News, Most Viewed, RIP News - 3 Column Layout */}
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 py-4 sm:py-5 md:py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {/* Column 1: Recent News */}
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-sans font-bold mb-3 sm:mb-4">Recent News</h2>
              <div className="space-y-3">
                {recentNewsArticles.slice(0, 5).map((article) => (
                  <StoryCard
                    key={article.id}
                    id={article.id}
                    headline={article.headline}
                    summary={article.summary || article.subheading || ""}
                    image={article.hero_image_url || "/placeholder.jpg"}
                    category={article.category?.name || ""}
                    timestamp={article.published_at ? new Date(article.published_at) : new Date(article.created_at)}
                    region={article.primary_region?.name || ""}
                    variant="small"
                  />
                ))}
              </div>
            </div>

            {/* Column 2: Most Viewed */}
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-sans font-bold mb-3 sm:mb-4">Most Viewed</h2>
              <div className="space-y-3">
                {mostViewedArticles.length > 0 ? (
                  mostViewedArticles.map((article) => (
                    <StoryCard
                      key={article.id}
                      id={article.id}
                      headline={article.headline}
                      summary={article.summary || article.subheading || ""}
                      image={article.hero_image_url || "/placeholder.jpg"}
                      category={article.category?.name || ""}
                      timestamp={article.published_at ? new Date(article.published_at) : new Date(article.created_at)}
                      region={article.primary_region?.name || ""}
                      variant="small"
                    />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No articles available yet.</p>
                )}
              </div>
            </div>

            {/* Column 3: RIP News with Advertisements */}
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-sans font-bold mb-3 sm:mb-4">RIP News</h2>
              <div className="space-y-3 mb-6">
                {ripArticles.length > 0 ? (
                  ripArticles.map((article) => (
                    <StoryCard
                      key={article.id}
                      id={article.id}
                      headline={article.headline}
                      summary={article.summary || article.subheading || ""}
                      image={article.hero_image_url || "/placeholder.jpg"}
                      category={article.category?.name || ""}
                      timestamp={article.published_at ? new Date(article.published_at) : new Date(article.created_at)}
                      region={article.primary_region?.name || ""}
                      variant="small"
                    />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No obituary news available.</p>
                )}
              </div>
              {/* Advertisements Section */}
              <div>
                <h3 className="text-base sm:text-lg font-sans font-bold mb-3">Advertisement</h3>
                <Advertisements ads={activeAds} />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground">
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-4 sm:mb-6">
              <div>
                <h3 className="font-semibold mb-3 sm:mb-4">About</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 sm:mb-4">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Archive
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Topics
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Subscribe
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 sm:mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 sm:mb-4">Follow</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Twitter
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      Facebook
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:opacity-75 transition-opacity">
                      LinkedIn
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-primary-foreground/20 pt-4 sm:pt-6 text-center text-sm opacity-75">
              <p>&copy; 2026 Jnews. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
