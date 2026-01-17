"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ReporterSidebar } from "@/components/reporter/sidebar"
import { ArticleEditor } from "@/components/reporter/article-editor"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function NewArticlePage() {
  const router = useRouter()
  const [savedDrafts, setSavedDrafts] = useState(0)
  const [articleId, setArticleId] = useState<string | null>(null)
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([])
  const [regions, setRegions] = useState<Array<{ id: string; name: string; slug: string }>>([])

  useEffect(() => {
    // Load categories and regions
    const loadData = async () => {
      const supabase = createClient()
      
      const { data: cats } = await supabase.from('categories').select('id, name, slug').order('name')
      const { data: regs } = await supabase.from('regions').select('id, name, slug').order('name')
      
      if (cats) setCategories(cats)
      if (regs) setRegions(regs)
    }
    loadData()
  }, [])

  const handleSaveDraft = async (title: string, content: string, subheading: string, category: string, region: string, topics: string[]) => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      toast.error("You must be signed in to save drafts")
      router.push("/auth/signin")
      return
    }

    try {
      const categoryId = categories.find(c => c.name === category || c.slug === category.toLowerCase())?.id || null
      const regionId = regions.find(r => r.name === region || r.slug === region.toLowerCase())?.id || null
      
      // Get or create topic IDs
      const topicIds: string[] = []
      for (const topic of topics) {
        const slug = topic.toLowerCase().trim().replace(/\s+/g, '-')
        const { data: existing } = await supabase.from('topics').select('id').eq('slug', slug).single()
        
        if (existing) {
          topicIds.push(existing.id)
        } else {
          const { data: newTopic, error: topicError } = await supabase
            .from('topics')
            .insert({ name: topic.trim(), slug })
            .select('id')
            .single()
          
          if (newTopic && !topicError) {
            topicIds.push(newTopic.id)
          }
        }
      }

      if (articleId) {
        // Update existing article
        const { error: updateError } = await supabase
          .from('articles')
          .update({
            headline: title,
            subheading: subheading || null,
            content: content,
            category_id: categoryId,
            primary_region_id: regionId,
            status: 'draft',
          })
          .eq('id', articleId)

        if (updateError) throw updateError

        // Update topics
        await supabase.from('article_topics').delete().eq('article_id', articleId)
        if (topicIds.length > 0) {
          await supabase.from('article_topics').insert(
            topicIds.map(topicId => ({ article_id: articleId, topic_id: topicId }))
          )
        }

        toast.success("Draft saved")
      } else {
        // Create new article
        const { data: newArticle, error: createError } = await supabase
          .from('articles')
          .insert({
            headline: title,
            subheading: subheading || null,
            content: content,
            author_id: user.id,
            category_id: categoryId,
            primary_region_id: regionId,
            status: 'draft',
          })
          .select()
          .single()

        if (createError) throw createError

        if (newArticle) {
          // Add topics
          if (topicIds.length > 0) {
            await supabase.from('article_topics').insert(
              topicIds.map(topicId => ({ article_id: newArticle.id, topic_id: topicId }))
            )
          }

          setArticleId(newArticle.id)
          setSavedDrafts((prev) => prev + 1)
          toast.success("Draft saved")
        }
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to save draft")
    }
  }

  const handleSubmit = async (title: string, content: string, subheading: string, category: string, region: string, topics: string[]) => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      toast.error("You must be signed in to submit articles")
      router.push("/auth/signin")
      return
    }

    try {
      const categoryId = categories.find(c => c.name === category || c.slug === category.toLowerCase())?.id || null
      const regionId = regions.find(r => r.name === region || r.slug === region.toLowerCase())?.id || null
      
      // Get or create topic IDs
      const topicIds: string[] = []
      for (const topic of topics) {
        const slug = topic.toLowerCase().trim().replace(/\s+/g, '-')
        const { data: existing } = await supabase.from('topics').select('id').eq('slug', slug).single()
        
        if (existing) {
          topicIds.push(existing.id)
        } else {
          const { data: newTopic, error: topicError } = await supabase
            .from('topics')
            .insert({ name: topic.trim(), slug })
            .select('id')
            .single()
          
          if (newTopic && !topicError) {
            topicIds.push(newTopic.id)
          }
        }
      }

      if (articleId) {
        // Update existing article to submitted
        const updateData: any = {
          headline: title,
          subheading: subheading || null,
          content: content,
          category_id: categoryId,
          primary_region_id: regionId,
          status: 'submitted',
          submitted_at: new Date().toISOString(),
        }
        
        const { error: updateError } = await supabase
          .from('articles')
          .update(updateData)
          .eq('id', articleId)

        if (updateError) throw updateError

        // Update topics
        await supabase.from('article_topics').delete().eq('article_id', articleId)
        if (topicIds.length > 0) {
          await supabase.from('article_topics').insert(
            topicIds.map(topicId => ({ article_id: articleId, topic_id: topicId }))
          )
        }
      } else {
        // Create new article as submitted
        const { data: newArticle, error: createError } = await supabase
          .from('articles')
          .insert({
            headline: title,
            subheading: subheading || null,
            content: content,
            author_id: user.id,
            category_id: categoryId,
            primary_region_id: regionId,
            status: 'submitted',
            submitted_at: new Date().toISOString(),
          })
          .select()
          .single()

        if (createError) throw createError

        // Add topics
        if (topicIds.length > 0 && newArticle) {
          await supabase.from('article_topics').insert(
            topicIds.map(topicId => ({ article_id: newArticle.id, topic_id: topicId }))
          )
        }
      }

      toast.success("Article submitted for review!")
      router.push("/reporter/submitted")
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || "Failed to submit article")
    }
  }

  return (
    <div className="flex bg-background">
      <ReporterSidebar />
      <main className="flex-1 overflow-auto">
        <div className="bg-background border-b border-border px-6 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/reporter/drafts">Reporter</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>New Article</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <ArticleEditor onSaveDraft={handleSaveDraft} onSubmit={handleSubmit} />
      </main>
    </div>
  )
}
