const workflow = [
  {
    title: "Research",
    description: "Autonomously searches and gathers information from multiple sources",
  },
  {
    title: "Analyze",
    description: "Filters and structures data into meaningful insights",
  },
  {
    title: "Report",
    description: "Delivers complete professional research reports instantly",
  },
]

const techStack = ["Next.js 14", "Gemini API", "Supabase", "NextAuth.js", "Tailwind CSS", "TypeScript"]

const stats = [
  { value: "30s", label: "Average Report Time" },
  { value: "97%", label: "Success Rate" },
  { value: "1000+", label: "Reports Generated" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#0A0A0A] dark:text-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <section className="border-b border-[#D2D2D7] pb-16 text-center dark:border-[#333333] sm:pb-24">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">AutoAgent</h1>
          <p className="mt-5 text-xl font-medium text-[#0071E3] sm:text-2xl">
            Autonomous AI Research Assistant
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#6E6E73] dark:text-[#A0A0A0]">
            Delivering complete research reports in under 30 seconds - autonomously.
          </p>
        </section>

        <section className="border-b border-[#D2D2D7] py-16 dark:border-[#333333] sm:py-24">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">What We Do</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {workflow.map((item) => (
              <article key={item.title} className="rounded-xl bg-white p-7 shadow-[0_2px_20px_rgba(0,0,0,0.08)] dark:bg-[#1a1a1a] dark:shadow-[0_2px_20px_rgba(0,0,0,0.3)]">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6E6E73] dark:text-[#A0A0A0]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-[#D2D2D7] py-16 text-center dark:border-[#333333] sm:py-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Built With</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {techStack.map((technology) => (
              <span key={technology} className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-sm text-[#6E6E73] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-[#A0A0A0]">
                {technology}
              </span>
            ))}
          </div>
        </section>

        <section className="pt-16 sm:pt-24">
          <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold tracking-tight text-[#0071E3] sm:text-5xl">{stat.value}</p>
                <p className="mt-3 text-sm text-[#6E6E73] dark:text-[#A0A0A0]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
