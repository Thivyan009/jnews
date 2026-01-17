"use client"

import { CheckCircle2, Clock, AlertCircle, Eye } from "lucide-react"

interface QueuedArticle {
  id: string
  headline: string
  author: string
  status: "pending" | "scheduled" | "revision-requested"
  submittedAt: Date
  targetDate?: Date
}

interface ArticleQueueProps {
  articles: QueuedArticle[]
}

export function ArticleQueue({ articles }: ArticleQueueProps) {
  const statusConfig = {
    pending: { icon: Clock, color: "text-foreground", bg: "bg-muted", label: "Pending Review" },
    scheduled: { icon: CheckCircle2, color: "text-foreground", bg: "bg-muted", label: "Scheduled" },
    "revision-requested": { icon: AlertCircle, color: "text-foreground", bg: "bg-muted", label: "Revision Requested" },
  }

  return (
    <div className="space-y-3">
      {articles.map((article) => {
        const config = statusConfig[article.status]
        const StatusIcon = config.icon

        return (
          <div
            key={article.id}
            className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground line-clamp-2 mb-2">{article.headline}</h4>
                <p className="text-sm text-muted-foreground mb-3">by {article.author}</p>
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span>Submitted {article.submittedAt.toLocaleDateString()}</span>
                  {article.targetDate && <span>Target: {article.targetDate.toLocaleDateString()}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.color}`}
                >
                  <StatusIcon className="w-4 h-4" />
                  {config.label}
                </div>
                <button className="p-2 hover:bg-muted rounded-md transition-colors" title="Preview">
                  <Eye className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
