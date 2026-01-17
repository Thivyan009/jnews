"use client"

import { useState } from "react"
import Link from "next/link"
import { EditorSidebar } from "@/components/editor/sidebar"
import { GripVertical, Trash2 } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface StorySlot {
  id: string
  headline: string
  section: "hero" | "secondary" | "featured"
}

export default function HomepageLayoutPage() {
  const [stories] = useState<StorySlot[]>([
    {
      id: "1",
      headline: "Global Markets React to Historic Economic Policy Shift",
      section: "hero",
    },
    {
      id: "2",
      headline: "International Trade Agreement Reached",
      section: "secondary",
    },
    {
      id: "3",
      headline: "Climate Summit Produces Breakthrough",
      section: "secondary",
    },
  ])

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
                <BreadcrumbPage>Homepage</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-sans font-bold text-foreground">Homepage Layout Editor</h1>
          <p className="text-sm text-muted-foreground mt-1">Drag to reorder stories, click to remove</p>
        </div>

        <div className="p-6 max-w-4xl">
          {/* Hero Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4 uppercase tracking-widest text-sm">Hero Story</h2>
            <div className="bg-card border-2 border-border rounded-lg p-4">
              {stories
                .filter((s) => s.section === "hero")
                .map((story) => (
                  <div
                    key={story.id}
                    className="flex items-center gap-4 p-4 bg-background border border-border rounded mb-3"
                  >
                    <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{story.headline}</p>
                    </div>
                    <button className="p-2 hover:bg-muted rounded transition-colors">
                      <Trash2 className="w-5 h-5 text-foreground" />
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Secondary Stories */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 uppercase tracking-widest text-sm">
              Secondary Stories
            </h2>
            <div className="bg-card border-2 border-border rounded-lg p-4 space-y-3">
              {stories
                .filter((s) => s.section === "secondary")
                .map((story) => (
                  <div
                    key={story.id}
                    className="flex items-center gap-4 p-4 bg-background border border-border rounded"
                  >
                    <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{story.headline}</p>
                    </div>
                    <button className="p-2 hover:bg-muted rounded transition-colors">
                      <Trash2 className="w-5 h-5 text-foreground" />
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Save changes */}
          <div className="mt-6 flex gap-3 justify-end">
            <button className="px-4 py-2 text-foreground bg-muted rounded-md font-medium hover:bg-muted/80 transition-colors">
              Discard
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity">
              Save Layout
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
