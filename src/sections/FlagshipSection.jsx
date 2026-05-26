import { motion } from "framer-motion"
import { featuredProject } from "../data/dashboardData"

function FlagshipSection() {
  return (
    <section
      id="platform"
      className="relative scroll-mt-28 overflow-hidden bg-[#F5F9FC] px-16 pt-20 pb-32 text-[#12344D]"
    >
      {/* HEADER */}
      <div className="mb-16">
        <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[#0076A8]">
          {featuredProject.eyebrow}
        </p>

        <h2 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.04em] text-[#12344D]">
          {featuredProject.title}
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#5A7184]">
          {featuredProject.description}
        </p>
      </div>

      {/* MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="rounded-[32px] border border-[#D7E7F1] bg-white/80 p-8 shadow-[0_20px_60px_rgba(0,67,101,0.08)] backdrop-blur-2xl"
      >
        {/* METRICS */}
        <div className="mb-8 grid grid-cols-4 gap-4">
          {featuredProject.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-6"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#7B93A7]">
                {metric.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-[#0076A8]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* TOP CONTENT */}
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-6">
          {/* LEFT COLUMN */}
          <div className="grid gap-6">
            {/* PROBLEM */}
            <div className="h-fit rounded-2xl border border-[#D7E7F1] bg-white/90 p-7 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                Problem
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-[#12344D]">
                Operational Visibility Gap
              </h3>

              <p className="mt-5 text-[17px] leading-[1.9] text-[#5A7184]">
                {featuredProject.problem}
              </p>
            </div>

            {/* SOLUTION */}
            <div className="h-fit rounded-2xl border border-[#D7E7F1] bg-white/90 p-7 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                Solution
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-[#0076A8]">
                Sensor Analytics Pipeline
              </h3>

              <p className="mt-5 text-[17px] leading-[1.9] text-[#5A7184]">
                {featuredProject.solution}
              </p>
            </div>
          </div>

          {/* PROJECT IMPACT */}
          <div className="rounded-2xl border border-[#D7E7F1] bg-white/90 p-8 backdrop-blur-xl">
            <div className="mb-7 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7B93A7]">
                Project Impact
              </h3>

              <div className="h-2 w-2 animate-pulse rounded-full bg-[#00A3E0]" />
            </div>

            <div className="space-y-5">
              {featuredProject.impact.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] px-6 py-6"
                >
                  <p className="text-[17px] font-medium leading-[1.8] text-[#35546B]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TECH STACK */}
        <div className="mt-6 rounded-2xl border border-[#D7E7F1] bg-white/90 p-8 backdrop-blur-xl">
          <div className="mb-7 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7B93A7]">
              Technical Stack
            </h3>

            <div className="h-2 w-2 rounded-full bg-[#00A3E0]" />
          </div>

          <div className="grid grid-cols-4 gap-4">
            {featuredProject.stack.map((tool) => (
              <div
                key={tool}
                className="flex items-center justify-between rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] px-5 py-4"
              >
                <p className="text-sm font-medium text-[#35546B]">
                  {tool}
                </p>

                <div className="h-2 w-2 rounded-full bg-[#0076A8]" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default FlagshipSection