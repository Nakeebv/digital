"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShoppingCart, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  featured: boolean
  status: string
  slug: string
  downloadUrl: string
  image: string
  createdAt: string
  rating: number
  downloads: number
}

export default function BuyPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("damco_products") || "[]")
    const defaultProducts = [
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
        description: "Professional UI design system with 500+ components",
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
        description: "Complete content marketing strategy for 2024",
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
        description: "Production-ready Next.js template with auth",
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
        description: "Complete branding kit for startups",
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
        description: "Master SEO in 30 days",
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
        description: "30+ email templates for marketing",
      },
    ]

    // Combine default products with saved products, avoid duplicates
    const allProducts = [
      ...defaultProducts,
      ...savedProducts.filter((saved: Product) => !defaultProducts.some((def) => def.slug === saved.slug)),
    ]

    console.log("[v0] All products:", allProducts)
    console.log("[v0] Looking for slug:", params.slug)

    const found = allProducts.find((p: Product) => {
      const matches = p.slug === params.slug && (p.status === "active" || !p.status)
      if (matches) {
        console.log("[v0] Found product:", p)
      }
      return matches
    })

    setProduct(found || null)
    setIsLoading(false)
  }, [params.slug])

  const handleBuyNow = async () => {
    if (!product) return

    setIsProcessing(true)

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productTitle: product.title,
          productPrice: product.price,
          customerEmail: "customer@example.com",
          customerName: "Customer",
        }),
      })

      const data = await response.json()

      if (data.paymentLink) {
        // Redirect to Dodo Payments payment link
        window.location.href = data.paymentLink
      } else if (data.error) {
        alert(`Payment failed: ${data.error}`)
      } else {
        alert("Failed to process payment. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Error processing purchase:", error)
      alert("Failed to process your purchase. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading product...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/products">Back to Products</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/products" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-8">
              <div>
                <span className="inline-block px-3 py-1 text-sm font-medium bg-secondary/20 text-secondary rounded-full mb-4">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
                <p className="text-lg text-muted-foreground">{product.description}</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="text-5xl font-bold text-primary">${product.price.toFixed(2)}</p>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    size="lg"
                    onClick={handleBuyNow}
                    disabled={isProcessing}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Buy Now
                      </>
                    )}
                  </Button>

                  <Button size="lg" variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/products">Continue Shopping</Link>
                  </Button>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-4">What You Get</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Instant access to {product.title}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Lifetime access</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Download link sent to your email</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Money-back guarantee</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
