"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { applyDarkMode, getSavedDarkMode } from "@/lib/theme";

function ThemeInitializer() {
  useEffect(() => {
    applyDarkMode(getSavedDarkMode());
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeInitializer />
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "dark:!bg-[#1a1a1a] dark:!text-white dark:!border-[#333333]",
          style: {
            background: "#FFFFFF",
            color: "#1D1D1F",
            border: "1px solid #D2D2D7",
            boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
            borderRadius: "12px",
          },
        }}
      />
    </SessionProvider>
  );
}
