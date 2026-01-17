"use client"

import Link from "next/link"

interface TickerItem {
  id: string
  headline: string
  timestamp: Date
  category: string
  hasArticle?: boolean
}

interface LiveTickerProps {
  items: TickerItem[]
}

export function LiveTicker({ items }: LiveTickerProps) {
  if (items.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="bg-foreground text-background px-3 py-2 flex items-center gap-2">
          <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
          <h3 className="font-semibold text-xs uppercase tracking-widest">LIVE</h3>
        </div>
        <div className="p-3">
          <p className="text-xs text-muted-foreground">No live updates at the moment.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      <div className="bg-foreground text-background px-3 py-2 flex items-center gap-2">
        <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
        <h3 className="font-semibold text-xs uppercase tracking-widest">LIVE</h3>
      </div>
      <div className="divide-y divide-border p-3">
        {items.map((item) => (
          <div key={item.id} className="py-2 first:pt-0 last:pb-0">
            <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-1">{item.category}</p>
            {item.hasArticle ? (
              <Link
                href={`/articles/${item.id}`}
                className="text-xs font-sans font-bold text-foreground hover:text-muted-foreground transition-colors line-clamp-2 block"
              >
                {item.headline}
              </Link>
            ) : (
              <span className="text-xs font-sans font-bold text-foreground line-clamp-2 block">
                {item.headline}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
