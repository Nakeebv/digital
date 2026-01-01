"use client"

import type React from "react"

import { useAuth } from "@/app/auth/context"
import { useCart } from "@/app/providers"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { ArrowLeft, Loader2, CheckCircle } from "lucide-react"

export default function CheckoutPage() {
  const { user } = useAuth()
  const { items, clearCart } = useCart()
  const router = useRouter()

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  })

  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      router.push("/login")
      return
    }

    if (items.length === 0) {
      router.push("/cart")
      return
    }

    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      // Create mock order
      const order = {
        id: `ORD-${Date.now()}`,
        userId: user.id,
        customerEmail: formData.email,
        customerName: formData.fullName,
        items,
        total,
        date: new Date().toISOString(),
        status: "completed",
      }

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem("damco_orders") || "[]")
      orders.push(order)
      localStorage.setItem("damco_orders", JSON.stringify(orders))

      const purchases = JSON.parse(localStorage.getItem(`purchases_${user.id}`) || "[]")
      items.forEach((item: any) => {
        purchases.push({
          id: item.id,
          title: item.title,
          price: item.price,
          downloadUrl: "#",
          purchasedAt: new Date().toISOString(),
        })
      })
      localStorage.setItem(`purchases_${user.id}`, JSON.stringify(purchases))

      setOrderNumber(order.id)
      setOrderComplete(true)
      clearCart()
      setIsProcessing(false)

      console.log(`[v0] Email notification sent to ${formData.email}`)
    }, 2000)
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Please sign in to checkout</h1>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background flex items-center justify-center py-12">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="bg-card border border-border rounded-lg p-8 space-y-6">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
              <div>
                <h1 className="text-3xl font-bold mb-2">Order Complete!</h1>
                <p className="text-muted-foreground">Thank you for your purchase</p>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 space-y-2">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-mono font-semibold text-lg">{orderNumber}</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Order Summary</p>
                <div className="bg-background border border-border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">{items.length} product(s)</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span className="text-sm">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to <span className="font-semibold">{user.email}</span>
              </p>

              <div className="space-y-2">
                <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90">
                  <Link href="/dashboard/purchases">View Downloads</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full bg-transparent">
                  <Link href="/products">Continue Shopping</Link>
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/cart" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Cart
          </Link>

          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Billing Information */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <h2 className="text-lg font-semibold">Billing Information</h2>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={isProcessing}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    disabled={isProcessing}
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <h2 className="text-lg font-semibold">Payment Information</h2>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Cardholder Name</label>
                  <Input
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={isProcessing}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Card Number</label>
                  <Input
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="4242 4242 4242 4242"
                    disabled={isProcessing}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Expiry Date</label>
                    <Input
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      disabled={isProcessing}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">CVC</label>
                    <Input
                      name="cvc"
                      value={formData.cvc}
                      onChange={handleChange}
                      placeholder="123"
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  Use test card: 4242 4242 4242 4242, any future date, and any CVC
                </p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-24">
              <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-muted-foreground text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isProcessing}
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Pay $${total.toFixed(2)}`
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">Your payment is secure and encrypted</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
