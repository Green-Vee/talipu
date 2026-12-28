"use client";

export default function HowItWorks() {
  const steps = [
    {
      num: "1",
      title: "Select",
      desc: "Choose from our curated menu or signature pieces.",
    },
    {
      num: "2",
      title: "Customize",
      desc: "Add bespoke details, flavors, and personal note.",
    },
    {
      num: "3",
      title: "Schedule",
      desc: "Pick your date and delivery window.",
    },
    {
      num: "4",
      title: "Delivered",
      desc: "Cold-pack delivered fresh to your door.",
    },
  ];

  return (
    <section className="py-20 px-6 border-t border-[#E879A8]/20 bg-[#FDF0F3]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#BE3979] font-bold">
            Process
          </span>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#333333]">
            How It Works — Ordering Flow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div
              key={item.num}
              className="bg-white border border-[#E879A8]/25 rounded-2xl p-6 space-y-3 relative group hover:border-[#EC4899] hover:shadow-lg hover:shadow-[#EC4899]/10 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-[#FCE0EB] border border-[#E879A8]/40 text-[#BE3979] font-serif font-bold flex items-center justify-center shadow-sm group-hover:bg-[#EC4899] group-hover:text-white transition-colors duration-300">
                {item.num}
              </div>

              <h3 className="text-base font-serif font-bold text-[#333333]">
                {item.title}
              </h3>

              <p className="text-xs text-[#333333]/70 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}