"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [userType, setUserType] = useState<"editor" | "reporter">("reporter")

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()

    try {
      // Sign in
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      // Get user profile to determine redirect
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()

        if (profile?.role === 'editor' || profile?.role === 'admin') {
          router.push("/editor")
        } else {
          router.push("/reporter/drafts")
        }
        router.refresh()
      }
    } catch (error: any) {
      toast.error(error.message || "Authentication failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
          {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-sans font-bold text-foreground mb-2">Jnews</h1>
          <p className="text-muted-foreground">Sign in for Editors & Reporters</p>
          <p className="text-xs text-muted-foreground mt-2">Readers can access all content without signing in</p>
        </div>

        <form onSubmit={handleSignIn} className="bg-card border border-border rounded-lg p-8">
          {/* User Type Selection */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-foreground uppercase tracking-widest mb-3 block">
              Sign in as
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { type: "editor", label: "Editor" },
                { type: "reporter", label: "Reporter" },
              ].map(({ type, label }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setUserType(type as typeof userType)}
                  className={`py-2 px-3 rounded text-sm font-medium transition-colors ${
                    userType === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label htmlFor="password" className="text-sm font-medium text-foreground mb-2 block">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground outline-none"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-semibold text-sm hover:opacity-90 transition-opacity mb-4 disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Sign In"}
          </button>
        </form>

        {/* Back to home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-foreground hover:text-muted-foreground transition-colors">
            Back to news
          </Link>
        </div>
      </div>
    </div>
  )
}
