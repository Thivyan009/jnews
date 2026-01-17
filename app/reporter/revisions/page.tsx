import { redirect } from "next/navigation"
import Link from "next/link"
import { ReporterSidebar } from "@/components/reporter/sidebar"
import { ArticleList } from "@/components/reporter/article-list"
import { getCurrentUserProfile } from "@/lib/db/profile"
import { getArticlesByAuthor } from "@/lib/db/articles"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default async function RevisionsPage() {
  const profile = await getCurrentUserProfile()
  if (!profile) {
    redirect("/auth/signin")
  }

  const revisions = await getArticlesByAuthor(profile.id, "revision-requested")
  
  const formattedRevisions = revisions.map((article) => ({
    id: article.id,
    headline: article.headline,
    status: article.status as const,
    lastModified: new Date(article.updated_at),
    views: article.view_count,
  }))
  return (
    <div className="flex bg-background">
      <ReporterSidebar />
      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 z-40 bg-background border-b border-border px-6 py-4">
          <Breadcrumb className="mb-3">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/reporter/drafts">Reporter</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Revision Requests</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-sans font-bold text-foreground">Revision Requests</h1>
          <p className="text-sm text-muted-foreground mt-1">Articles requiring edits before publication</p>
        </div>
        <div className="p-6 max-w-4xl space-y-4">
          <ArticleList articles={formattedRevisions} emptyMessage="No revision requests." />
        </div>
      </main>
    </div>
  )
}
