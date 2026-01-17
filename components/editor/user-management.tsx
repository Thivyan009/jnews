"use client"

import { useState, useEffect, useRef, type FormEvent } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { getUsers, updateUser, createUser, updateUserPassword } from "@/app/editor/management/actions"
import { toast } from "sonner"
import { Pencil, Search, Users as UsersIcon, Plus } from "lucide-react"
import type { Profile } from "@/lib/types"

interface UserManagementProps {
  currentUserRole?: 'reporter' | 'editor' | 'admin'
}

export function UserManagement({ currentUserRole = 'reporter' }: UserManagementProps) {
  const [users, setUsers] = useState<Profile[]>([])
  const [filteredUsers, setFilteredUsers] = useState<Profile[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [editingUser, setEditingUser] = useState<Profile | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [isResettingPassword, setIsResettingPassword] = useState(false)
  const [showPasswordReset, setShowPasswordReset] = useState(false)
  const addUserFormRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredUsers(users)
    } else {
      const query = searchQuery.toLowerCase()
      setFilteredUsers(
        users.filter(
          (user) =>
            user.full_name?.toLowerCase().includes(query) ||
            user.email?.toLowerCase().includes(query) ||
            user.role.toLowerCase().includes(query)
        )
      )
    }
  }, [searchQuery, users])

  const loadUsers = async () => {
    setIsLoading(true)
    try {
      const result = await getUsers()
      if (result.success && result.data) {
        setUsers(result.data)
        setFilteredUsers(result.data)
      } else {
        toast.error(result.message || "Failed to load users")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to load users")
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (user: Profile) => {
    setEditingUser(user)
    setIsDialogOpen(true)
    setShowPasswordReset(false)
  }

  const handleResetPassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingUser) return

    setIsResettingPassword(true)
    const formData = new FormData(e.currentTarget)

    try {
      const result = await updateUserPassword(formData)
      if (result.success) {
        toast.success(result.message)
        setShowPasswordReset(false)
        e.currentTarget.reset()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to reset password")
    } finally {
      setIsResettingPassword(false)
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingUser) return

    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)

    try {
      const result = await updateUser(formData)
      if (result.success) {
        toast.success(result.message)
        setIsDialogOpen(false)
        setEditingUser(null)
        await loadUsers()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update user")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCreateUser = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsCreating(true)
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const result = await createUser(formData)
      if (result.success) {
        toast.success(result.message)
        // Reset form before closing dialog
        if (form) {
          form.reset()
        }
        setIsAddDialogOpen(false)
        await loadUsers()
      } else {
        toast.error(result.message)
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create user")
    } finally {
      setIsCreating(false)
    }
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive"
      case "editor":
        return "default"
      case "reporter":
        return "secondary"
      default:
        return "outline"
    }
  }

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground">Loading users...</div>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <UsersIcon className="w-5 h-5" />
              User Management
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage users, roles, and permissions
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Credentials</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.full_name || "No name"}
                    </TableCell>
                    <TableCell>{user.email || "No email"}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(user.role)}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {user.credentials || "-"}
                    </TableCell>
                    <TableCell>
                      {new Date(user.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(user)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 text-sm text-muted-foreground">
          Showing {filteredUsers.length} of {users.length} users
        </div>
      </Card>

      {/* Add User Dialog */}
      <Dialog 
        open={isAddDialogOpen} 
        onOpenChange={(open) => {
          setIsAddDialogOpen(open)
          // Reset form when dialog closes
          if (!open && addUserFormRef.current) {
            addUserFormRef.current.reset()
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user account. The user will be able to log in immediately with the email and password you provide.
            </DialogDescription>
          </DialogHeader>
          <form ref={addUserFormRef} onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-email">Email *</Label>
                <Input
                  id="new-email"
                  name="email"
                  type="email"
                  required
                  placeholder="email@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">Password *</Label>
                <Input
                  id="new-password"
                  name="password"
                  type="password"
                  required
                  placeholder="Minimum 6 characters"
                  minLength={6}
                />
                <p className="text-xs text-muted-foreground">
                  User will use this password to log in
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-full-name">Full Name</Label>
                <Input
                  id="new-full-name"
                  name="full_name"
                  placeholder="Full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-role">Role *</Label>
                <select
                  id="new-role"
                  name="role"
                  required
                  defaultValue="reporter"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="reporter">Reporter</option>
                  <option value="editor">Editor</option>
                  {currentUserRole === 'admin' && (
                    <option value="admin">Admin</option>
                  )}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-bio">Bio</Label>
              <Textarea
                id="new-bio"
                name="bio"
                placeholder="User biography"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-credentials">Credentials</Label>
              <Input
                id="new-credentials"
                name="credentials"
                placeholder="e.g., Senior Economics Correspondent, 12 years experience"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-avatar-url">Avatar URL</Label>
              <Input
                id="new-avatar-url"
                name="avatar_url"
                type="url"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false)
                }}
                disabled={isCreating}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create User"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          {editingUser && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="user_id" value={editingUser.id} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-full-name">Full Name</Label>
                  <Input
                    id="edit-full-name"
                    name="full_name"
                    defaultValue={editingUser.full_name || ""}
                    placeholder="Full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    name="email"
                    type="email"
                    defaultValue={editingUser.email || ""}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              {currentUserRole === 'admin' && (
                <div className="space-y-2">
                  <Label htmlFor="edit-role">Role</Label>
                  <select
                    id="edit-role"
                    name="role"
                    defaultValue={editingUser.role || "reporter"}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="reporter">Reporter</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="edit-bio">Bio</Label>
                <Textarea
                  id="edit-bio"
                  name="bio"
                  defaultValue={editingUser.bio || ""}
                  placeholder="User biography"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-credentials">Credentials</Label>
                <Input
                  id="edit-credentials"
                  name="credentials"
                  defaultValue={editingUser.credentials || ""}
                  placeholder="e.g., Senior Economics Correspondent, 12 years experience"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-avatar-url">Avatar URL</Label>
                <Input
                  id="edit-avatar-url"
                  name="avatar_url"
                  type="url"
                  defaultValue={editingUser.avatar_url || ""}
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false)
                    setEditingUser(null)
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {/* Password Reset Section (Admin Only) - Outside main form to avoid nesting */}
          {editingUser && currentUserRole === 'admin' && (
            <div className="border-t pt-4 mt-4">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-base font-semibold">Password Management</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPasswordReset(!showPasswordReset)}
                >
                  {showPasswordReset ? "Cancel" : "Reset Password"}
                </Button>
              </div>
              
              {showPasswordReset && (
                <form onSubmit={handleResetPassword} className="space-y-3">
                  <input type="hidden" name="user_id" value={editingUser.id} />
                  <div className="space-y-2">
                    <Label htmlFor="new-password-reset">New Password *</Label>
                    <Input
                      id="new-password-reset"
                      name="new_password"
                      type="password"
                      required
                      minLength={6}
                      placeholder="Minimum 6 characters"
                      className="w-full"
                    />
                    <p className="text-xs text-muted-foreground">
                      The user will be able to log in with this new password immediately.
                    </p>
                  </div>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isResettingPassword}
                    className="w-full"
                  >
                    {isResettingPassword ? "Updating..." : "Update Password"}
                  </Button>
                </form>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
