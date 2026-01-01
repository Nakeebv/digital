"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Users, Package, DollarSign } from "lucide-react"

export default function AdminDashboard() {
  // Mock data
  const stats = [
    {
      label: "Total Revenue",
      value: "$12,450",
      change: "+12%",
      icon: DollarSign,
      color: "text-primary",
    },
    {
      label: "Total Orders",
      value: "324",
      change: "+8%",
      icon: ShoppingCart,
      color: "text-accent",
    },
    {
      label: "Total Customers",
      value: "1,240",
      change: "+23%",
      icon: Users,
      color: "text-secondary",
    },
    {
      label: "Active Products",
      value: "42",
      change: "+2",
      icon: Package,
      color: "text-primary",
    },
  ]

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Smith",
      product: "UI Design System Pro",
      amount: 49,
      status: "completed",
      date: "2025-01-20",
    },
    {
      id: "ORD-002",
      customer: "Sarah Johnson",
      product: "Next.js Starter Template",
      amount: 79,
      status: "completed",
      date: "2025-01-19",
    },
    {
      id: "ORD-003",
      customer: "Mike Chen",
      product: "SEO Mastery Course",
      amount: 99,
      status: "completed",
      date: "2025-01-18",
    },
  ]

  const topProducts = [
    {
      id: 1,
      title: "UI Design System Pro",
      sales: 156,
      revenue: 7644,
      rating: 4.8,
    },
    {
      id: 2,
      title: "Next.js Starter Template",
      sales: 98,
      revenue: 7742,
      rating: 4.7,
    },
    {
      id: 3,
      title: "SEO Mastery Course",
      sales: 64,
      revenue: 6336,
      rating: 5.0,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your marketplace and track sales performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-green-600 font-medium mt-2">{stat.change} from last month</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color} opacity-50`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recent Orders</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/orders">View All</Link>
            </Button>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{order.product}</p>
                  <p className="text-xs text-muted-foreground">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">${order.amount}</p>
                  <span className="text-xs text-green-600">Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Top Selling Products</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/products">Manage Products</Link>
            </Button>
          </div>

          <div className="space-y-3">
            {topProducts.map((product) => (
              <div key={product.id} className="p-3 bg-background border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.title}</p>
                    <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                  </div>
                  <p className="text-sm font-semibold text-accent">${product.revenue}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${i < Math.floor(product.rating) ? "text-accent" : "text-border"}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
          <Link href="/admin/products/new">Create New Product</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-transparent">
          <Link href="/admin/products">Manage Products</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-transparent">
          <Link href="/admin/users">View Users</Link>
        </Button>
      </div>
    </div>
  )
}
