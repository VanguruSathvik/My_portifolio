import { motion } from "framer-motion"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Sankey,
  Tooltip,
  Treemap,
  XAxis,
  YAxis
} from "recharts"

const sankeyData = {
  nodes: [
    { name: "All Orders" },
    { name: "Consumer Segment" },
    { name: "Corporate Segment" },
    { name: "Home Office Segment" },
    { name: "Technology Sales" },
    { name: "Furniture Sales" },
    { name: "Office Supplies Sales" },
    { name: "Profitable Orders" },
    { name: "Loss-Making Orders" }
  ],
  links: [
    { source: 0, target: 1, value: 45 },
    { source: 0, target: 2, value: 32 },
    { source: 0, target: 3, value: 23 },
    { source: 1, target: 4, value: 24 },
    { source: 1, target: 6, value: 21 },
    { source: 2, target: 4, value: 18 },
    { source: 2, target: 5, value: 14 },
    { source: 3, target: 5, value: 11 },
    { source: 3, target: 6, value: 12 },
    { source: 4, target: 7, value: 34 },
    { source: 5, target: 8, value: 18 },
    { source: 6, target: 7, value: 29 }
  ]
}

const sunburstInnerData = [
  { name: "Technology", value: 42, fill: "#0076A8" },
  { name: "Furniture", value: 31, fill: "#00A3E0" },
  { name: "Office Supplies", value: 27, fill: "#8EC9E8" }
]

const sunburstOuterData = [
  { name: "Phones", value: 18, fill: "#005F86" },
  { name: "Copiers", value: 14, fill: "#0076A8" },
  { name: "Accessories", value: 10, fill: "#69B9DD" },
  { name: "Chairs", value: 16, fill: "#00A3E0" },
  { name: "Tables", value: 15, fill: "#5A9FBA" },
  { name: "Storage", value: 11, fill: "#8EC9E8" },
  { name: "Binders", value: 9, fill: "#BCDDEB" },
  { name: "Paper", value: 7, fill: "#D7E7F1" }
]

const waterfallData = [
  { name: "Revenue", value: 920, type: "base" },
  { name: "COGS", value: -420, type: "negative" },
  { name: "Discounts", value: -95, type: "negative" },
  { name: "Shipping", value: -70, type: "negative" },
  { name: "Returns", value: -45, type: "negative" },
  { name: "Profit", value: 290, type: "total" }
]

const radarData = [
  { metric: "Sales", value: 88 },
  { metric: "Profit", value: 74 },
  { metric: "Margin", value: 68 },
  { metric: "Retention", value: 81 },
  { metric: "Efficiency", value: 76 },
  { metric: "Growth", value: 84 }
]

const treemapData = [
  {
    name: "Business Portfolio",
    children: [
      { name: "Phones", size: 320, fill: "#0076A8" },
      { name: "Chairs", size: 250, fill: "#00A3E0" },
      { name: "Storage", size: 190, fill: "#5A9FBA" },
      { name: "Binders", size: 160, fill: "#8EC9E8" },
      { name: "Tables", size: 120, fill: "#BCDDEB" },
      { name: "Copiers", size: 210, fill: "#005F86" },
      { name: "Accessories", size: 175, fill: "#69B9DD" }
    ]
  }
]

function CustomTreemapContent(props) {
  const { x, y, width, height, name, fill } = props

  if (width < 55 || height < 35) {
    return null
  }

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={10}
        ry={10}
        fill={fill}
        stroke="#F5F9FC"
        strokeWidth={4}
      />

      <text
        x={x + 12}
        y={y + 24}
        fill="#ffffff"
        fontSize={13}
        fontWeight={700}
      >
        {name}
      </text>
    </g>
  )
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const item = payload[0]
  const name = label || item.name || item.payload?.name
  const value = item.value || item.payload?.value || item.payload?.size

  return (
    <div className="rounded-2xl border border-[#D7E7F1] bg-white px-4 py-3 shadow-[0_16px_40px_rgba(0,67,101,0.12)]">
      <p className="mb-1 text-sm font-bold text-[#12344D]">{name}</p>

      <p className="text-sm text-[#5A7184]">
        Value: <span className="font-bold text-[#0076A8]">{value}</span>
      </p>
    </div>
  )
}

