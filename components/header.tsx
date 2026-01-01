import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/images/image-2-removebg-preview.png" alt="Damco Space Shop" className="h-8" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">
              Products
            </Link>
            <Link href="/contact" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Auth & Cart */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="text-white hover:text-blue-400">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/products">Shop</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
