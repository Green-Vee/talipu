"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "Collections", href: "#menu-collection" },
  { label: "Menu", href: "#menu-collection" },
  { label: "Bespoke", href: "#bespoke" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        id="top"
        className="relative mx-auto max-w-7xl rounded-2xl border border-white/80 bg-white/85 shadow-[0_8px_35px_rgba(236,72,153,0.10)] backdrop-blur-2xl transition-all duration-500 hover:shadow-[0_12px_45px_rgba(236,72,153,0.16)]"
      >
        <div className="flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* BRAND */}
          <a
            href="#top"
            onClick={closeMenu}
            className="group flex items-center gap-3"
            aria-label="Talipu home"
          >
            <div className="relative flex h-10 w-10 items-center justify-center">
              <div className="absolute inset-0 rotate-45 rounded-xl bg-gradient-to-br from-pink-300 via-pink-500 to-pink-700 shadow-[0_5px_15px_rgba(236,72,153,0.3)] transition-transform duration-500 group-hover:rotate-[135deg] group-hover:scale-110" />

              <div className="absolute inset-[3px] rotate-45 rounded-[9px] border border-white/50" />

              <span className="relative z-10 font-serif text-lg font-bold text-white">
                T
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-sm font-bold tracking-[0.22em] text-[#333333] transition-colors group-hover:text-pink-600 sm:text-base">
                TALIPU
              </span>

              <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-pink-500">
                Luxury Bakery
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative py-2 text-[11px] font-medium tracking-wider text-gray-600 transition-colors duration-300 hover:text-pink-600"
              >
                {item.label}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-pink-400 to-pink-600 transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* DESKTOP ACTION */}
          <div className="hidden items-center lg:flex">
            <a
              href="#menu-collection"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 px-5 py-2.5 text-[11px] font-semibold tracking-wide text-white shadow-[0_5px_15px_rgba(236,72,153,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_9px_24px_rgba(236,72,153,0.35)] active:translate-y-0"
            >
              Explore Menu
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-pink-100 bg-pink-50 text-pink-600 transition-all duration-300 hover:scale-105 hover:bg-pink-100 active:scale-95 lg:hidden"
          >
            <Menu
              size={21}
              className={`absolute transition-all duration-300 ${
                isOpen
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />

            <X
              size={21}
              className={`absolute transition-all duration-300 ${
                isOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </button>
        </div>

        {/* COMPACT MOBILE DROPDOWN */}
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`absolute right-3 top-[calc(100%+10px)] w-[260px] max-w-[calc(100vw-24px)] origin-top-right rounded-2xl border border-pink-100/80 bg-white/95 p-2 shadow-[0_15px_50px_rgba(190,24,93,0.16)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            isOpen
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-3 scale-95 opacity-0 pointer-events-none"
          }`}
        >
          

          <div className="space-y-1">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                style={{
                  transitionDelay: isOpen
                    ? `${index * 45}ms`
                    : "0ms",
                }}
                className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-pink-50 hover:pl-5 hover:text-pink-600 ${
                  isOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-3 opacity-0"
                }`}
              >
                {item.label}

                <ArrowUpRight
                  size={15}
                  className="text-pink-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pink-600"
                />
              </a>
            ))}
          </div>

          <div className="mt-2 border-t border-pink-100 p-2">
            <a
              href="#menu-collection"
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:shadow-xl hover:shadow-pink-300/60 active:scale-[0.98]"
            >
              Explore Our Menu
              <ArrowUpRight size={16} />
            </a>
          </div>

         
        </div>
      </nav>
    </header>
  );
}