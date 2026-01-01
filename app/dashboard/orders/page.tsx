"use client"

import { useAuth } from "@/app/auth/context"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Package, Mail } from "lucide-react"

interface Order {
  id: string
  userId: string
  customerEmail: string
  customerName: string
  items: any[]
  total: number
  date: string
  status: "completed"
}

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem("damco_orders") || "[]")
    setOrders(allOrders)
  }, [])

  const handleDownloadFile = (item: any) => {
    const element = document.createElement("a")
    element.setAttribute("href", item.downloadUrl || "data:text/plain;charset=utf-8,File content")
    element.setAttribute("download", `${item.title}.zip`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Customer Orders</h1>
        <p className="text-muted-foreground">View all customer purchases and manage downloads</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{order.id}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {order.customerEmail}
                    </span>
                    <span>{new Date(order.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</p>
                  <span className="text-xs text-green-600 font-medium">Completed</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm font-semibold mb-3">Purchased Items</p>
                <div className="space-y-2">
                  {order.items.map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
                    >
                      <div>
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="bg-transparent">
                  <Mail className="w-4 h-4 mr-2" />
                  Resend Email
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
