"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Pencil, Trash2, Search } from "lucide-react"

export function ProductsList() {
  const [searchQuery, setSearchQuery] = useState("")

  const products = [
    {
      id: 1,
      title: "UI Design System Pro",
      category: "templates",
      price: 49,
      sales: 156,
      status: "active",
    },
    {
      id: 2,
      title: "Content Strategy Guide",
      category: "guides",
      price: 29,
      sales: 89,
      status: "active",
    },
    {
      id: 3,
      title: "Next.js Starter Template",
      category: "templates",
      price: 79,
      sales: 98,
      status: "active",
    },
    {
      id: 4,
      title: "Brand Identity Kit",
      category: "templates",
      price: 39,
      sales: 45,
      status: "active",
    },
    {
      id: 5,
      title: "SEO Mastery Course",
      category: "guides",
      price: 99,
      sales: 64,
      status: "active",
    },
  ]

  const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <>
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

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Sales</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{product.title}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-block px-2 py-1 bg-secondary/20 text-secondary rounded text-xs capitalize">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-primary">${product.price}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{product.sales}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-block px-2 py-1 bg-green-500/20 text-green-600 rounded text-xs font-medium">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button asChild size="sm" variant="ghost">
                        <Link href={`/admin/products/${product.id}`}>
                          <Pencil className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
