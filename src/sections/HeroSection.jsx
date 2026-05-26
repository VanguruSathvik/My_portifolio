import { motion } from "framer-motion"

const skillCards = [
  "SQL Analytics",
  "Python",
  "Tableau",
  "Machine Learning",
  "Forecasting",
  "KPI Reporting"
]

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] scroll-mt-28 overflow-hidden bg-[#F5F9FC] px-20 pt-52 text-[#12344D]"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[#F5F9FC]" />

      {/* GLOWS */}
      <div className="absolute right-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[#00A3E0]/10 blur-[140px]" />
      <div className="absolute bottom-[-180px] left-[-120px] h-[320px] w-[320px] rounded-full bg-[#0076A8]/5 blur-[120px]" />

      {/* MAIN LAYOUT */}
      <div className="relative z-10 grid items-center gap-20 lg:grid-cols-[1fr_0.75fr]">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-5xl"
        >
          <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#0076A8]">
            Data Analyst Portfolio
          </p>

          <h1 className="mb-6 text-7xl font-black leading-[0.92] tracking-[-0.05em] text-[#12344D]">
            Krishna Sathvik Vanguru
          </h1>

          <h2 className="mb-6 max-w-4xl text-3xl font-semibold leading-tight text-[#0076A8]">
            Data Analyst building dashboards, forecasting models, and machine learning insights.
          </h2>

          <p className="max-w-3xl text-lg leading-relaxed text-[#5A7184]">
            Transforming operational and business data into clear insights
            through SQL, Python, Tableau, KPI analytics, and predictive modeling.
          </p>

          <div className="mt-10">
            <a
              href="/Krishna_Sathvik_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-2xl border border-[#0076A8]/20 bg-[#0076A8]/10 px-7 py-3 text-sm font-medium text-[#0076A8] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#0076A8]/40 hover:bg-[#0076A8]/20"
            >
              Resume
            </a>
          </div>

          <div className="mt-20 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
            {skillCards.map((skill) => (
              <div
                key={skill}
                className="rounded-2xl border border-[#D7E7F1] bg-white/90 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#0076A8]/30 hover:bg-[#F8FBFD]"
              >
                <p className="text-sm font-medium text-[#35546B]">
                  {skill}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

{/* ABSTRACT CHART VISUAL */}
<motion.div
  initial={{ opacity: 0, scale: 0.96 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1 }}
  className="relative hidden h-[620px] lg:block"
>
  <div className="absolute inset-x-[-24px] top-[-55px] bottom-[-90px] rounded-[44px] border border-[#D7E7F1] bg-white/70 backdrop-blur-2xl" />

  <div className="absolute right-[80px] top-[70px] h-[220px] w-[220px] rounded-full bg-[#00A3E0]/10 blur-[100px]" />

  <div className="absolute inset-8 grid grid-cols-2 gap-5">
    {/* LINE CHART */}
    <div className="rounded-3xl border border-[#D7E7F1] bg-white/90 p-6 backdrop-blur-xl">
      <svg viewBox="0 0 220 160" className="h-full w-full">
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2 }}
          d="M10 125 C45 90,70 140,105 95 C140 50,165 110,210 45"
          fill="none"
          stroke="#0076A8"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>

    {/* BAR CHART */}
    <div className="rounded-3xl border border-[#D7E7F1] bg-white/90 p-6 backdrop-blur-xl">
      <div className="flex h-full items-end justify-center gap-4">
        <div className="h-[45%] w-7 rounded-t-xl bg-[#00A3E0]/30" />
        <div className="h-[70%] w-7 rounded-t-xl bg-[#00A3E0]/55" />
        <div className="h-[55%] w-7 rounded-t-xl bg-[#00A3E0]/40" />
        <div className="h-[85%] w-7 rounded-t-xl bg-[#0076A8]/85" />
        <div className="h-[62%] w-7 rounded-t-xl bg-[#00A3E0]/50" />
      </div>
    </div>

    {/* DONUT CHART */}
    <div className="rounded-3xl border border-[#D7E7F1] bg-white/90 p-6 backdrop-blur-xl">
      <svg viewBox="0 0 180 180" className="h-full w-full">
        <circle
          cx="90"
          cy="90"
          r="58"
          fill="none"
          stroke="rgba(0,118,168,0.12)"
          strokeWidth="22"
        />
        <circle
          cx="90"
          cy="90"
          r="58"
          fill="none"
          stroke="#0076A8"
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray="250 365"
          transform="rotate(-90 90 90)"
        />
      </svg>
    </div>

    {/* SCATTER / NODE CHART */}
    <div className="rounded-3xl border border-[#D7E7F1] bg-white/90 p-6 backdrop-blur-xl">
      <svg viewBox="0 0 220 160" className="h-full w-full">
        <circle cx="35" cy="115" r="7" fill="rgba(0,163,224,0.35)" />
        <circle cx="70" cy="80" r="9" fill="rgba(0,163,224,0.55)" />
        <circle cx="110" cy="105" r="6" fill="rgba(0,163,224,0.4)" />
        <circle cx="145" cy="55" r="10" fill="rgba(0,118,168,0.75)" />
        <circle cx="185" cy="35" r="7" fill="#0076A8" />
        <path
          d="M35 115 L70 80 L110 105 L145 55 L185 35"
          fill="none"
          stroke="rgba(0,118,168,0.22)"
          strokeWidth="2"
        />
      </svg>
    </div>
  </div>
</motion.div>
      </div>
    </section>
  )
}

export default HeroSection