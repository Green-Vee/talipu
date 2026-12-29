"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface HeroImage {
  id: string;
  image_url: string;
  alt_text: string;
}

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
  const [heroImages, setHeroImages] = useState<HeroImage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const [heroInputCode, setHeroInputCode] = useState("");
  const [modalInputCode, setModalInputCode] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderTrackerData | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  useEffect(() => {
    async function fetchImages() {
      try {
        const { data } = await supabase.from("hero_images").select("*");

        if (data && data.length > 0) {
          setHeroImages(data);
        } else {
          setHeroImages([
            {
              id: "1",
              image_url:
                "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80",
              alt_text: "Dark Chocolate Gold Cake",
            },
            {
              id: "2",
              image_url:
                "https://unsplash.com/photos/a-birthday-cake-with-lit-candles-sitting-on-a-table-GZ44SmEfMps",
              alt_text: "Champagne Velvet Cake",
            },
            {
              id: "3",
              image_url:
                "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80",
              alt_text: "Gold Leaf Masterpiece",
            },
          ]);
        }
      } catch (err) {
        console.error("Error loading hero images:", err);
      }
    }

    fetchImages();
  }, []);

  useEffect(() => {
    if (heroImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
      setImageError(false);
    }, 3000);

    return () => clearInterval(timer);
  }, [heroImages]);

  const activeImage = heroImages[currentIndex];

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
    <section className="relative w-full bg-[#FDF0F3] py-16 px-6 border-b border-[#E879A8]/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Hero Text & Order Tracking Box */}
        <div className="space-y-6 text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#BE3979] font-bold bg-[#FCE0EB] border border-[#E879A8]/30 px-4 py-1.5 rounded-full inline-block">
            Talipu Reserve Collection
          </span>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#333333] leading-tight">
            Handcrafted <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979]">
              Luxury Confections
            </span>
          </h1>

          <p className="text-sm text-[#333333]/75 font-light max-w-md mx-auto lg:mx-0 leading-relaxed">
            Bespoke cake commissions made with fine Valrhona dark chocolate,
            gold leaf accents, and tailor-made flavor profiles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="#menu-collection"
              className="w-full sm:w-auto bg-gradient-to-r from-[#EC4899] via-[#E879A8] to-[#BE3979] text-white font-bold text-xs px-8 py-3.5 rounded-2xl shadow hover:brightness-110 transition uppercase tracking-widest text-center"
            >
              Explore Menu
            </a>
          </div>

          {/* Persistent Order Tracking Box */}
          <div className="pt-2 max-w-md mx-auto lg:mx-0">
            <div className="bg-white border border-[#E879A8]/30 p-4 rounded-2xl shadow-lg space-y-2 text-left">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-[#BE3979] tracking-wider">
                  Already placed an order?
                </span>
                <span className="text-[10px] text-[#333333]/50">
                  Live status lookup
                </span>
              </div>

              <form onSubmit={handleHeroSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter order code (e.g. BAKE-3275)"
                  value={heroInputCode}
                  onChange={(e) => setHeroInputCode(e.target.value)}
                  className="flex-1 bg-[#FDF0F3] border border-[#E879A8]/30 text-[#333333] text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#EC4899]"
                  required
                />

                <button
                  type="submit"
                  className="bg-[#FCE0EB] hover:bg-[#EC4899] border border-[#E879A8]/40 text-[#BE3979] hover:text-white text-xs font-bold px-4 py-2.5 rounded-xl transition uppercase tracking-wider shrink-0"
                >
                  Track
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Side: Animated Image Frame */}
        <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden border border-[#E879A8]/30 bg-white shadow-[0_0_50px_rgba(236,72,153,0.12)] flex items-center justify-center">
          {activeImage && !imageError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={activeImage.id}
              src={activeImage.image_url}
              alt={activeImage.alt_text}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-all duration-700 ease-in-out animate-fade-in"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FCE0EB] to-[#FDF0F3] p-8 text-center space-y-3">
              <div className="w-16 h-16 rounded-full border border-[#E879A8]/50 flex items-center justify-center text-[#BE3979] font-serif text-2xl font-bold">
                ◆
              </div>

              <h3 className="text-sm font-serif font-bold text-[#333333]">
                Talipu Signature Piece
              </h3>

              <p className="text-xs text-[#BE3979]/70">
                Handcrafted Fresh Daily
              </p>
            </div>
          )}

          {heroImages.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {heroImages.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === currentIndex
                      ? "w-8 bg-[#EC4899] shadow-[0_0_10px_#EC4899]"
                      : "w-2 bg-white/70"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* TRACKING POPUP MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-xl bg-white border border-[#E879A8]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(190,57,121,0.2)] text-[#333333]">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-[#BE3979]/70 hover:text-[#EC4899] bg-[#FCE0EB] border border-[#E879A8]/30 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            {/* Header Title */}
            <div className="text-center space-y-1 mb-6">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#BE3979] font-bold bg-[#FCE0EB] border border-[#E879A8]/30 px-4 py-1 rounded-full inline-block">
                TALIPU BAKERY LIVE TRACKER
              </span>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#333333] pt-2">
                {isLoading
                  ? "Searching Bakery Records..."
                  : orderDetails
                    ? `Welcome ${orderDetails.customer_name}!`
                    : "Track Your Order"}
              </h2>

              <p className="text-xs text-[#333333]/60 italic">
                {orderDetails
                  ? "Here is your detailed order progress:"
                  : "Enter an order code below to look up status"}
              </p>
            </div>

            {/* Modal Input Bar for Re-Tracking */}
            <form
              onSubmit={handleModalReTrack}
              className="flex items-center gap-2 bg-[#FDF0F3] border border-[#E879A8]/30 p-1.5 pl-4 rounded-full mb-6"
            >
              <input
                type="text"
                placeholder="Enter another code (e.g. BAKE-3275)..."
                value={modalInputCode}
                onChange={(e) => setModalInputCode(e.target.value)}
                className="w-full bg-transparent text-xs font-mono text-[#BE3979] tracking-wider focus:outline-none placeholder-[#333333]/40"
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

            {/* Modal States */}
            {isLoading ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-10 h-10 border-2 border-[#EC4899] border-t-transparent rounded-full animate-spin mx-auto"></div>

                <p className="text-xs text-[#BE3979]/70 uppercase tracking-widest">
                  Querying live database...
                </p>
              </div>
            ) : errorMessage ? (
              <div className="py-12 text-center space-y-4">
                <p className="text-sm text-red-500">{errorMessage}</p>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-[#FCE0EB] border border-[#E879A8]/30 text-[#BE3979] hover:bg-[#EC4899] hover:text-white text-xs font-bold px-5 py-2.5 rounded-xl uppercase tracking-wider transition"
                >
                  Close & Try Again
                </button>
              </div>
            ) : orderDetails ? (
              <>
                {/* Order Summary Card */}
                <div className="bg-[#FDF0F3] border border-[#E879A8]/25 rounded-2xl p-4 sm:p-5 mb-8 shadow-inner space-y-3">
                  <div className="flex justify-between items-center text-xs border-b border-[#E879A8]/20 pb-2">
                    <span className="font-mono font-bold text-[#BE3979]">
                      {orderDetails.order_id}
                    </span>

                    <span className="text-[#333333]/70 font-medium">
                      Delivery:{" "}
                      <strong className="text-[#333333]">
                        {orderDetails.delivery_date}
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-start gap-4 pt-1">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-[#E879A8]/40 bg-[#FCE0EB] overflow-hidden shrink-0 flex items-center justify-center relative shadow-md">
                      {orderDetails.item.image_url ? (
                        <img
                          src={orderDetails.item.image_url}
                          alt={orderDetails.item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl text-[#BE3979]">🎂</span>
                      )}
                    </div>

                    <div className="space-y-1 text-left">
                      <h4 className="text-base font-serif font-bold text-[#333333]">
                        {orderDetails.item.name}
                      </h4>

                      <p className="text-xs text-[#BE3979]/80 flex items-center gap-1">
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

                {/* LIVE STEP TIMELINE TRACKER */}
                <div className="relative my-10 px-2 sm:px-6">
                  <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-[#FCE0EB] rounded-full z-0" />

                  <div
                    className="absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-gradient-to-r from-[#E879A8] via-[#EC4899] to-[#BE3979] rounded-full z-0 transition-all duration-700"
                    style={{
                      width: `${Math.min(100, Math.max(0, ((currentStepIndex - 1) / 3) * 100))}%`,
                    }}
                  />

                  <div className="relative z-10 grid grid-cols-4 text-center">
                    {/* Step 1: Received */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex > 1
                            ? "border-[#BE3979] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_15px_rgba(190,57,121,0.2)]"
                            : currentStepIndex === 1
                              ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_15px_rgba(236,72,153,0.25)]"
                              : "border-[#E879A8]/20 bg-white text-[#BE3979]/40"
                        }`}
                      >
                        {currentStepIndex > 1 ? (
                          <span className="text-base font-bold text-[#BE3979]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">📞</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p
                          className={`text-xs font-bold ${currentStepIndex >= 1 ? "text-[#333333]" : "text-[#BE3979]/40"}`}
                        >
                          Received
                        </p>

                        <p className="text-[10px] text-[#333333]/50 hidden sm:block">
                          Sent via WhatsApp
                        </p>
                      </div>
                    </div>

                    {/* Step 2: Confirmed */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex > 2
                            ? "border-[#BE3979] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_15px_rgba(190,57,121,0.2)]"
                            : currentStepIndex === 2
                              ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_20px_rgba(236,72,153,0.3)] animate-pulse"
                              : "border-[#E879A8]/20 bg-white text-[#BE3979]/40"
                        }`}
                      >
                        {currentStepIndex >= 2 ? (
                          <span className="text-base font-bold text-[#BE3979]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">🛡️</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p
                          className={`text-xs font-bold ${currentStepIndex >= 2 ? "text-[#BE3979]" : "text-[#BE3979]/40"}`}
                        >
                          Confirmed
                        </p>

                        <p
                          className={`text-[10px] hidden sm:block ${currentStepIndex >= 2 ? "text-[#BE3979]/80 font-medium" : "text-[#BE3979]/40"}`}
                        >
                          Order approved
                        </p>
                      </div>
                    </div>

                    {/* Step 3: In Oven */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex > 3
                            ? "border-[#BE3979] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_15px_rgba(190,57,121,0.2)]"
                            : currentStepIndex === 3
                              ? "border-[#EC4899] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_25px_rgba(236,72,153,0.3)] scale-110"
                              : "border-[#E879A8]/20 bg-white text-[#BE3979]/40"
                        }`}
                      >
                        {currentStepIndex > 3 ? (
                          <span className="text-base font-bold text-[#BE3979]">
                            ✓
                          </span>
                        ) : (
                          <span
                            className={`text-base ${currentStepIndex === 3 ? "animate-bounce" : ""}`}
                          >
                            🔥
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p
                          className={`text-xs font-bold ${currentStepIndex >= 3 ? "text-[#BE3979]" : "text-[#BE3979]/40"}`}
                        >
                          In Oven
                        </p>

                        <p className="text-[10px] text-[#333333]/50 hidden sm:block">
                          Preparing to bake
                        </p>
                      </div>
                    </div>

                    {/* Step 4: Ready */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                          currentStepIndex === 4
                            ? "border-[#BE3979] bg-[#FCE0EB] text-[#BE3979] shadow-[0_0_25px_rgba(190,57,121,0.3)]"
                            : "border-[#E879A8]/20 bg-white text-[#BE3979]/40"
                        }`}
                      >
                        {currentStepIndex === 4 ? (
                          <span className="text-base font-bold text-[#BE3979]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-sm">🎁</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <p
                          className={`text-xs font-bold ${currentStepIndex === 4 ? "text-[#BE3979]" : "text-[#BE3979]/40"}`}
                        >
                          Ready
                        </p>

                        <p className="text-[10px] text-[#333333]/50 hidden sm:block">
                          Ready for you
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-[#E879A8]/20 text-center space-y-2">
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
                    className="text-xs font-bold text-[#BE3979] hover:text-[#EC4899] transition-colors inline-flex items-center gap-1.5"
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