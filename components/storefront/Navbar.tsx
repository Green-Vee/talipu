"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Cake, ShoppingBag, Package, Info, Home } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "About", href: "/about", icon: Info },
    { label: "Our Menu", href: "/#products", icon: Cake },
    { label: "Track Order", href: "/track", icon: Package },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-xl border-b border-[#E879A8]/20 shadow-sm">
      <div className="max-w-7xl mx-auto h-[76px] px-5 sm:px-8 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3">
          <img
            src="/Talipu.jpeg"
            alt="Talipu Bakery"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="flex flex-col">
            <span className="text-[27px] font-extrabold tracking-tight text-[#BE3979] leading-none">
              Talipu
            </span>
            <span className="text-[9px] tracking-[0.12em] text-[#333333]/65 mt-1">
              MORE THAN JUST A BAKERY
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-[#333333]/75 hover:text-[#BE3979] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ORDER BUTTON */}
        <a
          href="https://wa.me/265880808334?text=Hi%20Talipu!%20I%20want%20to%20order"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#EC4899] to-[#BE3979] text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 hover:-translate-y-0.5 transition-all"
        >
          <ShoppingBag size={17} />
          Order Now
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[#FCE0EB] text-[#BE3979]"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-[#E879A8]/20 shadow-xl px-5 py-5 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center gap-3 p-3 rounded-xl text-[#333333] font-semibold hover:bg-[#FCE0EB] hover:text-[#BE3979] transition-colors"
              >
                <Icon size={19} />
                {link.label}
              </Link>
            );
          })}

          <a
            href="https://wa.me/265880808334?text=Hi%20Talipu!%20I%20want%20to%20order"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC4899] to-[#BE3979] text-white p-3 rounded-xl font-bold mt-3"
          >
            <ShoppingBag size={18} />
            Order Now
          </a>
        </div>
      )}
    </nav>
  );
}