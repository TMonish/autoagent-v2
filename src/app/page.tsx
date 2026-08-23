"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Microscope, Brain, FileText } from "lucide-react";
import { Footer } from "@/components/Footer";

const features = [
  {
    icon: Microscope,
    title: "Autonomous Research",
    description:
      "Automatically gathers and verifies information from multiple trusted sources across the web.",
  },
  {
    icon: Brain,
    title: "Smart Analysis",
    description:
      "AI-powered analysis that identifies patterns, trends, and key insights from complex data.",
  },
  {
    icon: FileText,
    title: "Instant Reports",
    description:
      "Generate polished, citation-backed research reports in seconds, ready to share.",
  },
];

const stats = [
  { value: "500+", label: "Tasks" },
  { value: "98%", label: "Accuracy" },
  { value: "30s", label: "Response" },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const { data: session } = useSession();
  const router = useRouter();

  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim()) {
      // Redirect to dashboard with query as state
      router.push(`/dashboard?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <>
      <section className="bg-[#F5F5F7] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 dark:bg-[#0A0A0A]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span className="rounded-full bg-[#0071E3]/10 px-4 py-1.5 text-sm font-medium text-[#0071E3]">
            AI Research Assistant
          </span>

          <h1 className="mt-8 text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white sm:text-[54px] sm:leading-[1.1]">
            Research anything.
          </h1>
          <h2 className="text-4xl font-bold tracking-tight text-[#0071E3] sm:text-[54px] sm:leading-[1.1]">
            Instantly.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6E6E73] dark:text-[#a0a0a0] sm:text-lg">
            AutoAgent autonomously researches, analyzes and delivers complete
            reports in 30 seconds. No manual effort needed.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            {!session && (
              <Link href="/register" className="btn-black px-8 py-3.5 text-base">
                Start for free
              </Link>
            )}
            <Link
              href="/#features"
              className="link-blue text-base font-medium"
            >
              See how it works →
            </Link>
          </div>

          <div className="mt-10 w-full max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6E6E73] pointer-events-none z-10" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchSubmit}
                placeholder="Try: Discover the future of artificial intelligence..."
                className="apple-input h-14 pl-12 pr-4 text-base"
                style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="bg-white px-4 py-20 sm:px-6 lg:px-8 dark:bg-[#0A0A0A]">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="apple-card apple-card-hover p-8"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F5F7] dark:bg-[#2a2a2a]">
                <feature.icon className="h-5 w-5 text-[#1D1D1F] dark:text-white" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6E6E73] dark:text-[#a0a0a0]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        className="bg-[#F5F5F7] px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#0A0A0A]"
      >
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-10 sm:gap-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="sr-only">
        About AutoAgent
      </section>

      <Footer />
    </>
  );
}
