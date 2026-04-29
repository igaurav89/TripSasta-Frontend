"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F5F7] flex items-center justify-center px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-white/5 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/5 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-md rounded-[34px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
      >
        {/* Logo */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold">
            Trip<span className="text-white/50">Sasta</span>
          </h1>

          <p className="mt-3 text-white/50">
            Create your account and start planning.
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-white py-4 font-medium text-black transition hover:scale-[1.02]"
          >
            Create Account →
          </button>

        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3 text-sm text-white/30">
          <div className="h-px flex-1 bg-white/10"></div>
          OR
          <div className="h-px flex-1 bg-white/10"></div>
        </div>

        {/* Google */}
        <button className="w-full rounded-full border border-white/10 py-4 transition hover:bg-white/10">
          Continue with Google
        </button>

        {/* Login */}
        <p className="mt-6 text-center text-sm text-white/50">
          Already have an account?{" "}
          <Link href="/login" className="text-white hover:underline">
            Login
          </Link>
        </p>

        {/* Home */}
        <Link
          href="/"
          className="mt-5 block text-center text-sm text-white/40 hover:text-white"
        >
          ← Back Home
        </Link>
      </motion.div>
    </main>
  );
}