"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { addCategory, addCustomAd, addRipNews } from "@/app/editor/management/actions"
import { UserManagement } from "@/components/editor/user-management"
import { toast } from "sonner"
import { Tag, Megaphone, Heart, Users } from "lucide-react"

interface ManagementTabsProps {
  currentUserRole?: 'reporter' | 'editor' | 'admin'
}

export function ManagementTabs({ currentUserRole = 'reporter' }: ManagementTabsProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddCategory = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await addCategory(formData)
      if (result.success) {
        toast.success(result.message)
        e.currentTarget.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to add category')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAddAd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await addCustomAd(formData)
      if (result.success) {
        toast.success(result.message)
        e.currentTarget.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to add custom ad')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAddRipNews = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await addRipNews(formData)
      if (result.success) {
        toast.success(result.message)
        e.currentTarget.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to add RIP News')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Tabs defaultValue="users" className="w-full">
      <TabsList className="mb-6">
        <TabsTrigger value="users" className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          Users
        </TabsTrigger>
        <TabsTrigger value="categories" className="flex items-center gap-2">
          <Tag className="w-4 h-4" />
          Categories
        </TabsTrigger>
        <TabsTrigger value="ads" className="flex items-center gap-2">
          <Megaphone className="w-4 h-4" />
          Custom Ads
        </TabsTrigger>
        <TabsTrigger value="rip-news" className="flex items-center gap-2">
          <Heart className="w-4 h-4" />
          RIP News
        </TabsTrigger>
      </TabsList>

      <TabsContent value="users">
        <UserManagement currentUserRole={currentUserRole} />
      </TabsContent>

      <TabsContent value="categories">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Add New Category</h2>
          <form onSubmit={handleAddCategory} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name *</Label>
              <Input
                id="category-name"
                name="name"
                placeholder="e.g., Technology, Sports"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category-description">Description</Label>
              <Textarea
                id="category-description"
                name="description"
                placeholder="Brief description of the category"
                rows={3}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category-color">Color (Hex code)</Label>
              <Input
                id="category-color"
                name="color"
                type="text"
                placeholder="#3b82f6"
                pattern="^#[0-9A-Fa-f]{6}$"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">
                Optional: Hex color code for UI theming (e.g., #3b82f6)
              </p>
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Category"}
            </Button>
          </form>
        </Card>
      </TabsContent>

      <TabsContent value="ads">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Add New Custom Ad</h2>
          <form onSubmit={handleAddAd} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ad-title">Ad Title *</Label>
                <Input
                  id="ad-title"
                  name="title"
                  placeholder="Ad title or headline"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ad-type">Ad Type *</Label>
                <select
                  id="ad-type"
                  name="ad_type"
                  required
                  disabled={isSubmitting}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select ad type</option>
                  <option value="banner">Banner</option>
                  <option value="sidebar">Sidebar</option>
                  <option value="inline">Inline</option>
                  <option value="popup">Popup</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ad-description">Description</Label>
              <Textarea
                id="ad-description"
                name="description"
                placeholder="Ad description or copy"
                rows={3}
                disabled={isSubmitting}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ad-image-url">Image URL</Label>
                <Input
                  id="ad-image-url"
                  name="image_url"
                  type="url"
                  placeholder="https://example.com/ad-image.jpg"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ad-link-url">Link URL</Label>
                <Input
                  id="ad-link-url"
                  name="link_url"
                  type="url"
                  placeholder="https://example.com"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ad-position">Position</Label>
              <Input
                id="ad-position"
                name="position"
                placeholder="e.g., header, sidebar-top, article-bottom"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">
                Optional: Specify where this ad should appear
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ad-start-date">Start Date</Label>
                <Input
                  id="ad-start-date"
                  name="start_date"
                  type="datetime-local"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ad-end-date">End Date</Label>
                <Input
                  id="ad-end-date"
                  name="end_date"
                  type="datetime-local"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="ad-active"
                name="is_active"
                value="true"
                defaultChecked
                className="rounded border-border"
                disabled={isSubmitting}
              />
              <Label htmlFor="ad-active" className="cursor-pointer">
                Active (ad will be displayed)
              </Label>
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Custom Ad"}
            </Button>
          </form>
        </Card>
      </TabsContent>

      <TabsContent value="rip-news">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Add RIP News (Obituary)</h2>
          <form onSubmit={handleAddRipNews} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rip-name">Deceased Name *</Label>
                <Input
                  id="rip-name"
                  name="deceased_name"
                  placeholder="Full name of the deceased"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rip-age">Age</Label>
                <Input
                  id="rip-age"
                  name="age"
                  type="number"
                  min="0"
                  placeholder="Age at time of death"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rip-birth-date">Date of Birth</Label>
                <Input
                  id="rip-birth-date"
                  name="date_of_birth"
                  type="date"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rip-death-date">Date of Death *</Label>
                <Input
                  id="rip-death-date"
                  name="date_of_death"
                  type="date"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rip-obituary">Obituary Text *</Label>
              <Textarea
                id="rip-obituary"
                name="obituary_text"
                placeholder="Full obituary text..."
                rows={8}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rip-photo-url">Photo URL</Label>
              <Input
                id="rip-photo-url"
                name="photo_url"
                type="url"
                placeholder="https://example.com/photo.jpg"
                disabled={isSubmitting}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rip-funeral-date">Funeral Service Date & Time</Label>
                <Input
                  id="rip-funeral-date"
                  name="funeral_service_date"
                  type="datetime-local"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rip-funeral-location">Funeral Service Location</Label>
                <Input
                  id="rip-funeral-location"
                  name="funeral_service_location"
                  placeholder="Address or venue name"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rip-family">Family Members</Label>
              <Textarea
                id="rip-family"
                name="family_members"
                placeholder="List of surviving family members"
                rows={3}
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rip-donations">Memorial Donations</Label>
              <Textarea
                id="rip-donations"
                name="memorial_donations"
                placeholder="Information about memorial donations or charities"
                rows={3}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="rip-published"
                  name="is_published"
                  value="true"
                  className="rounded border-border"
                  disabled={isSubmitting}
                />
                <Label htmlFor="rip-published" className="cursor-pointer">
                  Publish immediately
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="rip-featured"
                  name="is_featured"
                  value="true"
                  className="rounded border-border"
                  disabled={isSubmitting}
                />
                <Label htmlFor="rip-featured" className="cursor-pointer">
                  Feature on homepage
                </Label>
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add RIP News"}
            </Button>
          </form>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
