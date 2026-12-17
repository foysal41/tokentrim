# Metrics: TokenTrim by Meterline

## North Star Metric

**Qualified Workloads Calculated per Week (QWCW)**

*A "Qualified Workload" = a workload calculation where:*
- User entered ≥ 2 distinct workloads (signals real production use)
- Total current monthly spend ≥ $2,000 (signals budget authority)
- User clicked "View Meterline Discount" or "Export Breakdown" (signals purchase intent)

**Why not DAU/WAU?** TokenTrim is a low-frequency, high-intent tool. Engineering leads calculate savings when Finance asks (monthly/quarterly), not daily. DAU would be near zero and misleading. QWCW captures *commercial signal* — each qualified workload is a potential Meterline pilot.

## Input Metrics That Drive QWCW

| Metric | Definition | Target (Month 3) | Why It Drives QWCW |
|--------|------------|------------------|-------------------|
| **Workload Completion Rate** | % of sessions that add ≥ 1 workload + click Calculate | 45% | Drop-off at builder = lost qualified leads |
| **Multi-Workload Rate** | % of calculating users with ≥ 2 workloads | 35% | Single workload = toy; multi = production |
| **High-Spend Rate** | % of calculations with current spend ≥ $2k/mo | 40% | Below $2k = no budget for Meterline pilot |

**QWCW = Weekly Visitors × Completion Rate × Multi-Workload Rate × High-Spend Rate**

Example (Month 3): 500 weekly visitors × 0.45 × 0.35 × 0.40 = **31.5 QWCW** → ~135/month → 10+ pilots at 8% conversion

## What to Instrument First (Priority Order)

1. **`workload_calculated`** (event)
   - Properties: `workload_count`, `total_current_spend`, `total_optimized_spend`, `savings_pct`, `provider_breakdown`, `quality_tiers_used`
   - Fires: On "Calculate Optimization Savings" click
   - *This single event feeds all three input metrics*

2. **`meterline_cta_click`** (event)
   - Properties: `cta_type` ("view_discount" | "export_breakdown" | "book_call"), `workload_id`, `estimated_discount_usd`
   - Fires: On any Meterline CTA click
   - *Direct purchase intent signal*

3. **`workload_builder_step`** (funnel)
   - Steps: `landing_view` → `builder_view` → `first_workload_added` → `calculate_clicked` → `results_viewed` → `meterline_cta_click`
   - *Identifies exact drop-off points*

4. **`returning_calculator`** (event, 7-day window)
   - Properties: `previous_workload_count`, `spend_change_pct`
   - *Measures iteration behavior — high intent*

**Stack:** Plausible (privacy-friendly, $9/mo) + custom events. No PII. All client-side.

## Pivot/Change Thresholds

| Metric | Threshold | Action |
|--------|-----------|--------|
| **Workload Completion Rate** | < 25% for 4 consecutive weeks | **Pivot:** Builder UX too complex. Ship "Plain English Intake" (natural language → workload JSON) as default entry point. |
| **High-Spend Rate** | < 20% for 6 consecutive weeks | **Pivot:** Attracting hobbyists, not buyers. Add "Enterprise only" gate: hide results until email captured + spend ≥ $2k verified. |
| **QWCW** | < 10/week by Month 3 | **Change direction:** Free tool not converting. Gate Meterline discount behind email + 15-min calibrate call. TokenTrim becomes lead magnet, not product. |
| **Meterline CTA Click Rate** | < 8% of calculations | **Pivot:** Value prop unclear. A/B test "See my 20% discount" vs "Talk to Meterline" vs "Export for CFO." |
| **Returning Calculator Rate** | < 15% at 7 days | **Investigate:** Not sticky. Add "Save & Share Report" (generates unique URL) + "Track spend over time" (localStorage history chart). |

**Single "Kill Metric":** If **QWCW < 5/week at Month 6** despite ≥ 2,000 weekly visitors → TokenTrim is a failed acquisition channel. Shut down or sell the calculator IP. Meterline pursues direct outbound only.