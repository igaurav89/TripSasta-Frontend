"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link href="/" className="text-2xl font-semibold tracking-tight">
          Trip<span className="apple-gradient">Sasta</span>
        </Link>

        <nav className="hidden gap-8 md:flex text-sm text-appleSub">
          <Link href="/">Home</Link>
          <Link href="/results">Trips</Link>
          <Link href="/booking">Hotels</Link>
          <Link href="/checkout">Checkout</Link>
        </nav>

        <button className="apple-btn px-6 py-3 text-sm font-medium">
          Book Now
        </button>

      </div>
    </header>
  );
}