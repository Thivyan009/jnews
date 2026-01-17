"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Edit, Trash2, Eye } from "lucide-react"

interface Article {
  id: string
  headline: string
  status: "draft" | "submitted" | "published" | "revision-requested"
  lastModified: Date
  views?: number
}

interface ArticleListProps {
  articles: Article[]
  emptyMessage?: string
}

export function ArticleList({ articles, emptyMessage = "No articles found." }: ArticleListProps) {
  const statusColors = {
    draft: "bg-muted text-foreground",
    submitted: "bg-muted text-foreground",
    published: "bg-foreground text-background",
    "revision-requested": "bg-muted text-foreground",
  }

  const statusLabels = {
    draft: "Draft",
    submitted: "Under Review",
    published: "Published",
    "revision-requested": "Revision Needed",
  }

  if (!articles.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {articles.map((article) => (
        <div key={article.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground line-clamp-2 mb-2">{article.headline}</h4>
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span>Modified {formatDistanceToNow(article.lastModified, { addSuffix: true })}</span>
                {article.views && <span>{article.views.toLocaleString()} views</span>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[article.status]}`}>
                {statusLabels[article.status]}
              </span>
              <Link
                href={`/reporter/edit/${article.id}`}
                className="p-2 hover:bg-muted rounded-md transition-colors"
                title="Edit"
              >
                <Edit className="w-5 h-5 text-muted-foreground" />
              </Link>
              <button className="p-2 hover:bg-muted rounded-md transition-colors" title="View">
                <Eye className="w-5 h-5 text-muted-foreground" />
              </button>
              <button
                className="p-2 hover:bg-muted rounded-md transition-colors text-foreground"
                title="Delete"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
