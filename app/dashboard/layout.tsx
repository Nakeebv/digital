"use client"

import type React from "react"
import { Package, ShoppingBag, BarChart3 } from "lucide-react"

import { useAuth } from "@/app/auth/context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, Home, Download, Settings } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="md:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-2">Account</h3>
                  <p className="font-semibold text-lg truncate">{user.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                </div>

                <nav className="space-y-2 mb-6 pb-6 border-b border-border">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium"
                  >
                    <Home className="w-4 h-4" />
                    Overview
                  </Link>
                  <Link
                    href="/dashboard/products"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                  >
                    <Package className="w-4 h-4" />
                    My Products
                  </Link>
                  <Link
                    href="/dashboard/orders"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Orders
                  </Link>
                  <Link
                    href="/dashboard/sales"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                    Sales
                  </Link>
                  <Link
                    href="/dashboard/purchases"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Purchases
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                </nav>

                <Button onClick={handleLogout} variant="outline" size="sm" className="w-full bg-transparent">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </aside>

            {/* Main Content */}
            <main className="md:col-span-3">{children}</main>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
