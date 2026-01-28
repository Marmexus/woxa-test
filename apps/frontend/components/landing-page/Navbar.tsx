"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "../Logo";
import { Button } from "../ui/button";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="flex items-center justify-between lg:grid lg:grid-cols-3 py-10 px-6 lg:py-11 lg:px-20">
        <Logo />

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center justify-center gap-8 font-medium">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/register">Register</Link>
        </div>

        {/* Desktop Login and Get started */}
        <div className="hidden lg:flex items-center justify-end gap-6">
          <Link
            href="/login"
            className="font-medium text-sm border border-primary rounded-md py-2 px-4 hover:bg-black/5"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="font-medium text-sm border border-primary rounded-md py-2 px-4 bg-primary text-white hover:bg-primary/90"
          >
            Get started
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center justify-end">
          <Button variant="ghost" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>
      </nav>

      {/* Full-screen mobile menu overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Menu content */}
          <div
            className="absolute inset-0 bg-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with logo and close button */}
            <div className="flex items-center justify-between py-10 px-6 ">
              <Logo />
              <Button
                variant="ghost"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Menu items */}
            <nav className="flex-1 flex flex-col items-center justify-center gap-6 p-6 overflow-y-auto text-center">
              <Link
                href="/"
                onClick={closeMenu}
                className="text-4xl font-bold py-2 hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href="/dashboard"
                onClick={closeMenu}
                className="text-4xl font-bold py-2 hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/portfolio"
                onClick={closeMenu}
                className="text-4xl font-bold py-2 hover:text-primary transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="/register"
                onClick={closeMenu}
                className="text-4xl font-bold py-2 hover:text-primary transition-colors"
              >
                Register
              </Link>
            </nav>

            {/* Footer with action buttons */}
            <div className="p-6 space-y-3">
              <Link
                href="/login"
                onClick={closeMenu}
                className="block w-full text-center font-medium text-sm border border-primary rounded-md py-3 px-4 hover:bg-black/5 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={closeMenu}
                className="block w-full text-center font-medium text-sm border border-primary rounded-md py-3 px-4 bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
