"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Star, ArrowLeft, ShoppingCart } from "lucide-react"
import { useRouter } from "next/navigation"

interface Product {
  id: string | number
  title: string
  description: string
  price: number
  category: string
  slug: string
  status: string
  downloads?: number
  rating?: number
  image: string
}

export default function ProductDetail({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem("damco_products") || "[]")
    const found = products.find(
      (p: Product) => (p.id.toString() === params.id || p.slug === params.id) && p.status === "active",
    )
    setProduct(found || null)
    setIsLoading(false)
  }, [params.id])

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
            <h1 className="text-2xl font-bold mb-2">Product not found</h1>
            <Button asChild>
              <Link href="/products">Back to Products</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const handleBuyNow = () => {
    router.push(`/buy/${product.slug}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

            <div className="space-y-6">
              <div>
                <span className="inline-block px-3 py-1 text-sm font-medium bg-secondary/20 text-secondary rounded-full mb-3">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
                <p className="text-lg text-muted-foreground mb-4">{product.description}</p>
              </div>

              <div className="flex items-center gap-6 border-y border-border py-4">
                {product.rating && (
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-accent text-accent" />
                    <span className="font-semibold">{product.rating}</span>
                  </div>
                )}
                {product.downloads && <div className="text-muted-foreground">{product.downloads} downloads</div>}
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-5xl font-bold text-primary">${product.price}</span>
                  <span className="text-muted-foreground ml-2">one-time purchase</span>
                </div>

                <div className="space-y-3">
                  <Button size="lg" onClick={handleBuyNow} className="w-full bg-primary hover:bg-primary/90">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy Now
                  </Button>

                  <Button size="lg" variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/products">Continue Shopping</Link>
                  </Button>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-4">Why Buy This Product?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Instant access after purchase</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Lifetime access and updates</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Download link sent to your email</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>30-day money-back guarantee</span>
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
