"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

interface AgentPreferences {
  researchType: string;
  outputFormat: string;
  depthLevel: string;
  autoSave: boolean;
}

export function AgentPreferencesSettings() {
  const [preferences, setPreferences] = useState<AgentPreferences>({
    researchType: "deep",
    outputFormat: "detailed",
    depthLevel: "standard",
    autoSave: false,
  });

  useEffect(() => {
    // Load preferences from localStorage
    const saved = localStorage.getItem("agent-preferences");
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const handleChange = (field: keyof AgentPreferences, value: string | boolean) => {
    const updated = { ...preferences, [field]: value };
    setPreferences(updated);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("agent-preferences", JSON.stringify(preferences));
    toast.success("Agent preferences saved successfully");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">
          Agent Preferences
        </h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Configure how AutoAgent performs research
        </p>
      </div>

      {/* Default Research Type */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
          Default Research Type
        </label>
        <select
          value={preferences.researchType}
          onChange={(e) => handleChange("researchType", e.target.value)}
          className="mt-3 w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
        >
          <option value="deep">Deep Research</option>
          <option value="market">Market Analysis</option>
          <option value="news">Latest News and Trends</option>
          <option value="problem">Problem Solving</option>
          <option value="summary">Summary and Overview</option>
        </select>
      </div>

      {/* Default Output Format */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
          Default Output Format
        </label>
        <select
          value={preferences.outputFormat}
          onChange={(e) => handleChange("outputFormat", e.target.value)}
          className="mt-3 w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
        >
          <option value="detailed">Detailed Report</option>
          <option value="bullet">Bullet Points</option>
          <option value="brief">Executive Brief</option>
          <option value="step">Step by Step Guide</option>
        </select>
      </div>

      {/* Default Depth Level */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
          Default Depth Level
        </label>
        <select
          value={preferences.depthLevel}
          onChange={(e) => handleChange("depthLevel", e.target.value)}
          className="mt-3 w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
        >
          <option value="quick">Quick</option>
          <option value="standard">Standard</option>
          <option value="deep">Deep Dive</option>
        </select>
      </div>

      {/* Auto Save Toggle */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-[#1D1D1F] dark:text-white">
              Auto Save Reports
            </h2>
            <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
              Automatically save all generated reports
            </p>
          </div>
          <button
            onClick={() => handleChange("autoSave", !preferences.autoSave)}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              preferences.autoSave
                ? "bg-black dark:bg-white"
                : "bg-[#D2D2D7] dark:bg-[#333333]"
            }`}
          >
            <motion.div
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                preferences.autoSave
                  ? "ml-7 bg-white dark:bg-black"
                  : "ml-1 bg-white"
              }`}
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>
      </div>

      {/* Save Button */}
      <Button
        onClick={handleSavePreferences}
        className="w-full bg-black text-white hover:bg-[#1D1D1F] dark:bg-white dark:text-black dark:hover:bg-[#F5F5F7]"
      >
        Save Preferences
      </Button>
    </div>
  );
}
