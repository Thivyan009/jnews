"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Plus, FileText, Clock, CheckCircle2, Settings, LogOut, AlertCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export function ReporterSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (path: string) => pathname === path

  const handleSignOut = async () => {
    const supabase = createClient()
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      toast.error(error.message || "Failed to sign out")
    } else {
      toast.success("Signed out successfully")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-sans font-bold text-sidebar-foreground">Jnews</h2>
        <p className="text-xs text-sidebar-foreground/60 mt-1">Reporter Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link
          href="/reporter/new"
          className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium bg-sidebar-accent text-sidebar-accent-foreground hover:opacity-90 transition-opacity mb-4"
        >
          <Plus className="w-5 h-5" />
          New Article
        </Link>

        <div className="space-y-1">
          <p className="px-4 text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-widest mt-6 mb-2">
            My Articles
          </p>

          <Link
            href="/reporter/drafts"
            className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              isActive("/reporter/drafts")
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/10"
            }`}
          >
            <FileText className="w-5 h-5" />
            Drafts
          </Link>

          <Link
            href="/reporter/submitted"
            className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              isActive("/reporter/submitted")
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/10"
            }`}
          >
            <Clock className="w-5 h-5" />
            Submitted
          </Link>

          <Link
            href="/reporter/published"
            className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              isActive("/reporter/published")
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/10"
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            Published
          </Link>

          <Link
            href="/reporter/revisions"
            className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              isActive("/reporter/revisions")
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/10"
            }`}
          >
            <AlertCircle className="w-5 h-5" />
            Revisions
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Link
          href="/reporter/settings"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/10 transition-colors"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>

        <button 
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
