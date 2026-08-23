"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

export function ProfileSettings() {
  const { data: session } = useSession();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setFormData((prev) => ({
        ...prev,
        fullName: session.user.name || "",
        email: session.user.email || "",
      }));
    }
  }, [session]);

  const initials = formData.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">
          Profile Settings
        </h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Manage your profile information and account security
        </p>
      </div>

      {/* Profile Photo Section */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Profile Photo
        </h2>
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-black text-2xl font-semibold text-white dark:bg-white dark:text-black">
              {initials}
            </div>
            <button className="absolute bottom-0 right-0 rounded-full bg-white p-2 shadow-lg dark:bg-[#1a1a1a]">
              <Camera size={18} className="text-black dark:text-white" />
            </button>
          </div>
          <Button
            variant="outline"
            className="border-[#D2D2D7] text-[#1D1D1F] dark:border-[#333333] dark:text-white"
          >
            Upload New Photo
          </Button>
        </div>
      </div>

      {/* Basic Info Section */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Basic Information
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
              Full Name
            </label>
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="mt-2 border-[#D2D2D7] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
              Email
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="mt-2 border-[#D2D2D7] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Password Section */}
      <div className="rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#1a1a1a]">
        <h2 className="mb-6 text-lg font-semibold text-[#1D1D1F] dark:text-white">
          Change Password
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
              Current Password
            </label>
            <Input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleInputChange}
              placeholder="Enter your current password"
              className="mt-2 border-[#D2D2D7] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
              New Password
            </label>
            <Input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleInputChange}
              placeholder="Enter new password"
              className="mt-2 border-[#D2D2D7] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1D1D1F] dark:text-white">
              Confirm New Password
            </label>
            <Input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm new password"
              className="mt-2 border-[#D2D2D7] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <Button
        onClick={handleSaveChanges}
        disabled={isLoading}
        className="w-full bg-black text-white hover:bg-[#1D1D1F] dark:bg-white dark:text-black dark:hover:bg-[#F5F5F7]"
      >
        {isLoading ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}
