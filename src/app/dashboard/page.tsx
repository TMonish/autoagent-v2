"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState, useRef } from "react"
import {
  Settings,
  Mic,
  Search,
  Globe,
  BarChart,
  FileText,
  CheckCircle,
  Download,
  Copy,
  Plus,
  Loader2,
  Paperclip,
  Send,
  X,
} from "lucide-react"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"
import ReactMarkdown from "react-markdown"

declare global {
  interface Window {
    webkitSpeechRecognition: any
    SpeechRecognition: any
  }
}

interface StepItem {
  id: number
  icon: React.ReactNode
  label: string
  status: "pending" | "active" | "completed"
  timeMs?: number
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Task Input & Form State
  const [task, setTask] = useState("")
  const [researchType, setResearchType] = useState("Deep Research")
  const [outputFormat, setOutputFormat] = useState("Detailed Report")
  const [depthLevel, setDepthLevel] = useState("Standard (1 minute)")
  const [isListening, setIsListening] = useState(false)
  const [attachedFile, setAttachedFile] = useState<File | null>(null)

  // Dashboard View State: "empty" | "running" | "report"
  const [viewState, setViewState] = useState<"empty" | "running" | "report">("empty")
  const [isRunning, setIsRunning] = useState(false)

  // Execution Steps & Logs State
  const [steps, setSteps] = useState<StepItem[]>([])
  const [logs, setLogs] = useState<string[]>([])
  const [reportContent, setReportContent] = useState("")
  const [executionTime, setExecutionTime] = useState<number | null>(null)
  
  const logsEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const username = session?.user?.name || session?.user?.email?.split("@")[0] || "there"

