interface ArticleContentProps {
  content: string
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 md:py-12">
      <div className="prose prose-lg max-w-none">
        {/* Render basic HTML content - in production, use a proper markdown/rich text parser */}
        <div
          className="text-base sm:text-lg md:text-lg leading-relaxed text-foreground [&>p]:mb-4 [&>p:last-child]:mb-0"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  )
}
