"use client"

import { useState } from "react"
import { Menu, X, Search } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const categories = ["Home", "World", "Politics", "Business", "Tech", "Health", "Culture", "Sports", "Video", "Live"]

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      {/* Main header */}
      <div className="flex items-center justify-between px-4 md:px-6 py-3 sm:py-4">
        {/* Menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex-1 md:flex-none text-center md:text-left">
          <h1 className="text-xl sm:text-2xl font-sans font-bold text-primary">Jnews</h1>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">Journalism</p>
        </Link>

        {/* Desktop nav (hidden on mobile) */}
        <div className="hidden md:flex flex-1 justify-center"></div>

        {/* Search button */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button aria-label="Search" className="p-2 hover:bg-muted rounded-md transition-colors">
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Category navigation */}
      <nav className="border-t border-border">
        {/* Desktop horizontal nav */}
        <div className="hidden md:flex overflow-x-auto justify-center">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.toLowerCase() === "home" ? "/" : `/category/${category.toLowerCase()}`}
              className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-r border-border last:border-r-0 transition-colors whitespace-nowrap"
            >
              {category}
            </Link>
          ))}
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={category.toLowerCase() === "home" ? "/" : `/category/${category.toLowerCase()}`}
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-b border-border transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
