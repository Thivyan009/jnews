import { EditorSidebar } from "@/components/editor/sidebar"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getCurrentUserProfile } from "@/lib/db/profile"
import { ManagementTabs } from "@/components/editor/management-tabs"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default async function ManagementPage() {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    redirect("/auth/signin")
  }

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
                <BreadcrumbPage>Management</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-sans font-bold text-foreground">Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Admin controls for categories, ads, and RIP news</p>
        </div>

        <div className="p-6 max-w-6xl">
          <ManagementTabs currentUserRole={profile.role} />
        </div>
      </main>
    </div>
  )
}
