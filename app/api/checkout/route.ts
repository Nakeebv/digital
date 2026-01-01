import { type NextRequest, NextResponse } from "next/server";

const DODO_API_KEY = process.env.DODO_PAYMENTS_API_KEY || "qC0sKnZTQ-jJB-JV.07naG4wpC2H9O1JSGfMVVAEFyEpvjeCmLDjp_1dgC4UE0QTs";
const DODO_BASE_URL = "https://test.dodopayments.com"; // Test mode

export async function POST(request: NextRequest) {
  try {
    console.log("[v1] API Key present:", !!DODO_API_KEY);

    const body = await request.json();
    const { productTitle, productPrice, customerEmail, customerName } = body;

    const checkoutData = {
      payment_link: true,
      customer: {
        email: customerEmail,
        name: customerName || "Test Customer",
      },
      billing: {
        street: "123 Test St",
        city: "Test City",
        state: "CA",
        zipcode: "90001",
        country: "US",
      },
      product_cart: [
        {
          product_id: "generic_product", // You may need a valid test product ID from Dodo dashboard
          quantity: 1,
        },
      ],
      metadata: {
        productTitle,
        productPrice,
        customProduct: true,
      },
    };

    console.log("[v1] Sending checkout request:", JSON.stringify(checkoutData, null, 2));

    const response = await fetch(`${DODO_BASE_URL}/checkouts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DODO_API_KEY}`,
      },
      body: JSON.stringify(checkoutData),
    });

    console.log("[v1] Response status:", response.status);
    const responseText = await response.text();
    console.log("[v1] Response body:", responseText);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: `Payment link creation failed: ${response.status}`,
          details: responseText,
        },
        { status: 400 }
      );
    }

    const data = JSON.parse(responseText);
    console.log("[v1] Checkout data:", data);

    return NextResponse.json({
      paymentLink: data.payment_link,
      paymentId: data.payment_id,
    });
  } catch (error) {
    console.error("[v1] Checkout error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
