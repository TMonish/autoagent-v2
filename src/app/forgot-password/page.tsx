"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { AuthCard } from "@/components/AuthCard";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSent(true);
      toast.success("Reset link sent to your email!");
    } catch {
      toast.error("Failed to send reset link");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#F5F5F7] px-4 py-12">
      <AuthCard>
        <div className="mb-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#1D1D1F]"
          >
            AutoAgent
          </Link>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Reset your password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
            Enter the email associated with your account and we&apos;ll send
            you a link to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F5F7]">
              <Mail className="h-6 w-6 text-[#0071E3]" />
            </div>
            <p className="text-sm text-[#6E6E73]">
              Check your inbox at{" "}
              <span className="font-medium text-[#1D1D1F]">{email}</span> for a
              password reset link.
            </p>
            <Link
              href="/login"
              className="link-blue inline-flex items-center gap-2 text-sm font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#1D1D1F]">
                  Email
                </Label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="apple-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-black w-full py-3"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  "Send reset link"
                )}
              </button>
            </form>

            <p className="mt-6 text-center">
              <Link
                href="/login"
                className="link-blue inline-flex items-center gap-2 text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </Link>
            </p>
          </>
        )}
      </AuthCard>
    </div>
  );
}
