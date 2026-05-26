import csv
import random
from pathlib import Path

# This script generates clean, realistic executive KPI data
# for a Tableau-ready Operations Scorecard dashboard.

random.seed(42)

BASE_DIR = Path(__file__).resolve().parent
output_path = BASE_DIR.parent / "data" / "executive_kpi_data.csv"
output_path.parent.mkdir(parents=True, exist_ok=True)

months = [
    ("2025-01-01", "Q1", "January"),
    ("2025-02-01", "Q1", "February"),
    ("2025-03-01", "Q1", "March"),
    ("2025-04-01", "Q2", "April"),
    ("2025-05-01", "Q2", "May"),
    ("2025-06-01", "Q2", "June"),
    ("2025-07-01", "Q3", "July"),
    ("2025-08-01", "Q3", "August"),
    ("2025-09-01", "Q3", "September"),
    ("2025-10-01", "Q4", "October"),
    ("2025-11-01", "Q4", "November"),
    ("2025-12-01", "Q4", "December"),
]

lines = {
    "New York": ["NY-Line-A", "NY-Line-B"],
    "Texas": ["TX-Line-A", "TX-Line-B"],
    "California": ["CA-Line-A", "CA-Line-B"],
}

kpis = [
    ("On-Time Delivery", "Operations", 94),
    ("Forecast Accuracy", "Planning", 92),
    ("Tool Utilization", "Manufacturing", 90),
    ("Cycle Time", "Operations", 4.0),
    ("Quality Yield", "Quality", 97),
    ("Downtime Hours", "Manufacturing", 4.0),
    ("Inventory Risk", "Supply Chain", 30),
    ("Gross Margin Impact", "Operations", 2.0),
]


def get_status_and_risk(kpi_name, actual, target):
    # For these KPIs, lower values are better.
    lower_is_better = ["Downtime Hours", "Cycle Time", "Inventory Risk"]

    if kpi_name in lower_is_better:
        variance_pct = ((target - actual) / target) * 100
    else:
        variance_pct = ((actual - target) / target) * 100

    abs_variance = abs(variance_pct)

    # Calibrated for executive dashboard storytelling:
    # mostly healthy, some warnings, few criticals.
    if abs_variance <= 6:
        return variance_pct, "Healthy", "Low"
    if abs_variance <= 12:
        return variance_pct, "Warning", "Medium"
    return variance_pct, "Critical", "High"


def get_recommendation(issue_category, risk_level):
    actions = {
        "Delivery": "Review fulfillment constraints and confirm recovery plan.",
        "Forecast": "Recalibrate planning assumptions using recent demand movement.",
        "Utilization": "Review maintenance cycle and rebalance production load.",
        "Cycle Time": "Identify process bottlenecks and reduce queue time.",
        "Yield": "Inspect calibration process and review quality checkpoints.",
        "Downtime": "Investigate recurring downtime source and maintenance timing.",
        "Inventory": "Adjust safety stock and review supplier risk exposure.",
        "Margin": "Review cost drivers and prioritize high-impact efficiency actions.",
    }

    if risk_level == "Low":
        return "Maintain current operating rhythm."

    return actions[issue_category]


def issue_category_for_kpi(kpi_name):
    mapping = {
        "On-Time Delivery": "Delivery",
        "Forecast Accuracy": "Forecast",
        "Tool Utilization": "Utilization",
        "Cycle Time": "Cycle Time",
        "Quality Yield": "Yield",
        "Downtime Hours": "Downtime",
        "Inventory Risk": "Inventory",
        "Gross Margin Impact": "Margin",
    }

    return mapping[kpi_name]


rows = []
previous_values = {}

for month_index, (date_value, quarter, month_name) in enumerate(months):
    for plant, production_lines in lines.items():
        for line in production_lines:
            # Plant story:
            # California performs strongest, New York is steady,
            # Texas has occasional operational instability.
            plant_bias = {
                "California": 1.4,
                "New York": 0.4,
                "Texas": -0.8,
            }[plant]

            for kpi_name, business_unit, target in kpis:
                seasonal_effect = 0.8 if month_index in [2, 5, 8, 11] else 0

                if kpi_name == "On-Time Delivery":
                    actual = random.normalvariate(95 + plant_bias + seasonal_effect, 1.4)

                elif kpi_name == "Forecast Accuracy":
                    actual = random.normalvariate(93 + plant_bias, 1.8)

                elif kpi_name == "Tool Utilization":
                    actual = random.normalvariate(91 + plant_bias, 2.0)

                elif kpi_name == "Cycle Time":
                    actual = random.normalvariate(3.9 - (plant_bias / 12), 0.22)

                elif kpi_name == "Quality Yield":
                    actual = random.normalvariate(97.5 + (plant_bias / 3), 0.55)

                elif kpi_name == "Downtime Hours":
                    actual = random.normalvariate(3.7 - (plant_bias / 3), 0.75)

                elif kpi_name == "Inventory Risk":
                    actual = random.normalvariate(28 - plant_bias, 3.8)

                else:
                    actual = random.normalvariate(1.7 + (plant_bias / 8), 0.45)

                # Controlled operational events for storytelling.
                if plant == "Texas" and month_name in ["February", "August"]:
                    if kpi_name == "Downtime Hours":
                        actual += 1.8
                    elif kpi_name == "Tool Utilization":
                        actual -= 3.2
                    elif kpi_name == "On-Time Delivery":
                        actual -= 2.5

                if plant == "New York" and month_name in ["March", "October"]:
                    if kpi_name == "Forecast Accuracy":
                        actual -= 4.5
                    elif kpi_name == "Inventory Risk":
                        actual += 5.0

                if plant == "California" and month_name in ["June", "September"]:
                    if kpi_name in ["Quality Yield", "On-Time Delivery", "Tool Utilization"]:
                        actual += 1.2

                actual = round(actual, 2)

                variance_pct, status, risk_level = get_status_and_risk(
                    kpi_name, actual, target
                )

                previous_key = f"{plant}-{line}-{kpi_name}"
                previous_actual = previous_values.get(previous_key)

                if previous_actual is None:
                    trend_direction = "Stable"
                elif actual > previous_actual:
                    trend_direction = "Up"
                elif actual < previous_actual:
                    trend_direction = "Down"
                else:
                    trend_direction = "Stable"

                previous_values[previous_key] = actual

                issue_category = issue_category_for_kpi(kpi_name)

                rows.append({
                    "date": date_value,
                    "quarter": quarter,
                    "month": month_name,
                    "plant": plant,
                    "production_line": line,
                    "business_unit": business_unit,
                    "kpi_name": kpi_name,
                    "actual_value": actual,
                    "target_value": target,
                    "variance_pct": round(variance_pct, 2),
                    "status": status,
                    "trend_direction": trend_direction,
                    "risk_level": risk_level,
                    "owner": business_unit,
                    "issue_category": issue_category,
                    "recommended_action": get_recommendation(issue_category, risk_level),
                    "downtime_hours": round(max(0.3, random.normalvariate(3.7, 0.8)), 2),
                    "tool_utilization_pct": round(random.normalvariate(91, 2.2), 2),
                    "yield_pct": round(random.normalvariate(97.4, 0.6), 2),
                    "forecast_accuracy_pct": round(random.normalvariate(92.5, 1.8), 2),
                    "inventory_risk_score": round(random.normalvariate(28, 4), 2),
                    "gross_margin_impact_pct": round(random.normalvariate(1.7, 0.45), 2),
                })

fieldnames = list(rows[0].keys())

with open(output_path, "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(rows)

print(f"Generated {len(rows)} rows at {output_path}")