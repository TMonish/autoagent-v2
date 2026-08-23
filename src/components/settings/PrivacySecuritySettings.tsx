"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export function PrivacySecuritySettings() {
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  const handleExportData = () => {
    toast.success("Data export coming soon!");
  };

  const handleSignOutAll = () => {
    toast.success("Signing out from all devices...");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">
          Privacy and Security
        </h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Manage your security settings and privacy preferences
        </p>
      </div>

      {/* Two Factor Authentication */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#1D1D1F] dark:text-white">
                Two Factor Authentication
              </h2>
              <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                Coming Soon
              </span>
            </div>
            <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
              Add extra security to your account with two-factor authentication
            </p>
          </div>
          <button
            disabled
            className="relative inline-flex h-8 w-14 cursor-not-allowed items-center rounded-full bg-[#D2D2D7] opacity-50 dark:bg-[#333333]"
          >
            <motion.div className="ml-1 h-6 w-6 rounded-full bg-white" />
          </button>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Active Sessions
        </h2>

        {/* Current Session Card */}
        <div className="mb-6 rounded-lg border border-[#D2D2D7] p-4 dark:border-[#333333]">
          <div className="mb-3 flex items-start justify-between">
            <div>
              <h3 className="font-medium text-[#1D1D1F] dark:text-white">
                Chrome on Windows
              </h3>
              <div className="mt-2 space-y-1 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
                <p>Location: New York, USA</p>
                <p>IP Address: 192.168.1.1</p>
                <p>Last active: Just now</p>
              </div>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
              <CheckCircle size={14} />
              Current
            </span>
          </div>
        </div>

        {/* Sign Out All Button */}
        <Button
          onClick={handleSignOutAll}
          variant="outline"
          className="w-full border-[#D2D2D7] text-[#1D1D1F] dark:border-[#333333] dark:text-white"
        >
          Sign Out All Devices
        </Button>
      </div>

      {/* Data Export */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <h2 className="mb-4 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Data Management
        </h2>
        <p className="mb-6 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
          Download a copy of your data in a portable format
        </p>
        <Button
          onClick={handleExportData}
          variant="outline"
          className="w-full border-[#D2D2D7] text-[#1D1D1F] dark:border-[#333333] dark:text-white"
        >
          Export All My Data
        </Button>
      </div>
    </div>
  );
}
