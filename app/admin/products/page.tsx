import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ProductsList } from "@/components/admin/products-list"
import { Suspense } from "react"

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Products</h1>
          <p className="text-muted-foreground">Manage your digital products</p>
        </div>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
          <Link href="/admin/products/new" className="gap-2">
            <Plus className="w-4 h-4" />
            New Product
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div>Loading products...</div>}>
        <ProductsList />
      </Suspense>
    </div>
  )
}
