import { motion } from "framer-motion"

function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden bg-[#F5F9FC] px-6 py-28 text-[#12344D] lg:px-12"
    >
      <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#00A3E0]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-5xl"
        >
          <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#0076A8]">
            Contact
          </p>

          <h2 className="mb-6 text-6xl font-black leading-[0.95] tracking-[-0.04em] text-[#12344D]">
            Let’s connect.
          </h2>

          <p className="mb-16 max-w-3xl text-lg leading-relaxed text-[#5A7184]">
            Open to Data Analyst opportunities focused on business intelligence,
            KPI reporting, forecasting analytics, SQL, Python, Machine Learning
            and dashboard development.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <a
              href="mailto:vangurusathvik@gmail.com"
              className="rounded-[32px] border border-[#D7E7F1] bg-white/90 p-8 shadow-[0_18px_50px_rgba(0,67,101,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#0076A8]/40 hover:bg-[#F8FBFD]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                Email
              </p>

              <p className="mt-5 break-all text-lg font-medium text-[#12344D]">
                vangurusathvik@gmail.com
              </p>
            </a>

            <div className="rounded-[32px] border border-[#D7E7F1] bg-white/90 p-8 shadow-[0_18px_50px_rgba(0,67,101,0.07)] backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                Role
              </p>

              <p className="mt-5 text-lg font-medium text-[#0076A8]">
                Data Analyst
              </p>
            </div>

            <a
              href="tel:+19807293051"
              className="rounded-[32px] border border-[#D7E7F1] bg-white/90 p-8 shadow-[0_18px_50px_rgba(0,67,101,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#0076A8]/30 hover:bg-[#F8FBFD]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                Phone
              </p>

              <p className="mt-5 text-lg font-medium text-[#12344D]">
                +1 (980) 729-3051
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection