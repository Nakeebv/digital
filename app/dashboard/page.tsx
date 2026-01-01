"use client"

import { useAuth } from "@/app/auth/context"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, TrendingUp, Package, DollarSign } from "lucide-react"
import { useEffect, useState } from "react"

interface Order {
  id: string
  total: number
  date: string
  status: string
  items: any[]
}

interface Product {
  id: string
  title: string
  price: number
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
  })
  const [recentOrders, setRecentOrders] = useState<Order[]>([])

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("damco_orders") || "[]")
    const products = JSON.parse(localStorage.getItem("damco_products") || "[]")

    const totalRevenue = orders.reduce((sum: number, order: Order) => sum + order.total, 0)

    setStats({
      totalSales: orders.length,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalRevenue: totalRevenue,
    })

    setRecentOrders(orders.slice(-5).reverse())
  }, [])

  const statCards = [
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-accent",
    },
    {
      label: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingBag,
      color: "text-primary",
    },
    {
      label: "Total Products",
      value: stats.totalProducts.toString(),
      icon: Package,
      color: "text-secondary",
    },
    {
      label: "Conversion Rate",
      value: "100%",
      icon: TrendingUp,
      color: "text-green-600",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">Track your sales and manage your digital products</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 opacity-50 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/orders">View All</Link>
          </Button>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No orders yet. Your customers will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 font-semibold">Order ID</th>
                  <th className="text-left py-3 font-semibold">Items</th>
                  <th className="text-left py-3 font-semibold">Amount</th>
                  <th className="text-left py-3 font-semibold">Date</th>
                  <th className="text-left py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border hover:bg-background/50 transition-colors">
                    <td className="py-3 font-mono text-xs">{order.id}</td>
                    <td className="py-3">{order.items.length} product(s)</td>
                    <td className="py-3 font-semibold text-primary">${order.total.toFixed(2)}</td>
                    <td className="py-3 text-muted-foreground">{new Date(order.date).toLocaleDateString()}</td>
                    <td className="py-3">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                        Completed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-3">Create Product</h3>
          <p className="text-sm text-muted-foreground mb-4">Add a new digital product to your store</p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/dashboard/products/new">Create Product</Link>
          </Button>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-3">View All Orders</h3>
          <p className="text-sm text-muted-foreground mb-4">See all customer purchases and details</p>
          <Button asChild variant="outline">
            <Link href="/dashboard/orders">View Orders</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
