"use client"

import { useAuth } from "@/app/auth/context"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Download, Package } from "lucide-react"
import { useEffect, useState } from "react"

export default function PurchasesPage() {
  const { user } = useAuth()
  const [purchases, setPurchases] = useState<any[]>([])

  useEffect(() => {
    if (user) {
      const userPurchases = JSON.parse(localStorage.getItem(`purchases_${user.id}`) || "[]")
      setPurchases(userPurchases)
    }
  }, [user])

  if (purchases.length === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Purchases</h1>
          <p className="text-muted-foreground">Download your purchased digital products</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground mb-4">No purchases yet</p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Purchases</h1>
        <p className="text-muted-foreground">Download and manage your purchased products</p>
      </div>

      <div className="space-y-4">
        {purchases.map((purchase) => (
          <div key={purchase.id} className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{purchase.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Purchased on {new Date(purchase.purchasedAt).toLocaleDateString()}
                </p>
              </div>
              <p className="text-2xl font-bold text-primary">${purchase.price}</p>
            </div>

            <div className="pt-4 border-t border-border">
              <Button size="sm" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href={purchase.downloadUrl || "#"} download>
                  <Download className="w-4 h-4 mr-2" />
                  Download Product
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
