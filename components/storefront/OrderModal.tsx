"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image_url?: string;
}

interface OrderModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({
  product,
  isOpen,
  onClose,
}: OrderModalProps) {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [size, setSize] = useState("Standard (8 inch)");
  const [customMessage, setCustomMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCloseAndReset = () => {
    setCustomerName("");
    setPhone("");
    setDeliveryDate("");
    setSize("Standard (8 inch)");
    setCustomMessage("");
    setErrorMessage(null);
    onClose();
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const trackingCode = `BAKE-${randomCode}`;

      const orderPayload = {
        tracking_code: trackingCode,
        customer_name: customerName,
        phone: phone,
        delivery_date: deliveryDate,
        product_name: product.name,
        product_id: product.id,
        size: size,
        custom_message: customMessage || "",
        price: product.price,
      };

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Backend Insert Error:", result.error);
        setErrorMessage(`Database Error: ${result.error}`);
        setSubmitting(false);
        return;
      }

      localStorage.setItem("talipu_tracking_code", trackingCode);
      localStorage.setItem("talipu_customer_name", customerName);

      const whatsappText = encodeURIComponent(
        `Hello Talipu Bakery! My Name is ${customerName} 🎂\n\n` +
          `I would like to place an order:\n` +
          `*Order Code:* ${trackingCode}\n` +
          `*Cake:* ${product.name}\n` +
          `*Size:* ${size}\n` +
          `*Price:* MK ${product.price?.toLocaleString()}\n` +
          `*Name:* ${customerName}\n` +
          `*Phone:* ${phone}\n` +
          `*Delivery Date:* ${deliveryDate}\n` +
          (customMessage ? `*Custom Note:* ${customMessage}\n` : "") +
          `\nPlease confirm my order status!`,
      );

      window.open(`https://wa.me/265888216159?text=${whatsappText}`, "_blank");

      handleCloseAndReset();
      router.push("/track");
    } catch (err: unknown) {
      console.error("Unexpected submission error:", err);
      setErrorMessage("Something went wrong. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <div className="bg-white border border-[#E879A8]/40 text-[#333333] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(190,57,121,0.18)] relative">
        <button
          onClick={handleCloseAndReset}
          className="absolute top-5 right-5 text-[#BE3979] hover:text-[#EC4899] text-lg w-8 h-8 rounded-full bg-[#FCE0EB] border border-[#E879A8]/30 flex items-center justify-center transition"
        >
          ✕
        </button>

        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#BE3979] font-bold block">
            Place Your Order
          </span>

          <h3 className="text-2xl font-serif font-bold text-[#333333]">
            {product.name}
          </h3>

          <p className="text-xs text-[#BE3979] font-semibold">
            MK {product.price?.toLocaleString()}
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-mono">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleOrderSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#BE3979] mb-1 font-semibold">
              Your Full Name
            </label>

            <input
              type="text"
              required
              placeholder="e.g. Chisomo Phiri"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-[#FDF0F3] border border-[#E879A8]/30 rounded-xl px-3.5 py-2.5 text-[#333333] placeholder:text-[#333333]/40 outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/10 transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#BE3979] mb-1 font-semibold">
                Phone / WhatsApp
              </label>

              <input
                type="tel"
                required
                placeholder="+265..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#FDF0F3] border border-[#E879A8]/30 rounded-xl px-3.5 py-2.5 text-[#333333] placeholder:text-[#333333]/40 outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/10 transition"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#BE3979] mb-1 font-semibold">
                Delivery Date
              </label>

              <input
                type="date"
                required
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full bg-[#FDF0F3] border border-[#E879A8]/30 rounded-xl px-3.5 py-2.5 text-[#333333] outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/10 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#BE3979] mb-1 font-semibold">
              Select Cake Size
            </label>

            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full bg-[#FDF0F3] border border-[#E879A8]/30 rounded-xl px-3.5 py-2.5 text-[#333333] outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/10 transition"
            >
              <option value="Standard (8 inch)">
                Standard (8 inch) - Feeds 8-10
              </option>
              <option value="Large (10 inch)">
                Large (10 inch) - Feeds 12-16
              </option>
              <option value="2-Tier Luxury Special">
                2-Tier Luxury Special - Feeds 25+
              </option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#BE3979] mb-1 font-semibold">
              Custom Inscription / Note (Optional)
            </label>

            <textarea
              rows={2}
              placeholder="e.g. Happy 30th Birthday Alex!"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full bg-[#FDF0F3] border border-[#E879A8]/30 rounded-xl px-3.5 py-2.5 text-[#333333] placeholder:text-[#333333]/40 outline-none focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/10 transition resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979] text-white font-bold text-xs py-3.5 rounded-xl shadow-lg shadow-[#EC4899]/20 hover:brightness-105 transition uppercase tracking-wider cursor-pointer disabled:opacity-50"
          >
            {submitting
              ? "Saving Order to Database..."
              : "💬 Send Order to WhatsApp & Track"}
          </button>
        </form>
      </div>
    </div>
  );
}