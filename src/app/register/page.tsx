"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { AuthCard } from "@/components/AuthCard";
import { Label } from "@/components/ui/label";
import {
  getPasswordStrength,
  strengthConfig,
} from "@/lib/password-strength";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(password);
  const strengthInfo = strength ? strengthConfig[strength] : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Registration failed");
        return;
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        toast.success("Account created! Please sign in.");
        router.push("/login");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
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
            Create your account
          </h1>
          <p className="mt-2 text-sm text-[#6E6E73]">
            Get started with autonomous research today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#1D1D1F]">
              Full Name
            </Label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="apple-input"
            />
          </div>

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

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#1D1D1F]">
              Password
            </Label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="apple-input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {strengthInfo && (
              <div className="space-y-1.5">
                <div className="h-1 overflow-hidden rounded-full bg-[#F5F5F7]">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      strengthInfo.color
                    )}
                    style={{ width: strengthInfo.width }}
                  />
                </div>
                <p
                  className={cn(
                    "text-xs font-medium",
                    strength === "weak" && "text-[#FF3B30]",
                    strength === "medium" && "text-[#FF9500]",
                    strength === "strong" && "text-[#34C759]"
                  )}
                >
                  {strengthInfo.label}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-[#1D1D1F]">
              Confirm Password
            </Label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="apple-input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F]"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-black w-full py-3"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6E6E73]">
          Already have an account?{" "}
          <Link href="/login" className="link-blue font-medium">
            Sign in
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}
