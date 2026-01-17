import Image from "next/image"
import { formatDistanceToNow } from "date-fns"

interface ArticleHeaderProps {
  headline: string
  subheading: string
  author: string
  authorCredentials: string
  publishedDate: Date
  updatedDate?: Date
  region: string
  category: string
  heroImage: string
  imageCaption?: string
}

export function ArticleHeader({
  headline,
  subheading,
  author,
  authorCredentials,
  publishedDate,
  updatedDate,
  region,
  category,
  heroImage,
  imageCaption,
}: ArticleHeaderProps) {
  return (
    <article className="bg-background">
      {/* Article metadata and headline */}
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 md:py-12">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-foreground bg-muted px-3 py-1 rounded">
            {category}
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{region}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold leading-tight mb-3 sm:mb-4">{headline}</h1>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-sans leading-relaxed mb-4 sm:mb-6">{subheading}</p>

        {/* Author info */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 pb-6 border-b border-border">
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            <p className="text-sm text-muted-foreground">{authorCredentials}</p>
          </div>
          <div className="text-left sm:text-right text-sm text-muted-foreground">
            <time dateTime={publishedDate.toISOString()}>
              Published {publishedDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
            {updatedDate && (
              <p>
                Updated{" "}
                <time dateTime={updatedDate.toISOString()}>
                  {formatDistanceToNow(updatedDate, { addSuffix: true })}
                </time>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative w-full bg-muted">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="relative w-full aspect-video md:aspect-[16/9]">
            <Image
              src={heroImage || "/placeholder.svg?height=600&width=900&query=article hero image"}
              alt={headline}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Image caption */}
      {imageCaption && (
        <div className="bg-muted">
          <div className="max-w-3xl mx-auto px-4 md:px-6 py-3">
            <p className="text-sm text-muted-foreground italic">{imageCaption}</p>
          </div>
        </div>
      )}
    </article>
  )
}
