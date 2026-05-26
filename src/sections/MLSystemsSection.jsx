import { motion } from "framer-motion"

const mlProject = {
  eyebrow: "Machine Learning System",
  title: "Traffic Volume Forecasting & Congestion Intelligence",
  description:
    "Built a forecasting system to predict short-term traffic volume using historical traffic patterns, lag features, rolling statistics, and time-based behavior signals.",
  metrics: [
    { label: "Best Model", value: "XGBoost" },
    { label: "Best MAPE", value: "7.96%" },
    { label: "Best RMSE", value: "107.92" },
    { label: "Models Tested", value: "3" }
  ],
  problemTitle: "Congestion Prediction Gap",
  problem:
    "Traffic volume changes rapidly across peak hours, weekends, holidays, and recurring travel patterns. Without a forecasting layer, transportation teams must react after congestion has already formed instead of anticipating traffic buildup ahead of time.",
  solutionTitle: "Forecasting Analytics Pipeline",
  solution:
    "Developed a Python-based time-series forecasting pipeline to clean traffic records, engineer temporal features, create lag and rolling-window variables, and benchmark ARIMA, XGBoost, and LSTM models for short-term traffic volume prediction.",
  impact: [
    "Engineered lag features from previous traffic intervals to capture short-term movement patterns",
    "Created rolling mean and rolling standard deviation features to model traffic stability and volatility",
    "Compared statistical, machine learning, and deep learning forecasting approaches",
    "Identified XGBoost as the best-performing model with 7.96% MAPE and 107.92 RMSE",
    "Built dashboard-ready model outputs for forecast monitoring and congestion analysis"
  ],
  modelResults: [
    { model: "ARIMA", rmse: "389.02", mae: "327.73", mape: "32.22%" },
    { model: "XGBoost", rmse: "107.92", mae: "86.51", mape: "7.96%" },
    { model: "LSTM", rmse: "173.60", mae: "140.40", mape: "12.39%" }
  ],
  tags: [
    "Python",
    "Pandas",
    "ARIMA",
    "XGBoost",
    "LSTM",
    "Time Series",
    "Forecasting",
    "Feature Engineering"
  ]
}

function MLSystemsSection() {
  return (
    <section
      id="ml-systems"
      className="relative scroll-mt-28 overflow-hidden bg-[#F5F9FC] px-20 pt-32 pb-32 text-[#12344D]"
    >
      <div className="absolute bottom-0 right-[-140px] h-[380px] w-[380px] rounded-full bg-[#00A3E0]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 max-w-5xl text-left">
          <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#0076A8]">
            Machine Learning System
          </p>

          <h2 className="mb-6 max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.04em] text-[#12344D]">
            Traffic forecasting built for prediction and operational planning.
          </h2>

          <p className="max-w-3xl text-lg leading-relaxed text-[#5A7184]">
            A focused forecasting project comparing statistical, machine learning,
            and deep learning models for short-term traffic volume prediction.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[32px] border border-[#D7E7F1] bg-white/90 p-8 shadow-[0_18px_50px_rgba(0,67,101,0.07)] backdrop-blur-xl"
        >
          <div className="mb-8 grid grid-cols-4 gap-4">
            {mlProject.metrics.map((metric) => (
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

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#D7E7F1] bg-white p-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                  Problem
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-[#12344D]">
                  {mlProject.problemTitle}
                </h3>

                <p className="mt-5 text-[17px] leading-[1.9] text-[#5A7184]">
                  {mlProject.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-[#D7E7F1] bg-white p-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                  Solution
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-[#0076A8]">
                  {mlProject.solutionTitle}
                </h3>

                <p className="mt-5 text-[17px] leading-[1.9] text-[#5A7184]">
                  {mlProject.solution}
                </p>
              </div>

              <div className="rounded-2xl border border-[#D7E7F1] bg-white p-7">
                <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#7B93A7]">
                  Model Benchmark
                </p>

                <div className="overflow-hidden rounded-2xl border border-[#D7E7F1]">
                  <div className="grid grid-cols-4 bg-[#F8FBFD] px-5 py-4 text-xs uppercase tracking-[0.18em] text-[#7B93A7]">
                    <span>Model</span>
                    <span>RMSE</span>
                    <span>MAE</span>
                    <span>MAPE</span>
                  </div>

                  {mlProject.modelResults.map((result) => (
                    <div
                      key={result.model}
                      className="grid grid-cols-4 border-t border-[#D7E7F1] px-5 py-4 text-sm text-[#5A7184]"
                    >
                      <span className="font-bold text-[#12344D]">
                        {result.model}
                      </span>
                      <span>{result.rmse}</span>
                      <span>{result.mae}</span>
                      <span>{result.mape}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E7F1] bg-white p-8">
              <div className="mb-7 flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7B93A7]">
                  Project Impact
                </p>

                <div className="h-2 w-2 rounded-full bg-[#00A3E0]" />
              </div>

              <div className="space-y-5">
                {mlProject.impact.map((item) => (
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

          <div className="mt-8 flex flex-wrap gap-3">
            {mlProject.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] px-4 py-2 text-sm font-medium text-[#5A7184]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default MLSystemsSection