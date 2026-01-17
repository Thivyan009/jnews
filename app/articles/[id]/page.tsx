import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { ArticleHeader } from "@/components/article-header"
import { ArticleContent } from "@/components/article-content"
import { ArticleSidebar } from "@/components/article-sidebar"
import { RelatedStories } from "@/components/related-stories"
import { getArticleById, getPublishedArticles, incrementArticleViews } from "@/lib/db/articles"
import { StoryCard } from "@/components/story-card"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface ArticlePageProps {
  params: Promise<{ id: string }>
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params
  const article = await getArticleById(id)

  if (!article || article.status !== 'published') {
    notFound()
  }

  // Increment view count (fire and forget)
  incrementArticleViews(id).catch(console.error)

  // Get related articles (same category, different article)
  const relatedArticles = await getPublishedArticles(4)
  const filteredRelated = relatedArticles
    .filter(a => a.id !== id && (a.category_id === article.category_id || a.primary_region_id === article.primary_region_id))
    .slice(0, 3)
  return (
    <>
      <Header />
      <main className="bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              {article.category && (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href={`/category/${article.category.slug}`}>
                        {article.category.name}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                </>
              )}
              <BreadcrumbItem>
                <BreadcrumbPage>{article.headline}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <ArticleHeader
          headline={article.headline}
          subheading={article.subheading || undefined}
          author={article.author?.full_name || "Anonymous"}
          authorCredentials={article.author?.credentials || undefined}
          publishedDate={article.published_at ? new Date(article.published_at) : new Date(article.created_at)}
          updatedDate={article.updated_at ? new Date(article.updated_at) : undefined}
          region={article.primary_region?.name || undefined}
          category={article.category?.name || ""}
          heroImage={article.hero_image_url || "/placeholder.jpg"}
          imageCaption={article.image_caption || undefined}
        />

        <ArticleContent content={article.content} />

        <ArticleSidebar
          topics={article.topics?.map(t => t.name) || []}
          regions={article.regions?.map(r => r.name) || []}
          relatedStories={article.topics?.slice(0, 3).map((t) => ({
            id: t.slug,
            headline: `More on ${t.name}`,
          })) || []}
          isSponsored={article.is_sponsored}
        />

        {filteredRelated.length > 0 && (
          <RelatedStories 
            stories={filteredRelated.map(a => ({
              id: a.id,
              headline: a.headline,
              summary: a.summary || a.subheading || "",
              image: a.hero_image_url || "/placeholder.jpg",
              category: a.category?.name || "",
              timestamp: a.published_at ? new Date(a.published_at) : new Date(a.created_at),
              region: a.primary_region?.name || undefined,
            }))} 
          />
        )}
      </main>
    </>
  )
}
