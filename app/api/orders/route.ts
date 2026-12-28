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
    const { customer_name, phone, product_name, size, price, tracking_code } =
      body;

    // 1. Insert order into database
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name,
          phone,
          product_name,
          size,
          price,
          tracking_code,
          status: "Pending",
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // 2. Fire backend WhatsApp notification
    await sendWhatsAppConfirmation(phone, customer_name, tracking_code);

    return NextResponse.json({ success: true, order: data }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
