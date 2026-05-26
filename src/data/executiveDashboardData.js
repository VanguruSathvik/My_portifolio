import executiveKpiCsv from "./executive_kpi_data.csv?raw"

function parseCSV(csvText) {
  const lines = csvText.trim().split("\n")
  const headers = lines[0].split(",")

  return lines.slice(1).map((line) => {
    const values = line.split(",")

    const row = {}

    headers.forEach((header, index) => {
      row[header] = values[index]
    })

    return row
  })
}

const rawData = parseCSV(executiveKpiCsv)

const executiveDashboardData = rawData.map((row) => ({
  ...row,
  actual_value: Number(row.actual_value),
  target_value: Number(row.target_value),
  variance_pct: Number(row.variance_pct),
  downtime_hours: Number(row.downtime_hours),
  tool_utilization_pct: Number(row.tool_utilization_pct),
  yield_pct: Number(row.yield_pct),
  forecast_accuracy_pct: Number(row.forecast_accuracy_pct),
  inventory_risk_score: Number(row.inventory_risk_score),
  gross_margin_impact_pct: Number(row.gross_margin_impact_pct),
}))

export default executiveDashboardData