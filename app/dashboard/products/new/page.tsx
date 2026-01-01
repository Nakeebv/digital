"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

interface ProductForm {
  title: string
  description: string
  price: string
  currency: string
  category: string
  featured: boolean
  status: "draft" | "active"
  downloadUrl: string
  productFile: File | null
}

export default function NewProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<ProductForm>({
    title: "",
    description: "",
    price: "",
    currency: "USD",
    category: "templates",
    featured: false,
    status: "active",
    downloadUrl: "",
    productFile: null,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFormData((prev) => ({
      ...prev,
      productFile: file || null,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.title || !formData.price || !formData.category) {
      setError("Please fill in all required fields")
      return
    }

    if (!formData.downloadUrl && !formData.productFile) {
      setError("Please provide either a download URL or upload a file")
      return
    }

    const price = Number.parseFloat(formData.price)
    if (isNaN(price) || price <= 0) {
      setError("Please enter a valid price")
      return
    }

    setIsLoading(true)

    try {
      const slug = generateSlug(formData.title)
      const newProduct = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        price: price,
        currency: formData.currency,
        category: formData.category,
        featured: formData.featured,
        status: formData.status,
        slug: slug,
        downloadUrl: formData.downloadUrl,
        image: "/digital-product.jpg",
        createdAt: new Date().toISOString(),
        rating: 0,
        downloads: 0,
      }

      const products = JSON.parse(localStorage.getItem("damco_products") || "[]")
      products.push(newProduct)
      localStorage.setItem("damco_products", JSON.stringify(products))

      router.push("/dashboard/products")
      router.refresh()
    } catch (err) {
      setError("Failed to create product. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/dashboard/products">
          <Button variant="outline" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Create New Product</h1>
          <p className="text-muted-foreground">Add a new digital product to your store</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-8 max-w-2xl">
        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="text-sm font-semibold mb-2 block">
                Product Title <span className="text-destructive">*</span>
              </label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. Premium UI Kit"
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold mb-2 block">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your product..."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  Price <span className="text-destructive">*</span>
                </label>
                <Input
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="99.99"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Currency</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  Category <span className="text-destructive">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="templates">Templates</option>
                  <option value="guides">Guides</option>
                  <option value="tools">Tools</option>
                  <option value="courses">Courses</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold mb-2 block">Download URL or File</label>
              <div className="space-y-3">
                <Input
                  name="downloadUrl"
                  value={formData.downloadUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/file.zip"
                  type="url"
                />
                <div className="relative">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="featured"
                id="featured"
                checked={formData.featured}
                onChange={handleInputChange}
                className="w-4 h-4 rounded border-border"
              />
              <label htmlFor="featured" className="text-sm font-medium cursor-pointer">
                Featured Product (will appear on homepage)
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-border">
            <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading ? "Creating..." : "Create Product"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/dashboard/products">Cancel</Link>
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
