import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight, Download, Users, Zap } from "lucide-react"

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      title: "UI Design System Pro",
      description: "Complete design system with 200+ components",
      price: "$950",
      image: "/modern-ui-design-system.jpg",
      downloads: 1240,
    },
    {
      id: 2,
      title: "Content Strategy Guide",
      description: "Master content creation for digital products",
      price: "$900",
      image: "/content-strategy-guide.jpg",
      downloads: 856,
    },
    {
      id: 3,
      title: "Next.js Starter Template",
      description: "Production-ready boilerplate with authentication",
      price: "$450",
      image: "/nextjs-starter-template.jpg",
      downloads: 2103,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-background via-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6 text-balance">
              Premium Digital <span className="text-primary">Products</span> for Creators
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Discover templates, guides, and tools to accelerate your creative projects. Made by professionals, for
              professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/products" className="gap-2">
                  Browse Products <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#featured">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <Users className="w-8 h-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">15,000+</p>
                <p className="text-sm text-muted-foreground">Active Customers</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Download className="w-8 h-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">50,000+</p>
                <p className="text-sm text-muted-foreground">Downloads</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Zap className="w-8 h-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">200+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground">Handpicked digital products to boost your workflow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{product.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">{product.price}</span>
                      <span className="text-xs text-muted-foreground">{product.downloads} downloads</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
