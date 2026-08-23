"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Bell,
  User,
  Settings,
  LogOut,
} from "lucide-react";

const centerLinksGuest = [
  { href: "/history", label: "History" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

const centerLinksAuth = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/history", label: "History" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const initials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-[#D2D2D7] bg-white/80 backdrop-blur-md transition-shadow duration-200 dark:border-[#333333] dark:bg-[#0A0A0A]/80 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-white sm:text-xl"
        >
          AutoAgent
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {(session ? centerLinksAuth : centerLinksGuest).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors dark:hover:text-white ${pathname === link.href ? "text-[#1D1D1F] dark:text-white" : "text-[#6E6E73] dark:text-[#a0a0a0] hover:text-[#1D1D1F]"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {status === "loading" ? (
            <div className="h-9 w-24 animate-pulse rounded-xl bg-[#F5F5F7] dark:bg-[#333333]" />
          ) : session ? (
            <>
              <button
                type="button"
                className="rounded-full p-2 text-[#6E6E73] transition-colors hover:bg-[#F5F5F7] hover:text-[#1D1D1F] dark:text-[#a0a0a0] dark:hover:bg-[#333333] dark:hover:text-white"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1D1D1F] text-xs font-semibold text-white transition-shadow hover:shadow-md dark:bg-white dark:text-black"
                  aria-label="User menu"
                >
                  {initials}
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-[#D2D2D7] bg-white dark:border-[#333333] dark:bg-[#1a1a1a]"
                      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}
                    >
                      <Link
                        href="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:text-white dark:hover:bg-[#333333]"
                      >
                        <User className="h-4 w-4 text-[#6E6E73] dark:text-[#a0a0a0]" />
                        Profile
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:text-white dark:hover:bg-[#333333]"
                      >
                        <Settings className="h-4 w-4 text-[#6E6E73] dark:text-[#a0a0a0]" />
                        Settings
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[#FF3B30] transition-colors hover:bg-[#F5F5F7] dark:hover:bg-[#333333]"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="btn-outline-black px-4 py-2"
              >
                Log in
              </Link>
              <Link href="/register" className="btn-black px-4 py-2 text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[#1D1D1F] dark:text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#D2D2D7] dark:border-[#333333] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {(session ? centerLinksAuth : centerLinksGuest).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm hover:bg-[#F5F5F7] dark:hover:bg-[#333333] ${pathname === link.href ? "text-[#1D1D1F] dark:text-white" : "text-[#6E6E73] dark:text-[#a0a0a0]"}`}
                >
                  {link.label}
                </Link>
              ))}
              {session ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-[#1D1D1F] hover:bg-[#F5F5F7] dark:text-white dark:hover:bg-[#333333]"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="rounded-lg px-3 py-2.5 text-left text-sm text-[#FF3B30] hover:bg-[#F5F5F7] dark:hover:bg-[#333333]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="mt-2 flex flex-col gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-outline-black py-2.5 text-center text-sm"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-black py-2.5 text-center text-sm"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
