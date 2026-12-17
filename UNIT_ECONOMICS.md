# Unit Economics: TokenTrim by Meterline

## Customer Lifetime Value (LTV)

**Assumptions:**
- Meterline takes 20% of *optimized* spend as revenue share (the "Meterline Discount" lever)
- Average TokenTrim user manages **$18,000/mo** LLM spend across 3 workloads (based on Series A/B engineering lead profile)
- TokenTrim achieves **52% average optimization** (model downgrade 28% + caching 12% + batch 8% + routing 4%)
- Optimized spend = $18,000 × 0.48 = **$8,640/mo**
- Meterline revenue = 20% × $8,640 = **$1,728/mo per customer**
- Gross margin on revenue share: **85%** (payment processing 2.9% + 30¢, negligible support cost)
- Monthly contribution margin = $1,728 × 0.85 = **$1,469/mo**
- Annual contribution = $1,469 × 12 = **$17,628/year**
- Churn: 10% annual (low — switching cost is re-negotiating provider contracts)
- **LTV = Annual contribution / Annual churn = $17,628 / 0.10 = $176,280**

> **Conservative LTV: $150,000** (accounting for 15% expansion revenue upsell to Meterline managed optimization)

## Customer Acquisition Cost (CAC) per Channel

| Channel | Cost | Conversions (30 days) | CAC |
|---------|------|----------------------|-----|
| Discord/Community organic | $0 (20 hrs founder time @ $150/hr = $3,000) | 25 | **$120** |
| Reddit/SEO organic | $0 (10 hrs @ $150/hr = $1,500) | 15 | **$100** |
| Personalized DM outreach | $0 (40 hrs @ $150/hr = $6,000) | 20 | **$300** |
| Case study/content | $0 (15 hrs @ $150/hr = $2,250) | 20 | **$113** |
| Loom demo/X thread | $0 (8 hrs @ $150/hr = $1,200) | 10 | **$120** |
| **Blended (first 100)** | **$13,950** | **90** | **$155** |

> **Blended CAC: ~$150** (all founder time, no paid spend)

## Required Conversion Funnel to Profitability

```
TokenTrim Workload Calculated → "View Meterline Discount" Click → Calendly Book → Signed LOI → First Month Revenue
```

| Stage | Volume (per 100 workloads) | Rate | Notes |
|-------|---------------------------|------|-------|
| Workload Calculated | 100 | — | Free tool usage |
| Click "Meterline Discount" CTA | 35 | **35%** | High intent signal |
| Book Calendly Call | 12 | **34% of clicks** | "Want this 20% for real?" |
| Signed LOI (pilot) | 5 | **42% of calls** | 3-month pilot, $5k/mo min |
| Paying Customer (Month 1 revenue) | 4 | **80% of LOIs** | 1 drops post-pilot |

**Profitability check:**
- 4 paying customers × $1,469/mo contribution = $5,876/mo
- Founder sales time: 60 hrs/mo @ $150 = $9,000/mo
- **Break-even at 7 paying customers** ($9,000 / $1,469 = 6.1)
- **Target: 10 paying customers by Month 3** = $14,690/mo contribution vs $9,000 time cost

## $1M ARR in 18 Months — The Math

**Revenue model:** Meterline takes 20% of *optimized* spend. ARR = Σ(0.20 × optimized_monthly_spend × 12) across all customers.

### Required Customer Base

| Month | New Customers | Cumulative | Avg Optimized Spend | Monthly Revenue | ARR Run Rate |
|-------|--------------|------------|---------------------|-----------------|--------------|
| 1–3 | 10 | 10 | $8,640 | $17,280 | $207K |
| 4–6 | 15 | 25 | $9,200 | $46,000 | $552K |
| 7–9 | 20 | 45 | $10,000 | $90,000 | $1.08M |
| 10–12 | 25 | 70 | $11,000 | $154,000 | $1.85M |
| 13–15 | 30 | 100 | $12,000 | $240,000 | $2.88M |
| 16–18 | 35 | 135 | $13,500 | $364,500 | **$4.37M** |

**At Month 9: 45 customers × $10,000 optimized × 20% × 12 = $1,080,000 ARR**

### What Must Be True

1. **TokenTrim → Meterline conversion ≥ 8% of active workloads** (currently modeling 4/100 = 4%; need 2× improvement via in-product "Calculate my real discount" flow)
2. **Average optimized spend grows to $10k/mo by Month 9** (upsell: multi-workload, enterprise features, Meterline-negotiated enterprise rates)
3. **Churn stays ≤ 10% annually** (contract lock-in via Meterline-negotiated provider agreements)
4. **CAC stays ≤ $300 blended** (organic/content scales; paid not needed until Month 12)
5. **Founder sales capacity → hire 1 AE by Month 6** (at 45 customers, 60 hrs/mo unsustainable)

### Sensitivity Analysis

| Variable | Pessimistic | Base | Optimistic |
|----------|-------------|------|------------|
| Conversion (workload → paying) | 4% | 8% | 12% |
| Avg optimized spend | $7,000 | $10,000 | $14,000 |
| Month to $1M ARR | Never | **Month 9** | Month 6 |
| 18-mo ARR | $420K | **$4.4M** | $9.1M |

**Key lever:** In-product conversion flow. Every 1% improvement in workload→paying cuts months-to-$1M by ~1.5.