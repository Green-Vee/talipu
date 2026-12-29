
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Cake, Heart, Truck } from "lucide-react";

interface OrderItem {
  id: string;
  name: string;
  size: string;
  image_url?: string;
  note?: string;
}

interface OrderTrackerData {
  order_id: string;
  customer_name: string;
  delivery_date: string;
  item: OrderItem;
  current_step: string;
}

export default function HeroSection() {
  // CAKE IMAGE SLIDESHOW
  const bigCakes = [
    "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=800&q=80&auto=format&fit=crop",
  ];

  const smallCakes = [
    "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?w=600&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=600&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&auto=format&fit=crop",
  ];

  const [n, setN] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setN((s) => (s + 1) % 3);
    }, 20000);

    return () => clearInterval(id);
  }, []);

  // TRACKING INPUTS & STATES
  const [heroInputCode, setHeroInputCode] = useState("");
  const [modalInputCode, setModalInputCode] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [orderDetails, setOrderDetails] =
    useState<OrderTrackerData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  // MAP DATABASE STATUS TO TIMELINE STEP
  const getStepIndex = (status?: string): number => {
    if (!status) return 1;

    const cleanStatus = status
      .toLowerCase()
      .trim()
      .replace(/[\s_-]+/g, "");

    if (
      ["ready", "completed", "readyforpickup", "delivered"].includes(
        cleanStatus,
      )
    ) {
      return 4;
    }

    if (
      ["inoven", "baking", "preparing", "bakinginoven"].includes(
        cleanStatus,
      )
    ) {
      return 3;
    }

    if (
      ["confirmed", "approved", "orderapproved", "paymentreceived"].includes(
        cleanStatus,
      )
    ) {
      return 2;
    }

    return 1;
  };

  // FETCH ORDER FROM SUPABASE
  const fetchOrderFromDatabase = async (codeToQuery: string) => {
    const cleanCode = codeToQuery.trim();

    if (!cleanCode) return;

    setIsLoading(true);
    setErrorMessage("");
    setOrderDetails(null);

    try {
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("*")
        .eq("tracking_code", cleanCode)
        .single();

      if (orderError || !orderData) {
        console.error("Order lookup error:", orderError);

        setErrorMessage(
          `Order "${cleanCode}" not found. Please check your tracking code.`,
        );

        return;
      }

      const fetchedOrder: OrderTrackerData = {
        order_id: orderData.tracking_code || cleanCode,
        customer_name: orderData.customer_name || "Valued Customer",
        delivery_date:
          orderData.delivery_date ||
          orderData.created_at?.split("T")[0] ||
          "Pending",
        current_step: orderData.status || "received",
        item: {
          id: orderData.product_id || orderData.id,
          name: orderData.product_name || "Bespoke Cake",
          size: orderData.size || "Standard Size",
          note:
            orderData.custom_message ||
            `Thank you for ordering, ${orderData.customer_name}.`,
        },
      };

      setOrderDetails(fetchedOrder);
      setModalInputCode(fetchedOrder.order_id);
    } catch (err) {
      console.error("Unexpected lookup crash:", err);
      setErrorMessage("Could not connect to bakery records.");
      setOrderDetails(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!heroInputCode.trim()) return;

    setIsModalOpen(true);
    fetchOrderFromDatabase(heroInputCode);
  };

  const handleModalReTrack = (e: React.FormEvent) => {
    e.preventDefault();

    if (!modalInputCode.trim()) return;

    fetchOrderFromDatabase(modalInputCode);
  };

  const currentStepIndex = orderDetails
    ? getStepIndex(orderDetails.current_step)
    : 1;

  return (
    <section
      id="top"
      className="relative isolate min-h-screen w-full overflow-hidden bg-[#FDF0F3]"
    >
      {/* FULL-SCREEN BACKGROUND */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.png')",
        }}
      />

      {/* BACKGROUND OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#FDF0F3]/40" />

      {/* READABILITY GRADIENT */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FDF0F3]/90 via-[#FDF0F3]/65 to-[#FDF0F3]/25" />

      {/* DECORATIVE PINK GLOW */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-[#EC4899] opacity-[0.10] rounded-full blur-[100px]"
        />
        <div
          className="absolute bottom-0 -left-20 w-[350px] h-[350px] bg-[#E879A8] opacity-[0.10] rounded-full blur-[100px]"
        />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

        {/* LEFT SIDE - TEXT AND ACTIONS */}
        <div className="relative z-10">

          <h1 className="font-serif text-[#333333] text-[44px] sm:text-[52px] md:text-[60px] leading-[0.95] font-bold">
            Cakes for Every
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979]">
              Occasion
            </span>
          </h1>

          <p className="text-[#333333]/85 text-sm sm:text-base leading-7 mt-5 max-w-[460px]">
            Handcrafted cakes for weddings, birthdays, anniversaries and
            celebrations — made fresh in Lilongwe with love, buttercream,
            and elegance.
          </p>

          {/* MAIN ACTION BUTTONS */}
          <div className="mt-7 flex flex-col gap-3 max-w-[380px]">

            {/* WHATSAPP BUTTON */}
            <a
              href="https://wa.me/265880808334"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-4 rounded-xl text-center flex items-center justify-center gap-2 shadow-lg transition-all hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.59 2 2.17 6.42 2.17 11.86c0 1.74.45 3.43 1.31 4.92L2 22l5.38-1.41a9.84 9.84 0 0 0 4.65 1.18h0c5.44 0 9.86-4.42 9.86-9.86a9.77 9.77 0 0 0-2.84-6.99Zm-7.02 15.1h0a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.2.84.85-3.12-.2-.32a8.18 8.18 0 0 1-1.26-4.42c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.22-.08-.39-.12-.55.12-.17.25-.63.81-.77.97-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.01-.38.11-.51.1-.1.25-.26.37-.39.12-.13.17-.22.25-.37.08-.14.04-.27-.02-.39-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42h-.47c-.17 0-.39.06-.6.27-.2.21-.79.77-.79 1.88s.81 2.18.92 2.33c.11.14 1.6 2.44 3.87 3.42.54.23.96.37 1.29.48.54.17 1.03.15 1.42.09.43-.06 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
              </svg>
              WhatsApp: Book Now
            </a>

            {/* MENU BUTTON */}
            <Link
              href="#menu-collection"
              className="bg-white/90 backdrop-blur-md border-2 border-[#E879A8] text-[#BE3979] font-bold py-4 rounded-xl text-center shadow-sm hover:bg-[#FCE0EB] transition-all block"
            >
              Place Your Order
            </Link>
          </div>

          {/* ORDER TRACKING BOX */}
          <div className="mt-6 max-w-[380px]">
            <div className="bg-white/85 backdrop-blur-xl border border-white/90 p-5 rounded-2xl shadow-xl shadow-pink-900/10 space-y-3">

              <div className="flex justify-between items-center gap-3">
                <span className="text-xs font-bold text-[#BE3979] tracking-wider">
                  Already placed an order?
                </span>

                <span className="text-[10px] text-[#333333]/60">
                  Order tracking
                </span>
              </div>

              <form onSubmit={handleHeroSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter your order code"
                  value={heroInputCode}
                  onChange={(e) => setHeroInputCode(e.target.value)}
                  className="min-w-0 flex-1 bg-[#FDF0F3]/80 border border-[#EC4899]/25 text-[#333333] text-xs px-3 py-3 rounded-xl focus:outline-none focus:border-[#EC4899] placeholder:text-[#333333]/40"
                  required
                />

                <button
                  type="submit"
                  className="bg-[#EC4899] hover:bg-[#BE3979] text-white text-xs font-bold px-5 py-3 rounded-xl transition uppercase tracking-wider shrink-0"
                >
                  Track
                </button>
              </form>
            </div>
          </div>

          {/* THREE FEATURE ICONS */}
          <div className="grid grid-cols-3 gap-4 sm:gap-5 mt-10 max-w-[460px] text-center">
  <div>
    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#EC4899] rounded-full mx-auto flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
      <Cake size={25} strokeWidth={1.8} />
    </div>

    <p className="font-bold text-xs sm:text-[13px] mt-3 text-[#333333]">
      Custom Designs
    </p>

    <p className="text-[10px] sm:text-[11px] text-[#333333]/70 mt-1">
      Tailored to your vision
    </p>
  </div>

  <div>
    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#EC4899] rounded-full mx-auto flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
      <Heart size={25} strokeWidth={1.8} />
    </div>

    <p className="font-bold text-xs sm:text-[13px] mt-3 text-[#333333]">
      Fresh Daily
    </p>

    <p className="text-[10px] sm:text-[11px] text-[#333333]/70 mt-1">
      Baked with quality
    </p>
  </div>

  <div>
    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#EC4899] rounded-full mx-auto flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
      <Truck size={25} strokeWidth={1.8} />
    </div>

    <p className="font-bold text-xs sm:text-[13px] mt-3 text-[#333333]">
      Local Delivery
    </p>

    <p className="text-[10px] sm:text-[11px] text-[#333333]/70 mt-1">
      Across Lilongwe
    </p>
  </div>
</div>
        </div>

        {/* RIGHT SIDE - CHANGING CAKE IMAGES */}
        <div className="relative h-[420px] sm:h-[560px] w-full max-w-[580px] mx-auto lg:ml-auto">

          {/* LARGE IMAGE */}
          <div className="absolute left-2 top-0 w-[68%] h-[80%] rounded-[28px] overflow-hidden shadow-2xl bg-white border-4 border-white/80">
            <img
              src={bigCakes[n]}
              alt="Handcrafted Talipu cake"
              className="w-full h-full object-cover transition-all duration-1000"
            />
          </div>

          {/* SMALL IMAGE */}
          <div className="absolute right-0 bottom-8 w-[50%] h-[48%] rounded-[24px] overflow-hidden shadow-2xl border-[6px] border-white">
            <img
              src={smallCakes[n]}
              alt="Talipu baked treats"
              className="w-full h-full object-cover transition-all duration-1000"
            />
          </div>

{/* ORDERING PROCESS LABEL */}
<div className="absolute left-0 bottom-0 bg-white/90 backdrop-blur-md border border-[#E879A8]/30 rounded-xl px-5 py-3 shadow-lg animate-[float_3s_ease-in-out_infinite]">
  <p className="text-[10px] uppercase tracking-[0.2em] text-[#BE3979] font-bold">
    How to Order
  </p>

  <p className="text-[#333333] text-base sm:text-lg font-extrabold tracking-tight">
    Choose. Customize. Enjoy.
  </p>

  <p className="text-[11px] text-[#333333]/70 mt-1">
    Pick your cake, place your order, and we'll handle the rest.
  </p>
</div>
        </div>  
      </div>

      {/* BOTTOM STRIP */}
      <div className="relative z-10 bg-[#FCE0EB]/90 backdrop-blur-md text-center text-[11px] sm:text-xs py-3 px-4 text-[#BE3979] font-medium border-t border-[#E879A8]/20">
        Freshly handcrafted cakes and treats in Lilongwe.
      </div>

      {/* ORDER TRACKING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-300">

          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-white to-[#FDF0F3] border border-[#EC4899]/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,0,0,0.25)] text-[#333333]">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#333333]/60 hover:text-[#EC4899] bg-[#FCE0EB]/80 border border-[#EC4899]/30 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            {/* HEADER */}
            <div className="text-center space-y-1 mb-6">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#EC4899] font-bold bg-[#FCE0EB] border border-[#EC4899]/30 px-4 py-1 rounded-full inline-block">
                TALIPU BAKERY LIVE TRACKER
              </span>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#333333] pt-2">
                {isLoading
                  ? "Searching Bakery Records..."
                  : orderDetails
                    ? `Welcome ${orderDetails.customer_name}!`
                    : "Track Your Order"}
              </h2>

              <p className="text-xs text-[#333333]/70 italic">
                {orderDetails
                  ? "Here is your detailed order progress:"
                  : "Enter an order code below to look up status"}
              </p>
            </div>

            {/* RE-TRACK INPUT */}
            <form
              onSubmit={handleModalReTrack}
              className="flex items-center gap-2 bg-[#FDF0F3] border border-[#EC4899]/30 p-1.5 pl-4 rounded-full mb-6"
            >
              <input
                type="text"
                placeholder="Enter another order code..."
                value={modalInputCode}
                onChange={(e) => setModalInputCode(e.target.value)}
                className="w-full min-w-0 bg-transparent text-xs font-mono text-[#BE3979] tracking-wider focus:outline-none placeholder-[#BE3979]/40"
                required
              />

              <button
                type="submit"
                disabled={isLoading}
                className="bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979] text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-wider hover:brightness-110 transition shadow-md shrink-0 disabled:opacity-50"
              >
                {isLoading ? "Querying..." : "Track"}
              </button>
            </form>

            {/* LOADING STATE */}
            {isLoading ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-10 h-10 border-2 border-[#EC4899] border-t-transparent rounded-full animate-spin mx-auto" />

                <p className="text-xs text-[#333333]/70 uppercase tracking-widest">
                  Getting your order...
                </p>
              </div>
            ) : errorMessage ? (
              /* ERROR STATE */
              <div className="py-12 text-center space-y-4">
                <p className="text-sm text-red-500">{errorMessage}</p>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-[#FCE0EB] border border-[#EC4899]/30 text-[#BE3979] text-xs font-bold px-5 py-2.5 rounded-xl uppercase tracking-wider"
                >
                  Close & Try Again
                </button>
              </div>
            ) : orderDetails ? (
              <>
                {/* ORDER SUMMARY */}
                <div className="bg-white border border-[#EC4899]/25 rounded-2xl p-4 sm:p-5 mb-8 shadow-inner space-y-3">

                  <div className="flex justify-between items-center gap-3 text-xs border-b border-[#EC4899]/10 pb-2">
                    <span className="font-mono font-bold text-[#BE3979]">
                      {orderDetails.order_id}
                    </span>

                    <span className="text-[#333333]/80 font-medium">
                      Delivery:{" "}
                      <strong className="text-[#333333]">
                        {orderDetails.delivery_date}
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-start gap-4 pt-1">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-[#EC4899]/40 bg-[#FCE0EB] overflow-hidden shrink-0 flex items-center justify-center relative shadow-md">
                      {orderDetails.item.image_url ? (
                        <img
                          src={orderDetails.item.image_url}
                          alt={orderDetails.item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl text-[#EC4899]">
                          🎂
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 text-left">
                      <h4 className="text-base font-serif font-bold text-[#333333]">
                        {orderDetails.item.name}
                      </h4>

                      <p className="text-xs text-[#333333]/80 flex items-center gap-1">
                        <span>🎂</span> Size: {orderDetails.item.size}
                      </p>

                      {orderDetails.item.note && (
                        <p className="text-[11px] text-[#333333]/60 italic pt-1">
                          &ldquo;{orderDetails.item.note}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* ORDER PROGRESS TIMELINE */}
                <div className="relative my-10 px-2 sm:px-6">

                  <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-[#F3D8E3] rounded-full z-0" />

                  <div
                    className="absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979] rounded-full z-0 transition-all duration-700"
                    style={{
                      width: `${Math.min(100, Math.max(0, ((currentStepIndex - 1) / 3) * 100))}%`,
                    }}
                  />

                  <div className="relative z-10 grid grid-cols-4 text-center">

                    {/* RECEIVED */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex >= 1
                            ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_15px_rgba(236,72,153,0.3)]"
                            : "border-[#EC4899]/20 bg-white text-[#333333]/40"
                        }`}
                      >
                        {currentStepIndex > 1 ? (
                          <span className="text-base font-bold text-[#EC4899]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">📞</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-[#333333]">
                          Received
                        </p>

                        <p className="text-[10px] text-[#333333]/60 hidden sm:block">
                          Sent via WhatsApp
                        </p>
                      </div>
                    </div>

                    {/* CONFIRMED */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex >= 2
                            ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                            : "border-[#EC4899]/20 bg-white text-[#333333]/40"
                        }`}
                      >
                        {currentStepIndex >= 2 ? (
                          <span className="text-base font-bold text-[#EC4899]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">🛡️</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p className={`text-xs font-bold ${
                          currentStepIndex >= 2
                            ? "text-[#EC4899]"
                            : "text-[#333333]/40"
                        }`}>
                          Confirmed
                        </p>

                        <p className={`text-[10px] hidden sm:block ${
                          currentStepIndex >= 2
                            ? "text-[#EC4899]/80 font-medium"
                            : "text-[#333333]/40"
                        }`}>
                          Order approved
                        </p>
                      </div>
                    </div>

                    {/* IN OVEN */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex >= 3
                            ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_25px_rgba(236,72,153,0.4)]"
                            : "border-[#EC4899]/20 bg-white text-[#333333]/40"
                        }`}
                      >
                        {currentStepIndex > 3 ? (
                          <span className="text-base font-bold text-[#EC4899]">
                            ✓
                          </span>
                        ) : (
                          <span className={`text-base ${
                            currentStepIndex === 3 ? "animate-bounce" : ""
                          }`}>
                            🔥
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p className={`text-xs font-bold ${
                          currentStepIndex >= 3
                            ? "text-[#EC4899]"
                            : "text-[#333333]/40"
                        }`}>
                          In Oven
                        </p>

                        <p className="text-[10px] text-[#333333]/60 hidden sm:block">
                          Preparing to bake
                        </p>
                      </div>
                    </div>

                    {/* READY */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex === 4
                            ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_25px_rgba(236,72,153,0.4)]"
                            : "border-[#EC4899]/20 bg-white text-[#333333]/40"
                        }`}
                      >
                        {currentStepIndex === 4 ? (
                          <span className="text-base font-bold text-[#EC4899]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">🎁</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p className={`text-xs font-bold ${
                          currentStepIndex === 4
                            ? "text-[#EC4899]"
                            : "text-[#333333]/40"
                        }`}>
                          Ready
                        </p>

                        <p className="text-[10px] text-[#333333]/60 hidden sm:block">
                          Ready for you
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOOTER ACTION */}
                <div className="pt-4 border-t border-[#EC4899]/15 text-center space-y-2">
                  <p className="text-xs text-[#333333]/70">
                    Want to add another cake or pastry to your queue?
                  </p>

                  <button
                    onClick={() => {
                      setIsModalOpen(false);

                      const catalog =
                        document.getElementById("menu-collection");

                      if (catalog) {
                        catalog.scrollIntoView({ behavior: "smooth" });
                      } else {
                        router.push("/");
                      }
                    }}
                    className="text-xs font-bold text-[#EC4899] hover:text-[#333333] transition-colors inline-flex items-center gap-1.5"
                  >
                    ← Make Another Order
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
