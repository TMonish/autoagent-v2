"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export function SubscriptionSettings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">
          Subscription
        </h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Manage your subscription and billing
        </p>
      </div>

      {/* Current Plan */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Current Plan
        </h2>

        <div className="mb-6 rounded-lg bg-[#F5F5F7] p-6 dark:bg-[#1a1a1a]">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">
                Free Plan
              </h3>
              <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
                Next billing date: N/A
              </p>
            </div>
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Active
            </span>
          </div>

          {/* Features */}
          <div className="mt-6 space-y-2">
            <h4 className="mb-3 font-medium text-[#1D1D1F] dark:text-white">
              Included Features:
            </h4>
            <div className="space-y-2">
              {["5 research tasks per month", "Basic AI research", "Email support"].map(
                (feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-600" />
                    <span className="text-sm text-[#1D1D1F] dark:text-white">
                      {feature}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Upgrade Button */}
        <Link href="/pricing">
          <Button className="w-full bg-black text-white hover:bg-[#1D1D1F] dark:bg-white dark:text-black dark:hover:bg-[#F5F5F7]">
            Upgrade to Pro
          </Button>
        </Link>
      </div>

      {/* Usage Stats */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Usage This Month
        </h2>

        <div className="space-y-4">
          {/* Tasks Used */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-[#1D1D1F] dark:text-white">
                Tasks Used
              </span>
              <span className="text-sm text-[#6E6E73] dark:text-[#a0a0a0]">3 / 5</span>
            </div>
            <div className="h-2 rounded-full bg-[#D2D2D7] dark:bg-[#333333]">
              <div
                className="h-2 rounded-full bg-black dark:bg-white"
                style={{ width: "60%" }}
              />
            </div>
          </div>

          {/* Remaining */}
          <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              You have <strong>2 tasks</strong> remaining this month. Upgrade to Pro for
              unlimited research tasks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
