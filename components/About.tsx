// app/about/page.tsx

export default function About() {
  return (
    <div className="bg-[#FDF0F3] min-h-screen pt-24">
      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* PAGE HEADING */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#BE3979] mb-3">
            Get to Know Us
          </p>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#333333]">
            Our Story
          </h1>

          <p className="text-sm text-[#333333]/65 mt-4 max-w-xl mx-auto">
            A family, a passion for baking, and a little sweetness in every occasion.
          </p>
        </div>

        {/* STORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="overflow-hidden rounded-3xl border border-[#E879A8]/20 shadow-xl shadow-pink-500/10">
            <img
              src="/Talipu.jpeg"
              alt="The Talipu Bakery family"
              className="w-full h-[320px] md:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#BE3979] mb-3">
              More Than a Bakery
            </p>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#333333] mb-5">
              TALIPU is Family.
            </h2>

            <p className="text-[#333333]/80 leading-relaxed mb-5">
              TALIPU is more than a bakery. It&apos;s Alick, Tapiwa, Praise, and
              Uchizi — four names, one heart. We started in Lilongwe with a
              simple belief: every cake should feel like home.
            </p>

            <p className="text-[#333333]/80 leading-relaxed mb-5">
              When you order from us, you&apos;re not just buying a cake —
              you&apos;re keeping a Malawian family dream alive. From our hands
              to your table, every bite is made with love.
            </p>

            <p className="text-[#BE3979] font-semibold leading-relaxed">
              Zikomo kwambiri — thank you for being part of our story.
            </p>
          </div>
        </div>

        {/* OUR PROMISE */}
        <div className="mt-20 bg-white rounded-3xl border border-[#E879A8]/20 shadow-lg shadow-pink-500/5 px-7 py-10 sm:px-12 text-center">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#BE3979] mb-3">
            What We Stand For
          </p>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#333333] mb-5">
            Our Promise
          </h3>

          <p className="text-[#333333]/75 leading-relaxed max-w-2xl mx-auto">
            Premium ingredients, traditional Malawi flavours, and a whole lot
            of love in every bite. We&apos;re not just baking cakes — we&apos;re
            baking memories.
          </p>
        </div>

      </div>
    </div>
  );
}