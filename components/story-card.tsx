import Image from "next/image"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

interface StoryCardProps {
  id: string
  headline: string
  summary?: string
  image?: string
  category: string
  timestamp: Date
  region?: string
  author?: string
  variant?: "hero" | "secondary" | "small"
}

export function StoryCard({
  id,
  headline,
  summary,
  image,
  category,
  timestamp,
  region,
  author,
  variant = "secondary",
}: StoryCardProps) {
  const baseClasses = "block h-full transition-all duration-200 hover:opacity-75"

  if (variant === "hero") {
    return (
      <Link href={`/articles/${id}`} className={baseClasses}>
        <article className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          {image && (
            <div className="relative w-full aspect-video overflow-hidden bg-muted">
              <Image
                src={image || "/placeholder.svg?height=400&width=600&query=news article hero image"}
                alt={headline}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="p-4 sm:p-5 md:p-6">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2">{category}</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-foreground mb-2 sm:mb-3 line-clamp-3">{headline}</h2>
            {summary && <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-2 sm:mb-3 line-clamp-2">{summary}</p>}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <time dateTime={timestamp.toISOString()}>{formatDistanceToNow(timestamp, { addSuffix: true })}</time>
              {region && <span>{region}</span>}
            </div>
          </div>
        </article>
      </Link>
    )
  }

  if (variant === "secondary") {
    return (
      <Link href={`/articles/${id}`} className={baseClasses}>
        <article className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-border">
          {image && (
            <div className="relative w-full h-40 overflow-hidden bg-muted">
              <Image
                src={image || "/placeholder.svg?height=160&width=320&query=news article secondary image"}
                alt={headline}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="p-3 sm:p-4 flex-1 flex flex-col">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-1.5">{category}</p>
            <h3 className="text-lg font-sans font-bold text-foreground mb-1.5 line-clamp-3 flex-1">{headline}</h3>
            {summary && <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{summary}</p>}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <time dateTime={timestamp.toISOString()}>{formatDistanceToNow(timestamp, { addSuffix: true })}</time>
            </div>
          </div>
        </article>
      </Link>
    )
  }

  return (
    <Link href={`/articles/${id}`} className={baseClasses}>
      <article className="pb-3 border-b border-border last:border-b-0">
        <div className="flex gap-3">
          {image && (
            <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden bg-muted rounded">
              <Image
                src={image || "/placeholder.svg?height=80&width=80&query=news thumbnail"}
                alt={headline}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-1">{category}</p>
            <h4 className="text-sm font-sans font-bold text-foreground line-clamp-2 mb-1">{headline}</h4>
            <time className="text-xs text-muted-foreground">{formatDistanceToNow(timestamp, { addSuffix: true })}</time>
          </div>
        </div>
      </article>
    </Link>
  )
}
