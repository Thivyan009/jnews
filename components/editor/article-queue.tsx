"use client"

import { useState } from "react"
import { CheckCircle2, Clock, AlertCircle, Eye, Check, X, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { acceptArticle, requestRevision, rejectArticle } from "@/app/editor/articles/actions"
import { useRouter } from "next/navigation"

interface QueuedArticle {
  id: string
  headline: string
  author: string
  status: "pending" | "scheduled" | "revision-requested" | "submitted"
  submittedAt: Date
  targetDate?: Date
}

interface ArticleQueueProps {
  articles: QueuedArticle[]
}

export function ArticleQueue({ articles }: ArticleQueueProps) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [revisionNotes, setRevisionNotes] = useState<{ [key: string]: string }>({})
  const [openDialogs, setOpenDialogs] = useState<{ [key: string]: boolean }>({})

  const statusConfig = {
    pending: { icon: Clock, color: "text-foreground", bg: "bg-muted", label: "Pending Review" },
    submitted: { icon: Clock, color: "text-foreground", bg: "bg-muted", label: "Submitted" },
    scheduled: { icon: CheckCircle2, color: "text-foreground", bg: "bg-muted", label: "Scheduled" },
    "revision-requested": { icon: AlertCircle, color: "text-foreground", bg: "bg-muted", label: "Revision Requested" },
  }

  const defaultConfig = { icon: Clock, color: "text-foreground", bg: "bg-muted", label: "Unknown Status" }

  const handleAccept = async (articleId: string, publishImmediately: boolean = false) => {
    setLoading(articleId)
    try {
      const result = await acceptArticle(articleId, publishImmediately)
      if (result.success) {
        router.refresh()
      } else {
        alert(result.message)
      }
    } catch (error) {
      alert("Failed to accept article")
    } finally {
      setLoading(null)
    }
  }

  const handleRequestRevision = async (articleId: string) => {
    setLoading(articleId)
    try {
      const notes = revisionNotes[articleId] || ""
      const result = await requestRevision(articleId, notes)
      if (result.success) {
        setRevisionNotes({ ...revisionNotes, [articleId]: "" })
        setOpenDialogs({ ...openDialogs, [articleId]: false })
        router.refresh()
      } else {
        alert(result.message)
      }
    } catch (error) {
      alert("Failed to request revision")
    } finally {
      setLoading(null)
    }
  }

  const handleReject = async (articleId: string) => {
    if (!confirm("Are you sure you want to reject this article?")) {
      return
    }
    setLoading(articleId)
    try {
      const result = await rejectArticle(articleId)
      if (result.success) {
        router.refresh()
      } else {
        alert(result.message)
      }
    } catch (error) {
      alert("Failed to reject article")
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-3">
      {articles.map((article) => {
        const config = statusConfig[article.status] || defaultConfig
        const StatusIcon = config.icon
        const isPending = article.status === "pending" || article.status === "submitted"
        const isLoading = loading === article.id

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
                {isPending && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleAccept(article.id, false)}
                      disabled={isLoading}
                      className="h-8"
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleAccept(article.id, true)}
                      disabled={isLoading}
                      className="h-8"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Publish
                    </Button>
                    <Dialog open={openDialogs[article.id] || false} onOpenChange={(open) => setOpenDialogs({ ...openDialogs, [article.id]: open })}>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isLoading}
                          className="h-8"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Revise
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Request Revision</DialogTitle>
                          <DialogDescription>
                            Provide feedback to the author about what needs to be changed.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <Textarea
                            placeholder="Enter revision notes..."
                            value={revisionNotes[article.id] || ""}
                            onChange={(e) => setRevisionNotes({ ...revisionNotes, [article.id]: e.target.value })}
                            rows={5}
                          />
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setOpenDialogs({ ...openDialogs, [article.id]: false })}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() => handleRequestRevision(article.id)}
                            disabled={!revisionNotes[article.id]?.trim() || isLoading}
                          >
                            Request Revision
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleReject(article.id)}
                      disabled={isLoading}
                      className="h-8"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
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
