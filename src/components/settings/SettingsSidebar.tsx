"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  Zap,
  Bell,
  Lock,
  CreditCard,
  AlertTriangle,
  Menu,
  X,
} from "lucide-react";

type SettingsSection =
  | "profile"
  | "appearance"
  | "agent"
  | "notifications"
  | "privacy"
  | "subscription"
  | "danger";

interface MenuItem {
  id: SettingsSection;
  label: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  { id: "profile", label: "Profile", icon: <User size={18} /> },
  { id: "appearance", label: "Appearance", icon: <Palette size={18} /> },
  { id: "agent", label: "Agent Preferences", icon: <Zap size={18} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
  { id: "privacy", label: "Privacy and Security", icon: <Lock size={18} /> },
  { id: "subscription", label: "Subscription", icon: <CreditCard size={18} /> },
  { id: "danger", label: "Danger Zone", icon: <AlertTriangle size={18} /> },
];

interface SettingsSidebarProps {
  activeSection: SettingsSection;
  onSectionChange: (section: SettingsSection) => void;
}

export function SettingsSidebar({ activeSection, onSectionChange }: SettingsSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectSection = (section: SettingsSection) => {
    onSectionChange(section);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-4 top-20 z-40 rounded-lg bg-white p-2 shadow-md dark:bg-[#2a2a2a] md:hidden"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -320, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-[#D2D2D7] bg-white dark:border-[#333333] dark:bg-[#1a1a1a] md:relative md:top-0 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } z-30 transition-transform md:translate-x-0`}
        style={{ boxShadow: "2px 0 12px rgba(0, 0, 0, 0.04)" }}
      >
        <nav className="space-y-1 px-4 py-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectSection(item.id)}
              className={`relative flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                activeSection === item.id
                  ? "bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#2a2a2a] dark:text-white"
                  : "text-[#6E6E73] hover:bg-[#F5F5F7] dark:text-[#a0a0a0] dark:hover:bg-[#2a2a2a]"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </motion.aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