function ChartCard({ eyebrow, title, description, delay = 0, children, wide }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay }}
      viewport={{ once: true }}
      className={`rounded-[32px] border border-[#D7E7F1] bg-white p-6 shadow-[0_18px_60px_rgba(0,67,101,0.08)] ${
        wide ? "xl:col-span-2" : ""
      }`}
    >
      <div className="mb-5">
        <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-[#0076A8]">
          {eyebrow}
        </p>

        <h4 className="text-3xl font-black tracking-[-0.03em] text-[#12344D]">
          {title}
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-[#5A7184]">
          {description}
        </p>
      </div>

      {children}
    </motion.article>
  )
}

function AdvancedChartsSection() {
  return (
    <div className="mt-20">
      <div className="mb-10 max-w-5xl">
        <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#0076A8]">
          Advanced Visual Analytics
        </p>

        <h3 className="mb-5 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.04em] text-[#12344D]">
          Custom advanced charts beyond standard dashboard views.
        </h3>

        <p className="max-w-4xl text-lg leading-relaxed text-[#5A7184]">
          Supporting visualizations designed directly in React to demonstrate
          executive storytelling, hierarchical analysis, profitability movement,
          operational scoring, and business portfolio composition.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard
          eyebrow="Flow Analysis"
          title="Revenue Sankey Flow"
          description="Shows how order volume flows from customer segments into product categories and final profit/loss outcomes."
        >
          <div className="h-[420px] rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <Sankey
                data={sankeyData}
                nodePadding={34}
                nodeWidth={20}
                linkCurvature={0.5}
                iterations={64}
                margin={{ top: 30, right: 140, bottom: 30, left: 120 }}
                node={(props) => {
                  const { x, y, width, height, payload } = props

                  return (
                    <g>
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        rx={8}
                        fill="#0076A8"
                        opacity={0.9}
                      />

                      <text
                        x={x + width + 12}
                        y={y + height / 2}
                        dominantBaseline="middle"
                        fill="#12344D"
                        fontSize={13}
                        fontWeight={700}
                      >
                        {payload.name}
                      </text>
                    </g>
                  )
                }}
                link={(props) => {
                  const {
                    sourceX,
                    targetX,
                    sourceY,
                    targetY,
                    sourceControlX,
                    targetControlX,
                    linkWidth,
                    payload
                  } = props

                  return (
                    <g>
                      <path
                        d={`
                          M${sourceX},${sourceY}
                          C${sourceControlX},${sourceY}
                          ${targetControlX},${targetY}
                          ${targetX},${targetY}
                        `}
                        fill="none"
                        stroke="#00A3E0"
                        strokeOpacity={0.25}
                        strokeWidth={linkWidth}
                        strokeLinecap="round"
                      />

                      <text
                        x={(sourceX + targetX) / 2}
                        y={(sourceY + targetY) / 2}
                        textAnchor="middle"
                        fill="#5A7184"
                        fontSize={11}
                        fontWeight={700}
                      >
                        {payload.value}
                      </text>
                    </g>
                  )
                }}
              >
                <Tooltip content={<CustomTooltip />} />
              </Sankey>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="Hierarchy Analysis"
          title="Category Sunburst"
          description="Breaks down business performance from total sales to categories and sub-categories using nested interactive rings."
          delay={0.06}
        >
          <div className="h-[420px] rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<CustomTooltip />} />

                <Pie
                  data={sunburstInnerData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={95}
                  paddingAngle={2}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {sunburstInnerData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>

                <Pie
                  data={sunburstOuterData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={108}
                  outerRadius={160}
                  paddingAngle={2}
                  label={({ name }) => name}
                  labelLine={false}
                >
                  {sunburstOuterData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>

                <text
                  x="50%"
                  y="48%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-[#12344D] text-[18px] font-black"
                >
                  Sales
                </text>

                <text
                  x="50%"
                  y="55%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-[#5A7184] text-[12px]"
                >
                  hierarchy
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="Financial Bridge"
          title="Profit Waterfall"
          description="Explains how revenue is reduced by cost, discounts, shipping, and returns to reach final profit."
          delay={0.12}
        >
          <div className="h-[390px] rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterfallData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D7E7F1" />

                <XAxis
                  dataKey="name"
                  tick={{ fill: "#5A7184", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#5A7184", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip content={<CustomTooltip />} />

                <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                  {waterfallData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.type === "negative"
                          ? "#8EC9E8"
                          : entry.type === "total"
                            ? "#005F86"
                            : "#00A3E0"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="Scorecard"
          title="Operating Performance Radar"
          description="Compares business health across revenue, margin, efficiency, retention, and growth dimensions."
          delay={0.18}
        >
          <div className="h-[390px] rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#D7E7F1" />

                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fill: "#5A7184", fontSize: 12 }}
                />

                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "#7B93A7", fontSize: 10 }}
                />

                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#0076A8"
                  fill="#00A3E0"
                  fillOpacity={0.28}
                  strokeWidth={3}
                />

                <Legend />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="Portfolio Mix"
          title="Sub-Category Profitability Treemap"
          description="Visualizes the relative contribution of major business sub-categories in a compact executive portfolio view."
          delay={0.24}
          wide
        >
          <div className="h-[440px] rounded-2xl border border-[#D7E7F1] bg-[#F8FBFD] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={treemapData}
                dataKey="size"
                nameKey="name"
                stroke="#F8FBFD"
                content={<CustomTreemapContent />}
              >
                <Tooltip content={<CustomTooltip />} />
              </Treemap>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}

function DashboardGallery() {
  return (
    <section
      id="dashboards"
      className="relative scroll-mt-28 overflow-hidden border-t border-[#D7E7F1] bg-[#F5F9FC] px-4 py-24 text-[#12344D] lg:px-10"
    >
      <div className="absolute right-[-160px] top-20 h-[420px] w-[420px] rounded-full bg-[#00A3E0]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12 max-w-5xl"
        >
          <p className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#0076A8]">
            Dashboard Gallery
          </p>

          <h2 className="mb-6 max-w-4xl text-6xl font-black leading-[0.92] tracking-[-0.05em] text-[#12344D]">
            Executive-ready Tableau analytics dashboard.
          </h2>

          <p className="max-w-4xl text-xl leading-relaxed text-[#5A7184]">
            Interactive business intelligence dashboard developed in Tableau
            Public for KPI tracking, sales analysis, profitability insights,
            regional performance monitoring, and executive reporting workflows.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[36px] border border-[#D7E7F1] bg-white p-6 shadow-[0_24px_80px_rgba(0,67,101,0.12)]"
        >
          <div className="mb-6 flex flex-col gap-5 border-b border-[#D7E7F1] pb-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="text-4xl font-black tracking-[-0.03em] text-[#12344D]">
                Superstore Performance Dashboard
              </h3>

              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#5A7184]">
                Embedded Tableau dashboard analyzing sales trends, regional
                performance, profitability, category analytics, and operational
                business KPIs using the Superstore dataset.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                "Tableau",
                "KPI Analytics",
                "Business Intelligence",
                "Executive Reporting",
                "Sales Analytics"
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#D7E7F1] bg-[#F8FBFD] px-4 py-2 text-sm font-medium text-[#5A7184]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[#D7E7F1] bg-[#F8FBFD]">
            <iframe
              title="Superstore Tableau Dashboard"
              src="https://public.tableau.com/views/SuperstoreSimpleDashboard_17798093614080/Dashboard1?:showVizHome=no&:embed=true&:toolbar=yes"
              width="100%"
              height="980"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </motion.div>

        <AdvancedChartsSection />
      </div>
    </section>
  )
}

export default DashboardGallery