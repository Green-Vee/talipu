import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);

async function sendWhatsAppConfirmation(
  phone: string,
  customerName: string,
  trackingCode: string,
) {
  const trackingUrl = `https://talipubakery.com/track/${trackingCode}`;

  const message = `Hello ${customerName}! 🎂 Thank you for ordering with Talipu Bakery. Your order has been received! Track its progress live here: ${trackingUrl} (Tracking Code: ${trackingCode})`;

  try {
    const response = await fetch(`https://api.instance.com/message/text`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: process.env.WHATSAPP_API_TOKEN,
        to: phone,
        message: message,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Failed to send WhatsApp message:", data);
    }
  } catch (error) {
    console.error("Error triggering WhatsApp API:", error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customer_name,
      phone,
      delivery_date,
      product_name,
      product_id,
      size,
      custom_message,
      price,
      tracking_code,
    } = body;

    // Validate required fields
    if (
      !customer_name ||
      !phone ||
      !delivery_date ||
      !product_name ||
      !size ||
      price == null ||
      !tracking_code
    ) {
      return NextResponse.json(
        { error: "Please provide all required order details." },
        { status: 400 },
      );
    }

    // Insert order into database
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name,
          phone,
          delivery_date,
          product_name,
          product_id,
          size,
          custom_message,
          price,
          tracking_code,
          status: "Pending",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Order database insert failed:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 400 },
      );
    }

    // Send WhatsApp confirmation after successful insert
    await sendWhatsAppConfirmation(phone, customer_name, tracking_code);

    return NextResponse.json(
      { success: true, order: data },
      { status: 200 },
    );
  } catch (err: unknown) {
    console.error("Order API error:", err);

    return NextResponse.json(
      { error: "Something went wrong while processing your order." },
      { status: 500 },
    );
  }
}