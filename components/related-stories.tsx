import { StoryCard } from "./story-card"

interface RelatedArticle {
  id: string
  headline: string
  summary: string
  image: string
  category: string
  timestamp: Date
  region: string
}

interface RelatedStoriesProps {
  stories: RelatedArticle[]
}

export function RelatedStories({ stories }: RelatedStoriesProps) {
  return (
    <section className="bg-card border-t border-border py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-xl sm:text-2xl font-sans font-bold mb-6 sm:mb-8">Related Stories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {stories.map((story) => (
            <StoryCard key={story.id} {...story} variant="secondary" />
          ))}
        </div>
      </div>
    </section>
  )
}
