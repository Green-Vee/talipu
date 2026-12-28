"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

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
  // Tracking inputs & states
  const [heroInputCode, setHeroInputCode] = useState("");
  const [modalInputCode, setModalInputCode] = useState("");

  // Popup Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [orderDetails, setOrderDetails] =
    useState<OrderTrackerData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  // Step index mapper matching your database status strings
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
      ["inoven", "baking", "preparing", "bakinginoven"].includes(cleanStatus)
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

  // Database Lookup using your exact schema
  const fetchOrderFromDatabase = async (codeToQuery: string) => {
    const cleanCode = codeToQuery.trim();

    if (!cleanCode) return;

    setIsLoading(true);
    setErrorMessage("");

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

        setOrderDetails(null);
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
      className="relative isolate min-h-screen w-full flex items-center overflow-hidden"
    >
      {/* FULL-SCREEN BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.png')",
        }}
      />

      {/* BLUSH OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#FDF0F3]/40" />

      {/* EXTRA GRADIENT FOR TEXT READABILITY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FDF0F3]/85 via-[#FDF0F3]/55 to-[#FDF0F3]/20" />

      {/* HERO CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-16">
        <div className="max-w-2xl space-y-7 text-center lg:text-left">
          {/* MAIN HEADING */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#333333] leading-tight">
            Handcrafted
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979]">
              Luxury Confections
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-sm sm:text-base text-[#333333]/85 font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
           Browse our collection of cakes and baked treats, choose what you like, and customize your order to suit your occasion. Select your preferred date and delivery time, then place your order. We’ll prepare it fresh and deliver it to your door. You can also track your order on this page using your tracking code
          </p>

        

          {/* ORDER TRACKING BOX */}
          <div className="pt-3 max-w-md mx-auto lg:mx-0">
            <div className="bg-white/85 backdrop-blur-xl border border-white/80 p-5 rounded-2xl shadow-xl shadow-pink-900/10 space-y-3 text-left">
              <div className="flex justify-between items-center gap-3">
                <span className="text-xs font-semibold text-[#BE3979] tracking-wider">
                  Already placed an order?
                </span>

                <span className="text-[10px] text-[#333333]/60">
                  Live status lookup
                </span>
              </div>

              <form onSubmit={handleHeroSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter order code (e.g. BAKE-3275)"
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
        </div>
      </div>

      {/* TRACKING POPUP MODAL */}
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
                placeholder="Enter another code (e.g. BAKE-3275)..."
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
                        <span className="text-2xl text-[#EC4899]">🎂</span>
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
                        <p
                          className={`text-xs font-bold ${
                            currentStepIndex >= 2
                              ? "text-[#EC4899]"
                              : "text-[#333333]/40"
                          }`}
                        >
                          Confirmed
                        </p>

                        <p
                          className={`text-[10px] hidden sm:block ${
                            currentStepIndex >= 2
                              ? "text-[#EC4899]/80 font-medium"
                              : "text-[#333333]/40"
                          }`}
                        >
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
                          <span
                            className={`text-base ${
                              currentStepIndex === 3 ? "animate-bounce" : ""
                            }`}
                          >
                            🔥
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p
                          className={`text-xs font-bold ${
                            currentStepIndex >= 3
                              ? "text-[#EC4899]"
                              : "text-[#333333]/40"
                          }`}
                        >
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
                        <p
                          className={`text-xs font-bold ${
                            currentStepIndex === 4
                              ? "text-[#EC4899]"
                              : "text-[#333333]/40"
                          }`}
                        >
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