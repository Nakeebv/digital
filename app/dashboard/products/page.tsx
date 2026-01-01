"use client"

import type React from "react"
import { useAuth } from "@/app/auth/context"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Upload } from "lucide-react"

interface Product {
  id: string
  title: string
  price: number
  category: string
  description: string
  image: string
  slug: string
  status: string
  createdAt: string
}

export default function ProductsPage() {
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "templates",
    description: "",
    image: "",
  })
  const [isAdding, setIsAdding] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>("")

  useEffect(() => {
    const savedProducts = localStorage.getItem("damco_products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setImagePreview(base64)
        setFormData((prev) => ({
          ...prev,
          image: base64,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.price || !formData.category) {
      alert("Please fill in all required fields")
      return
    }

    const slug = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")

    const newProduct: Product = {
      id: Date.now().toString(),
      title: formData.title,
      price: Number.parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      image: formData.image || "/digital-product.jpg",
      slug: slug,
      status: "active",
      createdAt: new Date().toISOString(),
    }

    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    localStorage.setItem("damco_products", JSON.stringify(updatedProducts))

    setFormData({
      title: "",
      price: "",
      category: "templates",
      description: "",
      image: "",
    })
    setImagePreview("")
    setIsAdding(false)
  }

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = products.filter((p) => p.id !== productId)
    setProducts(updatedProducts)
    localStorage.setItem("damco_products", JSON.stringify(updatedProducts))
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Products</h1>
          <p className="text-muted-foreground">Add, edit, or delete your digital products</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          {isAdding ? "Cancel" : "Add Product"}
        </Button>
      </div>

      {/* Add Product Form */}
      {isAdding && (
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-lg font-semibold">Add New Product</h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Product Title *</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Premium UI Kit"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Price ($) *</label>
                <Input
                  name="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="e.g. 99.99"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="templates">Templates</option>
                  <option value="guides">Guides</option>
                  <option value="tools">Tools</option>
                  <option value="courses">Courses</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Product Image</label>
                <div className="flex items-center gap-2">
                  <Input type="file" accept="image/*" onChange={handleImageChange} className="flex-1" />
                  <Upload className="w-4 h-4 text-muted-foreground" />
                </div>
                {imagePreview && (
                  <div className="mt-2">
                    <img
                      src={imagePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded-md"
                    />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your product..."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                Add Product
              </Button>
              <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {products.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <p>No products yet. Create your first product!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Date Added</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-border hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium">{product.title}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-block px-2 py-1 bg-secondary/20 text-secondary rounded text-xs capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-primary">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