  // Redirect to /login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // Scroll logs to bottom automatically
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [logs])

  // Keyboard shortcut Ctrl + Enter to submit task
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault()
        if (!isRunning && task.trim()) {
          handleRunAgent()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [task, researchType, outputFormat, depthLevel, isRunning])

  // File Upload Handler
  const handlePaperclipClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAttachedFile(file)
      toast.success(`File attached: ${file.name}`)
    }
  }

  const handleRemoveFile = () => {
    setAttachedFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Voice Input using Web Speech API
  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in this browser.")
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onstart = () => {
        setIsListening(true)
        toast.success("Listening for voice input...")
      }

      recognition.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript
        setTask((prev) => (prev ? `${prev} ${transcript}` : transcript))
        setIsListening(false)
        toast.success("Voice input captured!")
      }

      recognition.onerror = (e: any) => {
        console.error("Speech recognition error:", e)
        setIsListening(false)
        toast.error("Voice input failed or was cancelled.")
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
    } catch (err) {
      console.error(err)
      setIsListening(false)
      toast.error("Could not start voice recognition.")
    }
  }

  // Run AutoAgent execution pipeline
  const handleRunAgent = async () => {
    if (!task.trim()) {
      toast.error("Please enter a research task before running AutoAgent.")
      return
    }

    setIsRunning(true)
    setViewState("running")

    // Initialize 5 Pipeline Steps
    const initialSteps: StepItem[] = [
      { id: 1, icon: <Search className="w-4 h-4" />, label: "Understanding your task", status: "pending" },
      { id: 2, icon: <Globe className="w-4 h-4" />, label: "Searching knowledge base", status: "pending" },
      { id: 3, icon: <BarChart className="w-4 h-4" />, label: "Analyzing data", status: "pending" },
      { id: 4, icon: <FileText className="w-4 h-4" />, label: "Writing your report", status: "pending" },
      { id: 5, icon: <CheckCircle className="w-4 h-4" />, label: "Report ready", status: "pending" },
    ]
    setSteps(initialSteps)
    setLogs([])

    const consoleLogsList = [
      "> Initializing AutoAgent...",
      "> Parsing research parameters...",
      "> Connecting to knowledge sources...",
      "> Retrieving relevant data...",
      "> Running analysis pipeline...",
      "> Generating report...",
    ]

    const startTime = Date.now()

    // Step-by-step pipeline animation with API call in parallel
    const fullTaskText = attachedFile
      ? `${task.trim()}\n[Attached File: ${attachedFile.name}]`
      : task.trim()

    const apiPromise = fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task: fullTaskText,
        researchType,
        outputFormat,
        depthLevel,
        userEmail: session?.user?.email,
      }),
    }).then(async (res) => {
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to generate report")
      return data
    })

    for (let i = 0; i < initialSteps.length; i++) {
      const stepStartTime = Date.now()

      // Set current step to active
      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: "active" } : step
        )
      )

      // Log message
      if (consoleLogsList[i]) {
        setLogs((prev) => [...prev, consoleLogsList[i]])
      }

      // Wait 1.5 seconds per step animation
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const stepDuration = ((Date.now() - stepStartTime) / 1000).toFixed(1)

      // Mark step as completed with duration
      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === i
            ? { ...step, status: "completed", timeMs: parseFloat(stepDuration) }
            : step
        )
      )
    }

    try {
      const result = await apiPromise
      const reportText = result.report
      const totalTime = ((Date.now() - startTime) / 1000).toFixed(1)

      setReportContent(reportText)
      setExecutionTime(parseFloat(totalTime))

      setViewState("report")
      toast.success("Research report generated successfully!")
    } catch (err: any) {
      console.error(err)
      toast.error(err.message || "Something went wrong generating the report.")
      setViewState("empty")
    } finally {
      setIsRunning(false)
    }
  }

  // Reset to State 1
  const handleNewTask = () => {
    setTask("")
    setAttachedFile(null)
    setViewState("empty")
    setReportContent("")
    setLogs([])
    setSteps([])
  }

  // Copy text to clipboard
  const handleCopyText = () => {
    if (!reportContent) return
    navigator.clipboard.writeText(reportContent)
    toast.success("Report copied to clipboard!")
  }

  // Simple PDF / Text Download helper
  const handleDownloadPDF = () => {
    if (!reportContent) return
    const blob = new Blob([reportContent], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `AutoAgent-Report-${Date.now()}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success("Report downloaded!")
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#0A0A0A] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    )
  }

  if (!session?.user) {
    return null
  }

  const wordCount = reportContent ? reportContent.trim().split(/\s+/).length : 0
  const readTimeMin = Math.ceil(wordCount / 200) || 1

  return (
    <div className="flex gap-5 p-4 sm:p-6 h-[calc(100vh-4rem)] bg-[#F5F5F7] dark:bg-[#0A0A0A] items-start text-[#1D1D1F] dark:text-white transition-colors duration-200 overflow-hidden">
      
      {/* ================= LEFT PANEL (28%) ================= */}
      <div className="w-[28%]">
        <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-[#333333] space-y-4">
          
          {/* Title & Settings Icon */}
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-[#333333]">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Task Control
            </h2>
            <button
              aria-label="Settings"
              className="p-1.5 text-gray-400 hover:text-black dark:hover:text-white rounded-lg transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* Research Type Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
              Research Type
            </label>
            <select
              value={researchType}
              onChange={(e) => setResearchType(e.target.value)}
              className="w-full px-2.5 py-2 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#333333] rounded-xl text-black dark:text-white focus:outline-none focus:border-blue-500 text-xs transition-all"
            >
              <option value="Deep Research">Deep Research</option>
              <option value="Market Analysis">Market Analysis</option>
              <option value="Latest News and Trends">Latest News and Trends</option>
              <option value="Problem Solving">Problem Solving</option>
              <option value="Summary and Overview">Summary and Overview</option>
            </select>
          </div>

          {/* Output Format Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
              Output Format
            </label>
            <select
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value)}
              className="w-full px-2.5 py-2 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#333333] rounded-xl text-black dark:text-white focus:outline-none focus:border-blue-500 text-xs transition-all"
            >
              <option value="Detailed Report">Detailed Report</option>
              <option value="Bullet Points">Bullet Points</option>
              <option value="Executive Brief">Executive Brief</option>
              <option value="Step by Step Guide">Step by Step Guide</option>
            </select>
          </div>

          {/* Depth Level Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
              Depth Level
            </label>
            <select
              value={depthLevel}
              onChange={(e) => setDepthLevel(e.target.value)}
              className="w-full px-2.5 py-2 bg-white dark:bg-[#2a2a2a] border border-gray-300 dark:border-[#333333] rounded-xl text-black dark:text-white focus:outline-none focus:border-blue-500 text-xs transition-all"
            >
              <option value="Quick (30 seconds)">Quick (30 seconds)</option>
              <option value="Standard (1 minute)">Standard (1 minute)</option>
              <option value="Deep Dive (2 minutes)">Deep Dive (2 minutes)</option>
            </select>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-[#333333]" />

          {/* Stats Row (3 boxes) */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-white dark:bg-[#252525] p-2.5 rounded-xl border border-gray-100 dark:border-[#333333] text-center shadow-xs">
              <div className="text-sm font-bold text-[#1D1D1F] dark:text-white">12</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Tasks Today</div>
            </div>
            <div className="bg-white dark:bg-[#252525] p-2.5 rounded-xl border border-gray-100 dark:border-[#333333] text-center shadow-xs">
              <div className="text-sm font-bold text-[#1D1D1F] dark:text-white">28s</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Avg Speed</div>
            </div>
            <div className="bg-white dark:bg-[#252525] p-2.5 rounded-xl border border-gray-100 dark:border-[#333333] text-center shadow-xs">
              <div className="text-sm font-bold text-green-600 dark:text-green-400">97%</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Success Rate</div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= RIGHT PANEL (72%) ================= */}
      <div className="w-[72%] h-full">
        <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-[#333333] flex flex-col justify-between h-full overflow-hidden">
          
          {/* TOP & MIDDLE CONTENT AREA INSIDE PANEL */}
          <div className="flex-1 flex flex-col justify-center items-center min-h-0 overflow-hidden">

            {/* STATE 1: Empty */}
            {viewState === "empty" && (
              <div className="flex flex-col items-center justify-center text-center space-y-1.5 my-auto">
                <h1 className="text-2xl font-bold text-[#1D1D1F] dark:text-white tracking-tight">
                  Good to see you {username}!
                </h1>
                <p className="text-2xl font-bold text-[#1D1D1F] dark:text-white tracking-tight">
                  Ask me anything.
                </p>
              </div>
            )}

            {/* STATE 2: Running */}
            {viewState === "running" && (
              <div className="w-full flex-1 flex flex-col space-y-3 min-h-0 overflow-y-auto pr-1">
                {/* Agent Pipeline Steps */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-black dark:text-white">
                    Agent Execution Pipeline
                  </h3>
                  <div className="space-y-1.5">
                    {steps.map((step) => (
                      <div
                        key={step.id}
                        className="flex items-center justify-between p-2 rounded-lg border border-gray-100 dark:border-[#2a2a2a] bg-gray-50/50 dark:bg-[#222222]"
                      >
                        <div className="flex items-center space-x-2.5">
                          <div>
                            {step.status === "completed" && (
                              <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 flex items-center justify-center">
                                <CheckCircle className="w-4 h-4" />
                              </div>
                            )}
                            {step.status === "active" && (
                              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Loader2 className="w-4 h-4 animate-spin" />
                              </div>
                            )}
                            {step.status === "pending" && (
                              <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-[#333333] text-gray-400 flex items-center justify-center">
                                {step.icon}
                              </div>
                            )}
                          </div>
                          <span className="font-medium text-black dark:text-white text-xs">
                            {step.label}
                          </span>
                        </div>

                        {step.status === "completed" && step.timeMs !== undefined && (
                          <span className="text-[10px] text-gray-500 dark:text-gray-400 font-mono">
                            {step.timeMs}s
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Console Log Box (always dark bg) */}
                <div className="mt-auto bg-[#0a0a0a] border border-[#222222] rounded-xl p-3 font-mono text-xs text-green-400 max-h-36 overflow-y-auto space-y-1 shadow-inner flex-shrink-0">
                  <div className="text-gray-500 border-b border-[#222222] pb-1 mb-1 text-[10px]">
                    Console Logs
                  </div>
                  {logs.map((logLine, idx) => (
                    <div key={idx} className="leading-snug text-xs">
                      {logLine}
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
              </div>
            )}

            {/* STATE 3: Report Ready */}
            {viewState === "report" && (
              <div className="w-full flex-1 flex flex-col space-y-3 min-h-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-black dark:text-white">
                      Research Report
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {researchType} • {outputFormat}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-[#333333]" />

                {/* Report Content Area with ReactMarkdown styling */}
                <div className="flex-1 overflow-y-auto pr-2 min-h-0 text-gray-800 dark:text-gray-200 font-sans text-xs sm:text-sm">
                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => (
                        <h1 className="text-xl font-bold text-black dark:text-white mt-4 mb-2 pb-1 border-b border-gray-200 dark:border-[#333333]" {...props} />
                      ),
                      h2: ({ node, ...props }) => (
                        <h2 className="text-lg font-bold text-black dark:text-white mt-4 mb-2" {...props} />
                      ),
                      h3: ({ node, ...props }) => (
                        <h3 className="text-base font-bold text-black dark:text-white mt-3 mb-1.5" {...props} />
                      ),
                      p: ({ node, ...props }) => (
                        <p className="mb-3 leading-relaxed text-gray-800 dark:text-gray-200" {...props} />
                      ),
                      strong: ({ node, ...props }) => (
                        <strong className="font-bold text-black dark:text-white" {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul className="list-disc list-inside space-y-1 mb-3 ml-2 text-gray-800 dark:text-gray-200" {...props} />
                      ),
                      ol: ({ node, ...props }) => (
                        <ol className="list-decimal list-inside space-y-1 mb-3 ml-2 text-gray-800 dark:text-gray-200" {...props} />
                      ),
                      li: ({ node, ...props }) => (
                        <li className="leading-relaxed" {...props} />
                      ),
                      hr: ({ node, ...props }) => (
                        <hr className="my-4 border-gray-200 dark:border-[#333333]" {...props} />
                      ),
                      blockquote: ({ node, ...props }) => (
                        <blockquote className="border-l-4 border-blue-500 pl-3 italic my-2 text-gray-600 dark:text-gray-400" {...props} />
                      ),
                    }}
                  >
                    {reportContent}
                  </ReactMarkdown>
                </div>

                {/* Word count + estimated read time */}
                <div className="flex items-center space-x-3 text-[10px] text-gray-500 dark:text-gray-400 pt-1.5 border-t border-gray-100 dark:border-[#2a2a2a] flex-shrink-0">
                  <span><strong>Word count:</strong> {wordCount} words</span>
                  <span>•</span>
                  <span><strong>Est. read time:</strong> {readTimeMin} min</span>
                  {executionTime && (
                    <>
                      <span>•</span>
                      <span><strong>Generated in:</strong> {executionTime}s</span>
                    </>
                  )}
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center gap-2 pt-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadPDF}
                    className="flex-1 py-1.5 px-3 border border-gray-300 dark:border-[#333333] rounded-lg text-xs font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="flex-1 py-1.5 px-3 border border-gray-300 dark:border-[#333333] rounded-lg text-xs font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#252525] transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNewTask}
                    className="flex-1 py-1.5 px-3 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-medium hover:opacity-90 transition-opacity flex items-center justify-center space-x-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Task</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* ================= FIXED BOTTOM CHAT-STYLE INPUT BAR ================= */}
          <div className="space-y-1.5 flex-shrink-0 pt-2">
            
            {/* File Attachment Notification */}
            {attachedFile && (
              <div className="flex items-center justify-between px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-full text-xs text-blue-700 dark:text-blue-300 mb-1">
                <span className="truncate">
                  📎 Attached: <strong>{attachedFile.name}</strong>
                </span>
                <button
                  onClick={handleRemoveFile}
                  className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-800 rounded-full ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Larger Pill Shape Input Bar: [📎] [input field] [🎤] [➤] */}
            <div className="w-full bg-[#F5F5F7] dark:bg-[#2a2a2a] border border-gray-200 dark:border-[#333333] rounded-full py-2 px-3 shadow-sm flex items-center space-x-2">
              
              {/* Paperclip Button */}
              <button
                type="button"
                onClick={handlePaperclipClick}
                className="p-2 text-gray-400 hover:text-black dark:hover:text-white rounded-full transition-colors flex-shrink-0"
                title="Attach file (.pdf, .txt, .docx)"
              >
                <Paperclip className="w-5 h-5" />
              </button>

              {/* Main Single Line Input Field */}
              <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isRunning && task.trim()) {
                    handleRunAgent()
                  }
                }}
                placeholder="Ask AutoAgent anything..."
                className="flex-1 bg-white dark:bg-[#1a1a1a] text-black dark:text-white border border-gray-200 dark:border-[#333333] rounded-full px-4 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />

              {/* Mic Icon Button with Recording Indicator */}
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-2 rounded-full transition-colors relative flex-shrink-0 ${
                  isListening
                    ? "text-red-500 bg-red-50 dark:bg-red-950/40"
                    : "text-gray-400 hover:text-black dark:hover:text-white"
                }`}
                title="Voice input"
              >
                <Mic className="w-5 h-5" />
                {isListening && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                )}
              </button>

              {/* Send Button */}
              <button
                type="button"
                onClick={handleRunAgent}
                disabled={isRunning || !task.trim()}
                className="p-2.5 bg-black dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 flex items-center justify-center"
                title="Send task"
              >
                {isRunning ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white dark:text-black" />
                ) : (
                  <Send className="w-4 h-4 text-white dark:text-black" />
                )}
              </button>

            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
