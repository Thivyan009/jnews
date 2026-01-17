"use client"

import { AlertCircle, Edit3 } from "lucide-react"

interface LiveStory {
  id: string
  headline: string
  lastUpdated: Date
  updateCount: number
}

interface LiveStoriesProps {
  stories: LiveStory[]
}

export function LiveStories({ stories }: LiveStoriesProps) {
  return (
    <div className="space-y-3">
      {stories.map((story) => (
        <div key={story.id} className="bg-card border-l-4 border-foreground border-r border-b border-border rounded-lg p-4">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="mt-1">
                <AlertCircle className="w-5 h-5 text-foreground flex-shrink-0" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-foreground line-clamp-2">{story.headline}</h4>
                <p className="text-xs text-muted-foreground mt-1">{story.updateCount} updates in progress</p>
              </div>
            </div>
            <button className="p-2 hover:bg-muted rounded-md transition-colors flex-shrink-0">
              <Edit3 className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground">Last updated {story.lastUpdated.toLocaleTimeString()}</p>
        </div>
      ))}
    </div>
  )
}
