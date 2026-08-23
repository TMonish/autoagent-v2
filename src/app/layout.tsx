import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AutoAgent — AI Research Assistant",
  description:
    "AutoAgent autonomously researches, analyzes and delivers complete reports in 30 seconds.",
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('appearance-settings');
    if (saved) {
      var darkMode = JSON.parse(saved).darkMode;
      if (darkMode) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            const theme = localStorage.getItem('theme');
            if (theme === 'dark') {
              document.documentElement.classList.add('dark');
            }
          `
        }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F5F5F7] text-[#1D1D1F] font-sans dark:bg-[#0A0A0A] dark:text-white">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
