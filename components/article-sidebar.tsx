import Link from "next/link"

interface RelatedStory {
  id: string
  headline: string
}

interface ArticleSidebarProps {
  topics: string[]
  regions: string[]
  relatedStories: RelatedStory[]
  isSponsored?: boolean
}

export function ArticleSidebar({ topics, regions, relatedStories, isSponsored }: ArticleSidebarProps) {
  return (
    <aside className="max-w-3xl mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {/* Topics */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 sm:mb-4 uppercase text-sm tracking-widest">Topics</h3>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Link
                key={topic}
                href={`/topics/${topic.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3 py-2 bg-muted text-foreground text-sm rounded hover:bg-muted/80 transition-colors"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>

        {/* Regions */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 sm:mb-4 uppercase text-sm tracking-widest">Regions</h3>
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <Link
                key={region}
                href={`/regions/${region.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3 py-2 bg-muted text-foreground text-sm rounded hover:bg-muted/80 transition-colors"
              >
                {region}
              </Link>
            ))}
          </div>
        </div>

        {/* Sponsored badge */}
        {isSponsored && (
          <div className="bg-muted border border-border rounded p-4 sm:col-span-2 md:col-span-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Sponsored</p>
            <p className="text-sm text-muted-foreground">This article contains sponsored content from our partners.</p>
          </div>
        )}
      </div>
    </aside>
  )
}
