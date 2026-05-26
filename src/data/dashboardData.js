export const featuredProject = {
  eyebrow: "Featured Project",
  title: "Predictive Maintenance & Operational Intelligence Platform",
  subtitle: "Industrial sensor analytics for anomaly detection and machine health monitoring.",
  description:
    "Built a machine health analytics system for industrial sensor data, transforming high-frequency vibration, acceleration, crest factor, and temperature readings into clean operational features for anomaly detection and monitoring.",
  problem:
    "Industrial extrusion equipment generated high-frequency sensor readings across multiple machines, but the data was noisy, fragmented, and difficult to monitor. Duplicate timestamps, missing intervals, inconsistent sensor scaling, and limited centralized visibility made it difficult to detect abnormal vibration patterns, temperature drift, and early signs of machine instability.",
  solution:
    "Developed a Python-based pipeline to clean multi-machine time-series data, engineer physical sensor values, aggregate second-level readings into one-minute operational windows, and generate machine-level health features. Applied per-machine anomaly detection workflows using Isolation Forest to identify abnormal operating behavior and produce dashboard-ready outputs for monitoring and review.",
  impact: [
    "Cleaned duplicate timestamps, missing intervals, and noisy machine sensor records",
    "Engineered vibration, acceleration, crest factor, and temperature features",
    "Aggregated second-level readings into one-minute machine health windows",
    "Generated dashboard-ready outputs for anomaly monitoring and operational review"
  ],
  stack: [
    "Python",
    "Pandas",
    "SQL",
    "Scikit-learn",
    "Isolation Forest",
    "Time Series",
    "Excel / Operational Logs",
    "Tableau"
  ],
  metrics: [
    { label: "Signal Cadence", value: "1-sec" },
    { label: "Aggregation Window", value: "1-min" },
    { label: "Machines", value: "12+" },
    { label: "ML Method", value: "Isolation Forest" }
  ]
}

export const dashboardProjects = [
  {
    title: "Manufacturing Operations Command Center",
    description:
      "A Tableau-style operations dashboard for monitoring throughput, downtime, utilization, quality yield, and production performance across manufacturing lines.",
    tags: ["Tableau", "Manufacturing KPIs", "Downtime Analysis"],
    metrics: [
      { label: "Throughput", value: "94.8%" },
      { label: "Downtime", value: "3.2h" },
      { label: "Yield", value: "98.1%" }
    ]
  },
  {
    title: "Supply Chain & Forecasting Intelligence",
    description:
      "A planning dashboard focused on inventory movement, demand trends, fulfillment risk, supplier bottlenecks, and forecast accuracy.",
    tags: ["Supply Chain", "Forecasting", "Planning Analytics"],
    metrics: [
      { label: "Forecast Accuracy", value: "91.4%" },
      { label: "Inventory Risk", value: "Low" },
      { label: "Open Bottlenecks", value: "7" }
    ]
  },
  {
    title: "Executive Operations Scorecard",
    description:
      "A leadership-ready scorecard showing KPI performance, goal vs actual movement, risk status, and recommended actions for executive reviews.",
    tags: ["Executive Reporting", "KPI Scorecard", "OKRs"],
    metrics: [
      { label: "OKR Health", value: "82%" },
      { label: "At Risk KPIs", value: "4" },
      { label: "Action Items", value: "11" }
    ]
  }
]

export const mlProjects = [
  {
    eyebrow: "Industrial ML",
    title: "Industrial Anomaly Detection System",
    description:
      "A machine learning pipeline that identifies unusual vibration, acceleration, and temperature patterns in industrial sensor data.",
    tags: ["Isolation Forest", "RobustScaler", "Sensor Analytics"],
    metrics: [
      { label: "Model Type", value: "Isolation Forest" },
      { label: "Data Cadence", value: "1-sec" },
      { label: "Status", value: "Stable" }
    ],
    visualType: "line"
  },
  {
    eyebrow: "Sports Analytics",
    title: "Basketball Performance Intelligence Engine",
    description:
      "A sports analytics model for forecasting player performance, comparing team efficiency, and identifying game-impact trends from historical basketball data.",
    tags: ["Forecasting", "Sports Analytics", "Model Evaluation"],
    metrics: [
      { label: "Prediction Target", value: "Player Output" },
      { label: "Model Focus", value: "Forecasting" },
      { label: "Status", value: "Evaluated" }
    ],
    visualType: "bars"
  }
]