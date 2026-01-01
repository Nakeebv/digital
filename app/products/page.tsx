"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Product {
  id: string | number
  title: string
  price: number
  category: string
  image: string
  slug?: string
  status?: string
  downloads?: number
  rating?: number
  description?: string
  createdAt?: string
}

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const categories = [
    { id: "all", name: "All Products" },
    { id: "templates", name: "Templates" },
    { id: "guides", name: "Guides" },
    { id: "tools", name: "Tools" },
    { id: "courses", name: "Courses" },
  ]

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("damco_products") || "[]")

    // Filter for active products only
    const activeProducts = savedProducts.filter((p: Product) => p.status === "active" || !p.status)

    if (activeProducts.length > 0) {
      setProducts(activeProducts)
    } else {
      // Default products if none exist
      setProducts([
        {
          id: 1,
          title: "UI Design System Pro",
          category: "templates",
          price: 950,
          image: "/ui-design-system.jpg",
          slug: "ui-design-system-pro",
          status: "active",
          downloads: 1240,
          rating: 4.8,
        },
        {
          id: 2,
          title: "Content Strategy Guide",
          category: "guides",
          price: 900,
          image: "/content-strategy-guide.jpg",
          slug: "content-strategy-guide",
          status: "active",
          downloads: 856,
          rating: 4.9,
        },
        {
          id: 3,
          title: "Next.js Starter Template",
          category: "templates",
          price: 450,
          image: "/nextjs-starter.jpg",
          slug: "nextjs-starter-template",
          status: "active",
          downloads: 2103,
          rating: 4.7,
        },
        {
          id: 4,
          title: "Brand Identity Kit",
          category: "templates",
          price: 300,
          image: "/brand-identity-kit.jpg",
          slug: "brand-identity-kit",
          status: "active",
          downloads: 567,
          rating: 4.6,
        },
        {
          id: 5,
          title: "SEO Mastery Course",
          category: "courses",
          price: 10,
          image: "/seo-mastery-course.jpg",
          slug: "seo-mastery-course",
          status: "active",
          downloads: 3421,
          rating: 5.0,
        },
        {
          id: 6,
          title: "Email Marketing Templates",
          category: "templates",
          price: 120,
          image: "/email-marketing.jpg",
          slug: "email-marketing-templates",
          status: "active",
          downloads: 1890,
          rating: 4.5,
        },
        {
          id: 7,
          title: "Video Editing Guide",
          category: "guides",
          price: 300,
          image: "/video-editing-guide.jpg",
          slug: "video-editing-guide",
          status: "active",
          downloads: 724,
          rating: 4.4,
        },
        {
          id: 8,
          title: "Analytics Dashboard Tool",
          category: "tools",
          price: 450,
          image: "/analytics-dashboard.png",
          slug: "analytics-dashboard-tool",
          status: "active",
          downloads: 432,
          rating: 4.9,
        },
        {
          id: 9,
          title: "Social Media Strategy Pack",
          category: "guides",
          price: 10,
          image: "/social-media-strategy.jpg",
          slug: "social-media-strategy-pack",
          status: "active",
          downloads: 2156,
          rating: 4.8,
        },
        {
          id: 10,
          title: "Landing Page Builder",
          category: "tools",
          price: 120,
          image: "/landing-page-builder.jpg",
          slug: "landing-page-builder",
          status: "active",
          downloads: 1543,
          rating: 4.7,
        },
      ])
    }
    setIsLoading(false)
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading products...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Digital Products</h1>
            <p className="text-lg text-muted-foreground">Browse our collection of premium digital products</p>
          </div>

          <div className="mb-8 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-base"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? "bg-primary hover:bg-primary/90" : ""}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/buy/${product.slug || product.id}`}>
                <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 h-full">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-secondary/20 text-secondary rounded capitalize">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-primary">${product.price}</span>
                      {product.rating && <span className="text-xs text-muted-foreground">{product.rating} ⭐</span>}
                    </div>
                    {product.downloads && (
                      <div className="text-xs text-muted-foreground">{product.downloads} downloads</div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
