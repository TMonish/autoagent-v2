"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Search,
  Trash2,
  Eye,
  Download,
  Copy,
  X,
  FileText,
  Clock,
  Zap,
  Loader2,
  Calendar,
} from "lucide-react"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"
import ReactMarkdown from "react-markdown"

interface TaskRecord {
  id: string | number
  user_id: string
  task: string
  report_type?: string
  report: string
  created_at: string
}

export default function HistoryPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [tasks, setTasks] = useState<TaskRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTask, setSelectedTask] = useState<TaskRecord | null>(null)
  const [deletingId, setDeletingId] = useState<string | number | null>(null)

  // Redirect if unauthenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // Fetch user tasks from Supabase
  useEffect(() => {
    const fetchTasks = async () => {
      if (!session?.user) return

      try {
        setLoading(true)
          const { data: userData } = await supabase
            .from("users")
            .select("id")
            .eq("email", session.user.email)
            .single()

        const { data, error } = await supabase
          .from("tasks")
          .select("*")
            .eq("user_id", userData?.id)
          .order("created_at", { ascending: false })

        if (error) {
          console.warn("Supabase fetch error (using fallback state):", error)
        } else if (data) {
          setTasks(data as TaskRecord[])
        }
      } catch (err) {
        console.error("Error fetching tasks:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [session?.user])

  // Delete task handler
  const handleDeleteTask = async (id: string | number) => {
    try {
      setDeletingId(id)
      const { error } = await supabase.from("tasks").delete().eq("id", id)

      if (error) {
        toast.error("Failed to delete task from database.")
      } else {
        setTasks((prev) => prev.filter((t) => t.id !== id))
        toast.success("Task deleted successfully!")
      }
    } catch (err) {
      console.error("Delete task error:", err)
      toast.error("Error deleting task.")
    } finally {
      setDeletingId(null)
    }
  }

  // Copy report helper
  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Report copied to clipboard!")
  }

  // Download report helper
  const handleDownloadPDF = (task: TaskRecord) => {
    const blob = new Blob([task.report], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `AutoAgent-Report-${task.id}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success("Report downloaded!")
  }

  // Filter tasks by search query
  const filteredTasks = tasks.filter((t) =>
    t.task.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    )
  }

  if (!session?.user) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A] text-[#1D1D1F] dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white tracking-tight">
              Research History
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              All your past research tasks and generated reports
            </p>
          </div>
          
          <Link href="/dashboard">
            <button className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>New Research Task</span>
            </button>
          </Link>
        </div>

        {/* Search Bar at Top */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search past research tasks by title or topic..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-2xl text-black dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm shadow-xs transition-all"
          />
        </div>

        {/* Tasks List / Cards */}
        {filteredTasks.length === 0 ? (
          /* Empty State */
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-12 text-center border border-gray-100 dark:border-[#333333] shadow-sm flex flex-col items-center justify-center space-y-4 my-8">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-[#252525] flex items-center justify-center text-gray-400">
              <FileText className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-black dark:text-white">
                No research history yet
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {searchQuery
                  ? "No research tasks match your search criteria."
                  : "Start by running your first task from the dashboard."}
              </p>
            </div>
            <Link href="/dashboard">
              <button className="mt-2 px-5 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                Go to Dashboard
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTasks.map((taskItem) => {
              const formattedDate = new Date(taskItem.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })

              const truncatedTitle =
                taskItem.task.length > 60
                  ? `${taskItem.task.slice(0, 60)}...`
                  : taskItem.task

              const wordCount = taskItem.report
                ? taskItem.report.trim().split(/\s+/).length
                : 0

              return (
                <div
                  key={taskItem.id}
                  className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-5 border border-gray-100 dark:border-[#333333] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Date & Actions */}
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formattedDate}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteTask(taskItem.id)}
                        disabled={deletingId === taskItem.id}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                        title="Delete task"
                      >
                        {deletingId === taskItem.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-red-500" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-black dark:text-white text-base leading-snug">
                      {truncatedTitle}
                    </h3>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {taskItem.report_type && (
                        <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-100 dark:border-blue-900/50">
                          {taskItem.report_type}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metadata Footer & View Button */}
                  <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-[#2a2a2a]">
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{wordCount} words</span>
                      <span>Completed</span>
                    </div>

                    <button
                      onClick={() => setSelectedTask(taskItem)}
                      className="w-full py-2 px-3 border border-black dark:border-white rounded-xl text-xs font-semibold text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Report</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>

      {/* ================= REPORT MODAL ================= */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333333] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 dark:border-[#333333] flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-xl font-bold text-black dark:text-white">
                  Research Report
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {selectedTask.report_type}
                </p>
              </div>

              <button
                onClick={() => setSelectedTask(null)}
                className="p-2 text-gray-400 hover:text-black dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-[#252525] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Area with ReactMarkdown */}
            <div className="p-6 overflow-y-auto flex-1 font-sans text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
              <ReactMarkdown
                components={{
                  h1: ({ node, ...props }) => (
                    <h1 className="text-2xl font-bold text-black dark:text-white mt-4 mb-3 pb-2 border-b border-gray-200 dark:border-[#333333]" {...props} />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2 className="text-xl font-bold text-black dark:text-white mt-5 mb-2" {...props} />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3 className="text-lg font-bold text-black dark:text-white mt-4 mb-2" {...props} />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="mb-4 leading-relaxed text-gray-800 dark:text-gray-200" {...props} />
                  ),
                  strong: ({ node, ...props }) => (
                    <strong className="font-bold text-black dark:text-white" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc list-inside space-y-1.5 mb-4 ml-2 text-gray-800 dark:text-gray-200" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal list-inside space-y-1.5 mb-4 ml-2 text-gray-800 dark:text-gray-200" {...props} />
                  ),
                  li: ({ node, ...props }) => (
                    <li className="leading-relaxed" {...props} />
                  ),
                  hr: ({ node, ...props }) => (
                    <hr className="my-6 border-gray-200 dark:border-[#333333]" {...props} />
                  ),
                }}
              >
                {selectedTask.report}
              </ReactMarkdown>
            </div>

            {/* Modal Bottom Bar */}
            <div className="px-6 py-4 border-t border-gray-100 dark:border-[#333333] bg-gray-50/50 dark:bg-[#151515] flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Created: {new Date(selectedTask.created_at).toLocaleString()}
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleCopyText(selectedTask.report)}
                  className="py-2 px-4 border border-gray-300 dark:border-[#333333] rounded-xl text-xs font-semibold text-black dark:text-white hover:bg-gray-100 dark:hover:bg-[#252525] transition-colors flex items-center space-x-1.5"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Text</span>
                </button>

                <button
                  onClick={() => handleDownloadPDF(selectedTask)}
                  className="py-2 px-4 bg-black dark:bg-white text-white dark:text-black rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Report</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
