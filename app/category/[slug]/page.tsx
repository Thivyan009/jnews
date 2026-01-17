import { notFound, redirect } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { StoryCard } from "@/components/story-card"
import { getArticlesByCategorySlug } from "@/lib/db/articles"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params

  // Handle special case: "home" should redirect to homepage
  if (slug === "home") {
    redirect("/")
  }

  // Handle special case: "live" - this might need special handling
  // For now, we'll treat it like any other category

  let articles: any[] = []
  let category: any = null

  try {
    const result = await getArticlesByCategorySlug(slug, 20)
    articles = result.articles
    category = result.category
  } catch (error) {
    console.error('Error fetching category articles:', error)
  }

  // If category doesn't exist, show 404
  if (!category) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="bg-background">
        {/* Category header */}
        <div className="border-b border-border bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 sm:py-8">
            <Breadcrumb className="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{category.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold mb-2">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-muted-foreground text-sm sm:text-base">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {/* Articles grid */}
        {articles.length > 0 ? (
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 sm:py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {articles.map((article) => (
                <StoryCard
                  key={article.id}
                  id={article.id}
                  headline={article.headline}
                  summary={article.summary || article.subheading || ""}
                  image={article.hero_image_url || "/placeholder.jpg"}
                  category={article.category?.name || ""}
                  timestamp={article.published_at ? new Date(article.published_at) : new Date(article.created_at)}
                  region={article.primary_region?.name || ""}
                  author={article.author?.full_name || undefined}
                  variant="secondary"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 sm:py-16">
            <div className="text-center">
              <p className="text-muted-foreground text-lg">
                No articles found in this category yet.
              </p>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
