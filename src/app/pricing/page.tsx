"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { ArrowLeft, Check, ChevronDown } from "lucide-react"
import { motion, Variants } from "framer-motion"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"

interface Plan {
  id: string
  name: string
  monthlyPrice: number
  features: string[]
  highlighted: boolean
  badge?: string
}

interface FAQItem {
  question: string
  answer: string
}

const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    features: [
      "5 research tasks per day",
      "Basic report format",
      "Task history (7 days)",
      "Email support",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 499,
    features: [
      "Unlimited research tasks",
      "Real-time web search",
      "Voice input",
      "PDF download",
      "Full task history",
      "Visual charts in reports",
      "Priority processing",
      "Email + Chat support",
    ],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 2999,
    features: [
      "Everything in Pro",
      "Multi-agent pipeline",
      "Team collaboration (10 members)",
      "Custom AI model",
      "API access",
      "Dedicated support",
      "Custom branding",
      "SLA guarantee",
    ],
    highlighted: false,
  },
]

const faqItems: FAQItem[] = [
  {
    question: "Can I change my plan anytime?",
    answer:
      "Yes, you can upgrade or downgrade your plan anytime. Changes take effect at the start of your next billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, all plans come with a 14-day free trial. No credit card required to start.",
  },
  {
    question: "What happens if I exceed my daily limit?",
    answer:
      "On the Free plan, you can't create more tasks after reaching your daily limit. Upgrade to Pro for unlimited tasks.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 30-day money-back guarantee if you're not satisfied with our service.",
  },
]

export default function PricingPage() {
  const { data: session } = useSession()
  const [isAnnual, setIsAnnual] = useState(false)
  const [currentPlan, setCurrentPlan] = useState<string>("free")
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch current user plan
  useEffect(() => {
    const fetchUserPlan = async () => {
      if (!session?.user?.email) {
        setLoading(false)
        return
      }

      try {
        const { data } = await supabase
          .from("users")
          .select("plan")
          .eq("email", session.user.email)
          .single()

        if (data?.plan) {
          setCurrentPlan(data.plan.toLowerCase())
        }
      } catch (error) {
        console.error("Error fetching user plan:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserPlan()
  }, [session?.user?.email])

  const getPrice = (monthlyPrice: number) => {
    if (isAnnual) {
      return Math.floor(monthlyPrice * 12 * 0.8) // 20% discount for annual
    }
    return monthlyPrice
  }

  const getDisplayPrice = (monthlyPrice: number) => {
    if (isAnnual) {
      return Math.floor(monthlyPrice * 12 * 0.8)
    }
    return monthlyPrice
  }

  const handleUpgrade = (planId: string) => {
    if (planId === currentPlan) {
      toast.success("You're already on this plan!")
      return
    }
    toast.success("Coming Soon! 🚀", {
      icon: "✨",
    })
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#D2D2D7] dark:border-[#333333] bg-white dark:bg-[#1a1a1a] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link href="/">
            <button className="p-2 hover:bg-[#F5F5F7] rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-[#6E6E73] dark:text-gray-400" />
            </button>
          </Link>
          <h1 className="text-2xl font-semibold text-[#1D1D1F] dark:text-white">Pricing</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1D1D1F] dark:text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-[#6E6E73] dark:text-gray-400 mb-8">
            Choose the plan that works for you
          </p>

          {/* Annual/Monthly Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium ${
                !isAnnual ? "text-[#1D1D1F] dark:text-white" : "text-[#6E6E73] dark:text-gray-400"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isAnnual ? "bg-[#1D1D1F] dark:bg-white" : "bg-[#D2D2D7]"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isAnnual ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                isAnnual ? "text-[#1D1D1F] dark:text-white" : "text-[#6E6E73] dark:text-gray-400"
              }`}
            >
              Annual
              {isAnnual && (
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                  Save 20%
                </span>
              )}
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={cardVariants}
              className={`relative rounded-3xl transition-all ${
                plan.highlighted
                  ? "bg-white dark:bg-[#1a1a1a] border-2 border-[#1D1D1F] md:scale-105 shadow-2xl"
                  : "bg-white dark:bg-[#1a1a1a] border border-[#D2D2D7] dark:border-[#333333] shadow-lg"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Current Plan Badge */}
              {currentPlan === plan.id && (
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                    Current Plan
                  </span>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-5xl font-bold text-[#1D1D1F] dark:text-white">
                    {plan.monthlyPrice === 0 ? "₹0" : `₹${getDisplayPrice(plan.monthlyPrice).toLocaleString()}`}
                  </span>
                  <span className="text-[#6E6E73] dark:text-gray-400 ml-2">
                    {isAnnual ? "/year" : "/month"}
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  className={`w-full py-3 px-4 rounded-xl font-semibold transition-all mb-8 ${
                    currentPlan === plan.id
                      ? "bg-[#F5F5F7] text-[#6E6E73] dark:text-gray-400 cursor-default"
                      : plan.highlighted
                      ? "bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] hover:bg-[#424245] dark:hover:bg-gray-200"
                      : "border-2 border-[#1D1D1F] text-[#1D1D1F] dark:text-white hover:bg-[#F5F5F7]"
                  }`}
                >
                  {currentPlan === plan.id
                    ? "Current Plan"
                    : plan.id === "enterprise"
                    ? "Contact Sales"
                    : `${plan.id === "free" ? "Get" : "Upgrade to"} ${plan.name}`}
                </button>

                {/* Free Trial Banner */}
                <p className="text-center text-sm text-[#6E6E73] dark:text-gray-400 mb-8 pb-8 border-b border-[#D2D2D7] dark:border-[#333333]">
                  14-day free trial included
                </p>

                {/* Features */}
                <div className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-[#1D1D1F] dark:text-white text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Free Trial Banner */}
        <motion.div
          className="bg-white dark:bg-[#1a1a1a] border border-[#D2D2D7] dark:border-[#333333] rounded-2xl p-6 sm:p-8 text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-lg text-[#1D1D1F] dark:text-white">
            ✨ All plans include a <span className="font-semibold">14-day free trial</span>. No credit card required.
          </p>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h3 className="text-3xl font-bold text-[#1D1D1F] dark:text-white mb-8 text-center">
            Frequently Asked Questions
          </h3>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#1a1a1a] border border-[#D2D2D7] dark:border-[#333333] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedFAQ(expandedFAQ === index ? null : index)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#F5F5F7] dark:hover:bg-[#2a2a2a] transition-colors"
                >
                  <span className="text-left font-semibold text-[#1D1D1F] dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6E6E73] dark:text-gray-400 transition-transform ${
                      expandedFAQ === index ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-[#D2D2D7] dark:border-[#333333] px-6 py-4 bg-[#F5F5F7] dark:bg-[#2a2a2a]"
                  >
                    <p className="text-[#6E6E73] dark:text-gray-400">{item.answer}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <p className="text-[#6E6E73] dark:text-gray-400 mb-4">
            Need help choosing a plan?
          </p>
          <a
            href="mailto:support@autoagent.com"
            className="inline-block px-6 py-3 bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] rounded-xl font-semibold hover:bg-[#424245] transition-colors"
          >
            Contact Us
          </a>
        </motion.div>
      </main>
    </div>
  )
}
