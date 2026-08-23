"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import toast from "react-hot-toast";
import { applyDarkMode, saveDarkMode, THEME_STORAGE_KEY } from "@/lib/theme";

type FontSize = "small" | "medium" | "large";
type Language = "en" | "tamil" | "hindi";

export function AppearanceSettings() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>("medium");
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) {
      const { darkMode, fontSize: size, language: lang } = JSON.parse(saved);
      setIsDarkMode(darkMode === true);
      setFontSize(size || "medium");
      setLanguage(lang || "en");
      applyDarkMode(darkMode === true);
    } else {
      applyDarkMode(false);
    }
  }, []);

  const handleDarkModeToggle = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    applyDarkMode(newMode);
    saveDarkMode(newMode);
    toast.success(newMode ? "Dark mode enabled" : "Light mode enabled");
  };

  const handleFontSizeChange = (size: FontSize) => {
    setFontSize(size);
    document.documentElement.style.fontSize =
      size === "small" ? "14px" : size === "large" ? "18px" : "16px";

    // Save to localStorage
    const settings = localStorage.getItem(THEME_STORAGE_KEY);
    const current = settings ? JSON.parse(settings) : {};
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ ...current, fontSize: size })
    );
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);

    // Save to localStorage
    const settings = localStorage.getItem(THEME_STORAGE_KEY);
    const current = settings ? JSON.parse(settings) : {};
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ ...current, language: lang })
    );

    toast.success(`Language changed to ${lang === "en" ? "English" : lang}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">Appearance</h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Customize how AutoAgent looks for you
        </p>
      </div>

      {/* Dark Mode Toggle */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#1D1D1F] dark:text-white">
              Dark Mode
            </h2>
            <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
              Switch between light and dark theme
            </p>
          </div>
          <button
            onClick={handleDarkModeToggle}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              isDarkMode ? "bg-black dark:bg-white" : "bg-[#D2D2D7] dark:bg-[#333333]"
            }`}
          >
            <motion.div
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                isDarkMode
                  ? "ml-7 bg-white text-black dark:bg-black dark:text-white"
                  : "ml-1 bg-white text-black"
              }`}
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
            </motion.div>
          </button>
        </div>
      </div>

      {/* Font Size */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Font Size
        </h2>
        <div className="space-y-3">
          {(["small", "medium", "large"] as const).map((size) => (
            <label
              key={size}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-3 hover:bg-[#F5F5F7] dark:hover:bg-[#333333]"
            >
              <input
                type="radio"
                name="fontSize"
                value={size}
                checked={fontSize === size}
                onChange={() => handleFontSizeChange(size)}
                className="h-4 w-4 cursor-pointer"
              />
              <span className="flex-1 text-sm font-medium text-[#1D1D1F] dark:text-white">
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </span>
              <span
                className="text-[#6E6E73] dark:text-[#a0a0a0]"
                style={{
                  fontSize:
                    size === "small" ? "12px" : size === "large" ? "16px" : "14px",
                }}
              >
                Sample text
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Language
        </h2>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value as Language)}
          className="w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
        >
          <option value="en">English</option>
          <option value="tamil">Tamil</option>
          <option value="hindi">Hindi</option>
        </select>
      </div>
    </div>
  );
}
