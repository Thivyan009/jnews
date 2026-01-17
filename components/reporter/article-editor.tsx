"use client"

import type React from "react"

import { useState } from "react"
import { Save, Eye } from "lucide-react"

interface ArticleEditorProps {
  initialTitle?: string
  initialContent?: string
  onSaveDraft?: (title: string, content: string, subheading: string, category: string, region: string, topics: string[]) => void
  onSubmit?: (title: string, content: string, subheading: string, category: string, region: string, topics: string[]) => void
}

export function ArticleEditor({ initialTitle = "", initialContent = "", onSaveDraft, onSubmit }: ArticleEditorProps) {
  const [title, setTitle] = useState(initialTitle)
  const [subheading, setSubheading] = useState("")
  const [content, setContent] = useState(initialContent)
  const [category, setCategory] = useState("World")
  const [region, setRegion] = useState("")
  const [topics, setTopics] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setLastSaved(new Date())
    setIsSaving(false)
    onSaveDraft?.(
      title,
      content,
      subheading,
      category,
      region,
      topics.split(",").map((t) => t.trim()).filter(t => t.length > 0),
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    onSubmit?.(
      title,
      content,
      subheading,
      category,
      region,
      topics.split(",").map((t) => t.trim()).filter(t => t.length > 0),
    )
    setIsSaving(false)
  }

  const categories = ["World", "Politics", "Business", "Tech", "Health", "Culture", "Sports"]
  const regions = ["Global", "North America", "Europe", "Asia", "Africa", "South America", "Oceania"]

  return (
    <div className="bg-background">
      <div className="sticky top-0 z-40 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-sans font-bold text-foreground">Article Editor</h1>
          {lastSaved && (
            <p className="text-xs text-muted-foreground mt-1">
              Last saved {lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSaveDraft}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-muted text-foreground rounded-md font-medium text-sm hover:bg-muted/80 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Draft"}
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground rounded-md font-medium text-sm hover:bg-muted transition-colors"
            title="Preview"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-6">
        {/* Headline */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Article Headline"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-4xl font-sans font-bold bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground focus:ring-0"
            required
          />
        </div>

        {/* Subheading */}
        <div className="mb-8">
          <textarea
            placeholder="Subheading / Summary"
            value={subheading}
            onChange={(e) => setSubheading(e.target.value)}
            className="w-full text-lg font-sans bg-transparent border-none outline-none text-muted-foreground placeholder:text-muted-foreground/50 focus:ring-0 resize-none"
            rows={2}
          />
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-card border border-border rounded-lg">
          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2 block">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm focus:ring-2 focus:ring-foreground outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2 block">Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm focus:ring-2 focus:ring-foreground outline-none"
            >
              <option value="">Select region...</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2 block">Topics</label>
            <input
              type="text"
              placeholder="Comma-separated..."
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm focus:ring-2 focus:ring-foreground outline-none"
            />
          </div>
        </div>

        {/* Main content editor */}
        <div className="mb-8">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your article here... Use simple markdown formatting if needed."
            className="w-full p-4 bg-card border border-border rounded-lg font-sans text-base leading-relaxed text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground outline-none resize-vertical"
            rows={15}
            required
          />
        </div>

        {/* Form actions */}
        <div className="flex gap-4 justify-end">
          <button
            type="button"
            className="px-6 py-2 text-foreground bg-muted rounded-md font-medium text-sm hover:bg-muted/80 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSaving ? "Submitting..." : "Submit for Review"}
          </button>
        </div>
      </form>
    </div>
  )
}
