
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Lock,
  User,
  ArrowLeft,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const route = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        route.refresh();
        route.push("/admin");
      } else {
        setError(data.message || "Invalid administrative credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Connection failure. Please verify your network.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FDF0F3] p-4">
      {/* Background Ambient Pink Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EC4899]/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#E879A8]/20 blur-[100px]" />

      {/* Main Login Card */}
      <div className="relative w-full max-w-md space-y-8 rounded-3xl border border-[#E879A8]/25 bg-white/85 p-8 text-[#333333] shadow-2xl shadow-pink-900/10 backdrop-blur-2xl sm:p-10">
        {/* Top Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E879A8]/25 bg-[#FCE0EB]/60 px-3 py-1.5 text-xs font-semibold text-[#BE3979] transition hover:bg-[#FCE0EB]"
          >
            <ArrowLeft size={14} />
            <span>Catalog</span>
          </Link>

          <div className="flex items-center gap-1.5 rounded-full border border-[#E879A8]/25 bg-[#FCE0EB]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#BE3979]">
            <ShieldCheck size={12} />
            <span>Talipu</span>
          </div>
        </div>

        {/* Header */}
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#333333] sm:text-3xl">
            Talipu Dashboard
          </h1>

          <p className="text-xs text-[#333333]/60 sm:text-sm">
            Sign in to manage the Talipu bakery catalog and orders.
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-center text-xs font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#BE3979]">
              Admin Username
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#E879A8]">
                <User size={16} />
              </span>

              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full rounded-2xl border border-[#E879A8]/30 bg-[#FDF0F3]/70 py-3.5 pl-11 pr-4 text-sm text-[#333333] shadow-inner outline-none transition placeholder:text-[#333333]/35 focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/15"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#BE3979]">
              Security Key / Password
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#E879A8]">
                <Lock size={16} />
              </span>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-2xl border border-[#E879A8]/30 bg-[#FDF0F3]/70 py-3.5 pl-11 pr-4 text-sm text-[#333333] shadow-inner outline-none transition placeholder:text-[#E879A8]/60 focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/15"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#BE3979] py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-xl hover:shadow-pink-500/25 active:scale-[0.99] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Verifying Session...</span>
              </>
            ) : (
              <span>Unlock Dashboard</span>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-[#E879A8]/20 pt-4 text-center">
          <p className="text-[11px] font-medium tracking-wide text-[#333333]/50">
            Powered by{" "}
            <span className="font-semibold text-[#BE3979]">
              ThunderProbuilds
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
