"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

interface NotificationSettings {
  emailNotifications: boolean;
  taskCompletion: boolean;
  weeklySummary: boolean;
  productUpdates: boolean;
}

export function NotificationsSettings() {
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    taskCompletion: true,
    weeklySummary: false,
    productUpdates: false,
  });

  useEffect(() => {
    // Load preferences from localStorage
    const saved = localStorage.getItem("notification-settings");
    if (saved) {
      setNotifications(JSON.parse(saved));
    }
  }, []);

  const handleToggle = (key: keyof NotificationSettings) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    localStorage.setItem("notification-settings", JSON.stringify(notifications));
    toast.success("Notification preferences saved");
  };

  const notificationItems = [
    {
      key: "emailNotifications" as const,
      label: "Email Notifications",
      description: "Receive updates via email",
    },
    {
      key: "taskCompletion" as const,
      label: "Task Completion Alerts",
      description: "Get notified when agent completes",
    },
    {
      key: "weeklySummary" as const,
      label: "Weekly Summary",
      description: "Receive weekly usage summary",
    },
    {
      key: "productUpdates" as const,
      label: "Product Updates",
      description: "News about AutoAgent features",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">
          Notifications
        </h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Control how you receive notifications
        </p>
      </div>

      {/* Notification Items */}
      <div className="space-y-4">
        {notificationItems.map((item) => (
          <div
            key={item.key}
            className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-[#1D1D1F] dark:text-white">
                  {item.label}
                </h3>
                <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
                  {item.description}
                </p>
              </div>
              <button
                onClick={() => handleToggle(item.key)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  notifications[item.key]
                    ? "bg-black dark:bg-white"
                    : "bg-[#D2D2D7] dark:bg-[#333333]"
                }`}
              >
                <motion.div
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    notifications[item.key]
                      ? "ml-7 bg-white dark:bg-black"
                      : "ml-1 bg-white"
                  }`}
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        className="w-full bg-black text-white hover:bg-[#1D1D1F] dark:bg-white dark:text-black dark:hover:bg-[#F5F5F7]"
      >
        Save Preferences
      </Button>
    </div>
  );
}
