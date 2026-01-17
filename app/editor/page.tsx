import { redirect } from "next/navigation"
import { EditorSidebar } from "@/components/editor/sidebar"
import { StatsCard } from "@/components/editor/stats-card"
import { ArticleQueue } from "@/components/editor/article-queue"
import { LiveStories } from "@/components/editor/live-stories"
import { getCurrentUserProfile } from "@/lib/db/profile"
import { getPendingArticles, getPublishedArticles } from "@/lib/db/articles"
import { createClient } from "@/lib/supabase/server"

export default async function EditorDashboard() {
  const profile = await getCurrentUserProfile()
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    redirect("/auth/signin")
  }

  const pendingArticles = await getPendingArticles()
  const publishedArticles = await getPublishedArticles(100)

  // Get stats
  const supabase = await createClient()
  const { count: queueCount } = await supabase
    .from('articles')
    .select('*', { count: 'exact', head: true })
    .in('status', ['pending', 'submitted', 'revision-requested'])

  const { count: publishedCount } = await supabase
    .from('articles')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'published')

  // Calculate total views (simplified - just sum recent articles)
  const totalViews = publishedArticles.slice(0, 50).reduce((sum, a) => sum + (a.view_count || 0), 0)

  const formattedQueued = pendingArticles.slice(0, 3).map((article) => ({
    id: article.id,
    headline: article.headline,
    author: article.author?.full_name || 'Anonymous',
    status: article.status as const,
    submittedAt: article.submitted_at ? new Date(article.submitted_at) : new Date(article.created_at),
  }))

  const mockLiveStories = [
    {
      id: "live-1",
      headline: "Major Political Crisis Unfolds: Live Updates",
      lastUpdated: new Date(Date.now() - 5 * 60 * 1000),
      updateCount: 12,
    },
    {
      id: "live-2",
      headline: "Financial Markets React to Central Bank Decision: Developing",
      lastUpdated: new Date(Date.now() - 15 * 60 * 1000),
      updateCount: 8,
    },
  ]
  return (
    <div className="flex bg-background">
      <EditorSidebar />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b border-border sticky top-0 bg-background z-40">
          <div className="px-6 py-4">
            <h1 className="text-2xl font-sans font-bold text-foreground">Editorial Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Real-time overview of newsroom operations</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Stats grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <StatsCard label="Articles in Queue" value={queueCount?.toString() || "0"} change={0} trend="up" />
            <StatsCard label="Live Stories" value="0" change={0} trend="down" />
            <StatsCard label="Total Views" value={totalViews.toLocaleString()} change={0} trend="up" />
            <StatsCard label="Published" value={publishedCount?.toString() || "0"} change={0} trend="up" />
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column - Article Queue */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-sans font-bold text-foreground">Pending Review</h2>
                  <button className="text-sm text-foreground hover:text-muted-foreground font-medium transition-colors">
                    View All
                  </button>
                </div>
                <ArticleQueue articles={formattedQueued} />
              </div>
            </div>

            {/* Right column - Live Stories */}
            <div className="lg:col-span-1">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-sans font-bold text-foreground">Live Coverage</h2>
              </div>
              <LiveStories stories={mockLiveStories} />

              {/* Breaking news controls */}
              <div className="mt-6 bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-widest">Breaking Alert</h3>
                <textarea
                  placeholder="Enter breaking news headline..."
                  className="w-full p-2 bg-background border border-border rounded mb-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-foreground"
                  rows={3}
                />
                <button className="w-full px-4 py-2 bg-foreground text-background rounded font-medium text-sm hover:opacity-90 transition-opacity">
                  Publish Breaking Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
