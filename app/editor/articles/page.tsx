import { redirect } from "next/navigation"
import Link from "next/link"
import { EditorSidebar } from "@/components/editor/sidebar"
import { ArticleQueue } from "@/components/editor/article-queue"
import { getCurrentUserProfile } from "@/lib/db/profile"
import { getPendingArticles } from "@/lib/db/articles"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default async function ArticlesQueuePage() {
  const profile = await getCurrentUserProfile()
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    redirect("/auth/signin")
  }

  const allArticles = await getPendingArticles()
  
  const formattedArticles = allArticles.map((article) => ({
    id: article.id,
    headline: article.headline,
    author: article.author?.full_name || 'Anonymous',
    status: article.status as const,
    submittedAt: article.submitted_at ? new Date(article.submitted_at) : new Date(article.created_at),
    targetDate: article.scheduled_publish_at ? new Date(article.scheduled_publish_at) : undefined,
  }))
  return (
    <div className="flex bg-background">
      <EditorSidebar />
      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 z-40 bg-background border-b border-border px-6 py-4">
          <Breadcrumb className="mb-3">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/editor">Editor</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Article Queue</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-sans font-bold text-foreground">Article Queue</h1>
          <p className="text-sm text-muted-foreground mt-1">All submitted articles pending review</p>
        </div>
        <div className="p-6 max-w-4xl">
          <ArticleQueue articles={formattedArticles} />
        </div>
      </main>
    </div>
  )
}
