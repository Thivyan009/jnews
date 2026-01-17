"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, FileText, Settings, Users, LogOut } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export function EditorSidebar() {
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
        <p className="text-xs text-sidebar-foreground/60 mt-1">Editor Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link
          href="/editor"
          className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
            isActive("/editor")
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent/10"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </Link>

        <Link
          href="/editor/articles"
          className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
            isActive("/editor/articles")
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent/10"
          }`}
        >
          <FileText className="w-5 h-5" />
          Article Queue
        </Link>

        <Link
          href="/editor/homepage"
          className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
            isActive("/editor/homepage")
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent/10"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          Homepage Layout
        </Link>

        <Link
          href="/editor/management"
          className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
            isActive("/editor/management")
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent/10"
          }`}
        >
          <Users className="w-5 h-5" />
          Management
        </Link>

        <Link
          href="/editor/settings"
          className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
            isActive("/editor/settings")
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent/10"
          }`}
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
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
