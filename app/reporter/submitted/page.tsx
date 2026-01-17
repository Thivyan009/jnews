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

export default async function SubmittedPage() {
  const profile = await getCurrentUserProfile()
  if (!profile) {
    redirect("/auth/signin")
  }

  const submitted = await getArticlesByAuthor(profile.id, "submitted")
  
  const formattedSubmitted = submitted.map((article) => ({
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
                <BreadcrumbPage>Submitted for Review</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-sans font-bold text-foreground">Submitted for Review</h1>
          <p className="text-sm text-muted-foreground mt-1">Articles awaiting editor approval</p>
        </div>
        <div className="p-6 max-w-4xl">
          <ArticleList articles={formattedSubmitted} emptyMessage="No submitted articles. Submit your work for review!" />
        </div>
      </main>
    </div>
  )
}
