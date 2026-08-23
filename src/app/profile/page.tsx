"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { ArrowLeft, Edit2, Lock, Bell, Trash2, LogOut } from "lucide-react"

interface UserStats {
  tasksCompleted: number
  reportsGenerated: number
  memberSince: string
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<UserStats>({
    tasksCompleted: 0,
    reportsGenerated: 0,
    memberSince: new Date().toLocaleDateString(),
  })
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState("")
  const [loading, setLoading] = useState(true)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // Fetch user stats and tasks
  useEffect(() => {
    const fetchUserStats = async () => {
      if (!session?.user?.email) return

      try {
        // Get tasks count
        const { count: tasksCount } = await supabase
          .from("tasks")
          .select("*", { count: "exact", head: true })
          .eq("user_email", session.user.email)
          .eq("status", "completed")

        // Get user info for member since date
        const { data: userData } = await supabase
          .from("users")
          .select("*")
          .eq("email", session.user.email)
          .single()

        setStats({
          tasksCompleted: tasksCount || 0,
          reportsGenerated: 0,
          memberSince: userData?.created_at
            ? new Date(userData.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }),
        })
      } catch (error) {
        console.error("Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserStats()
  }, [session?.user?.email])

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A] flex items-center justify-center">
        <div className="animate-pulse">Loading profile...</div>
      </div>
    )
  }

  if (!session?.user) {
    return null
  }

  const user = session.user
  const initials = (user.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  const userPlan = "Free" // This can be fetched from Supabase

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A]">
      {/* Header with Back Button */}
      <header className="border-b border-gray-200 dark:border-[#333333] sticky top-0 bg-white/95 dark:bg-[#1a1a1a]/95 backdrop-blur">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Profile</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Profile Card */}
        <section className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name || "User"}
                  className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 dark:border-[#333333]"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-2xl font-semibold">
                    {initials}
                  </span>
                </div>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-2">
                <div>
                  <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
                    {user.name || "User"}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
                </div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {userPlan}
                </span>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                Member since {stats.memberSince}
              </p>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-4 flex items-center gap-2 px-4 py-2 bg-transparent border border-[#1D1D1F] dark:border-white text-[#1D1D1F] dark:text-white hover:bg-[#F5F5F7] dark:hover:bg-[#2a2a2a] font-medium rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
            </div>
          </div>

          {/* Edit Profile Section */}
          {isEditing && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-[#333333] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={user.name || ""}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#333333] text-[#1D1D1F] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 bg-[#1D1D1F] dark:bg-white hover:bg-[#333] dark:hover:bg-gray-200 text-white dark:text-[#1D1D1F] font-medium rounded-lg transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 bg-transparent border border-[#1D1D1F] dark:border-white text-[#1D1D1F] dark:text-white hover:bg-[#F5F5F7] dark:hover:bg-[#2a2a2a] font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl p-6 text-center">
            <p className="text-4xl font-bold text-blue-600">
              {stats.tasksCompleted}
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Tasks Completed</p>
          </div>
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl p-6 text-center">
            <p className="text-4xl font-bold text-purple-600">0</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Reports Generated</p>
          </div>
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl p-6 text-center">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {stats.memberSince}
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Member Since</p>
          </div>
        </section>

        {/* Account Settings Card */}
        <section className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Account Settings
          </h3>

          <div className="space-y-4">
            {/* Change Password */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:border-[#333333]">
              <div className="flex items-center gap-3 text-left">
                <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Change Password</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Update your password</p>
                </div>
              </div>
              <span className="text-gray-400">→</span>
            </button>

            {/* Notification Preferences */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:border-[#333333]">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Notification Preferences
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Manage your notifications
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Danger Zone Card */}
        <section className="bg-white dark:bg-[#1a1a1a] border border-red-200 rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-red-600 mb-6">Danger Zone</h3>

          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-lg transition-colors border border-red-200">
              <Trash2 className="w-5 h-5" />
              Delete Account
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 px-4">
              This action cannot be undone. All your data will be permanently deleted.
            </p>
          </div>
        </section>

        {/* Logout Button */}
        <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-transparent border border-[#1D1D1F] dark:border-white text-[#1D1D1F] dark:text-white hover:bg-[#F5F5F7] dark:hover:bg-[#2a2a2a] font-medium rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </main>
    </div>
  )
}
