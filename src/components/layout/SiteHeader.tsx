"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass shadow-lg" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
          BlogVerse
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/posts" className="text-dark-100 hover:text-white transition">Posts</Link>
          <Link href="/categories" className="text-dark-100 hover:text-white transition">Categories</Link>
          <Link href="/about" className="text-dark-100 hover:text-white transition">About</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-dark-100 hover:text-white transition">Sign in</Link>
          <Link href="/(protected)/dashboard" className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
