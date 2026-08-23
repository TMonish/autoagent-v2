"use client";

import { useState } from "react";
import { SettingsSidebar } from "@/components/settings/SettingsSidebar";
import { ProfileSettings } from "@/components/settings/ProfileSettings";
import { AppearanceSettings } from "@/components/settings/AppearanceSettings";
import { AgentPreferencesSettings } from "@/components/settings/AgentPreferencesSettings";
import { NotificationsSettings } from "@/components/settings/NotificationsSettings";
import { PrivacySecuritySettings } from "@/components/settings/PrivacySecuritySettings";
import { SubscriptionSettings } from "@/components/settings/SubscriptionSettings";
import { DangerZoneSettings } from "@/components/settings/DangerZoneSettings";

type SettingsSection =
  | "profile"
  | "appearance"
  | "agent"
  | "notifications"
  | "privacy"
  | "subscription"
  | "danger";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("profile");

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return <ProfileSettings />;
      case "appearance":
        return <AppearanceSettings />;
      case "agent":
        return <AgentPreferencesSettings />;
      case "notifications":
        return <NotificationsSettings />;
      case "privacy":
        return <PrivacySecuritySettings />;
      case "subscription":
        return <SubscriptionSettings />;
      case "danger":
        return <DangerZoneSettings />;
      default:
        return <ProfileSettings />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7] dark:bg-[#0A0A0A]">
      <div className="flex flex-1">
        <SettingsSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl p-8">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
