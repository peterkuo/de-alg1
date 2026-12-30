# LAW-SPEC — `de-alg1` (`Germany` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `de-alg1`
- **Primary Model / Region**: `M06` · `DE` (`timeZone`: `Europe/Berlin`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2027-01-01`)
- **R0 Status**: `DRAFT`（獨立雙核通過後改為 `R0-VERIFIED` · Checked At: `2026-12-30`）
- **Rule pin**: DE.ALG1.2026.v1 / qualification (S1–S3), assessment (S4–S5, S8–S10), deduction (S5, S7, S11–S13), suspension (S3, S6). New Arbeitslosengeld rights only. Exclude Bürgergeld, continuing old rights and §3.3 special cases. Stop if service, law year, LAW_META or evidence differs. Offline parameter snapshot SHA-256 (UTF-8, no newline) `bec49d158335d6cc7424c339e95e5884018b1cdc4b7c6bb17a2eb678dc50bee0` over `DE.ALG1.2026.v1|qual=12/30|duration=12:6,16:8,20:10,24:12,30@50:15,36@55:18,48@58:24/60|short=6:3,8:4,10:5|BBG=8050,8450|deduct=20|PAP=20251112A2|KVZ=2.9|rate=60,67|month=30|quit=21,42,max(84,floor(D/4))`.
- **Review**: Primary texts and five independent checks for ordinary insured employees. Durations assume continuous eligibility without interruptions except as stated. Source windows describe use in this specification, including historical 2025 wages.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | SGB III, entitlement and unemployment | `2026-01-01` – `2026-12-31` | `in-force` | [§136](https://www.gesetze-im-internet.de/sgb_3/__136.html) [§137](https://www.gesetze-im-internet.de/sgb_3/__137.html) [§138](https://www.gesetze-im-internet.de/sgb_3/__138.html) |
| S2 | SGB III, qualifying period | `2026-01-01` – `2026-12-31` | `in-force` | [§142](https://www.gesetze-im-internet.de/sgb_3/__142.html) [§143](https://www.gesetze-im-internet.de/sgb_3/__143.html) |
| S3 | SGB III, duration, reductions and suspension | `2026-01-01` – `2026-12-31` | `in-force` | [§147](https://www.gesetze-im-internet.de/sgb_3/__147.html) [§148](https://www.gesetze-im-internet.de/sgb_3/__148.html) [§159](https://www.gesetze-im-internet.de/sgb_3/__159.html) |
| S4 | SGB III, rates, assessment and fictional earnings | `2026-01-01` – `2026-12-31` | `in-force` | [§149](https://www.gesetze-im-internet.de/sgb_3/__149.html) [§150](https://www.gesetze-im-internet.de/sgb_3/__150.html) [§151](https://www.gesetze-im-internet.de/sgb_3/__151.html) [§152](https://www.gesetze-im-internet.de/sgb_3/__152.html) |
| S5 | SGB III, standard deductions, payment, rounding and contribution base | `2026-01-01` – `2026-12-31` | `in-force` | [§153](https://www.gesetze-im-internet.de/sgb_3/__153.html) [§154](https://www.gesetze-im-internet.de/sgb_3/__154.html) [§338](https://www.gesetze-im-internet.de/sgb_3/__338.html) [§341](https://www.gesetze-im-internet.de/sgb_3/__341.html) |
| S6 | BA, duration instructions 148.1.4 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.arbeitsagentur.de/datei/fw-sgb-iii-148_ba036010.pdf#page=5` |
| S7 | BA, deductions instructions 153.1 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.arbeitsagentur.de/datei/fw-sgb-iii-153_ba043041.pdf#page=7` |
| S8 | BA, qualification and 365-day example | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/finanzielle-hilfen/arbeitslosengeld-anspruch-hoehe-dauer` |
| S9 | BMAS, social insurance limits 2026 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2026.html` |
| S10 | BMAS, historic limits for 2025 payroll | `2025-01-01` – `2025-12-31` | `in-force` | `https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2025.html` |
| S11 | BMG, average additional contribution 2026 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.bundesgesundheitsministerium.de/beitraege` |
| S12 | EStG, tax tariff and withholding | `2026-01-01` – `2026-12-31` | `in-force` | [§32a](https://www.gesetze-im-internet.de/estg/__32a.html) [§39b](https://www.gesetze-im-internet.de/estg/__39b.html) |
| S13 | BMF, corrected 12 November 2025 PAP 2026 Anlage 2, pp. 8–19 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2025-11-12-PAP-2026-anlage-2.pdf?__blob=publicationFile&v=4` |
| S14 | SGB VI, normal retirement age by birth cohort | `2026-01-01` – `2026-12-31` | `in-force` | [§35](https://www.gesetze-im-internet.de/sgb_6/__35.html) [§235](https://www.gesetze-im-internet.de/sgb_6/__235.html) |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

- **DE.ALG1.2026.v1 / qualification** (S1–S3, S8, S14). Ordinary eligibility requires at least 12 insured months in the preceding 30 months. For duration count eligible insurance in the extended frame (ordinarily 60 months), respecting exclusions and earlier claims. In the standard frame, the 60-month count must equal the 30-month count plus 0–30 older months. Choose the last row meeting both minima at creation of the right (§147(2)).

| Insured months ≥ | Completed age ≥ | Benefit months | Days |
|---:|---:|---:|---:|
| 12 | any | 6 | 180 |
| 16 | any | 8 | 240 |
| 20 | any | 10 | 300 |
| 24 | any | 12 | 360 |
| 30 | 50 | 15 | 450 |
| 36 | 55 | 18 | 540 |
| 48 | 58 | 24 | 720 |

- If ordinary qualification fails, §142(2) permits at least six months when most employment days in the frame came from insured contracts limited in advance to ≤14 weeks and prior 12-month earnings ≤1.5 × €47,460 = €71,190, subject to proof. Separate §147(3) table within the ordinary frame: 6–7 → 3 months, 8–9 → 4, 10–11 → 5. A residual entitlement under §147(4) can increase duration subject to the five-year test and age ceiling.
- **Assessment** (S4, S5, S8–S10). Full-month pension/unemployment insurance ceilings follow payroll period: €8,050 in 2025, €8,450 in 2026 (€101,400/year). Health/care ceiling €5,812.50/month (€69,750/year) in 2026 applies separately for tax provision.
- **Suspension** (S3, S6). Voluntary termination or culpable separation without good cause generally suspends payment from the next day for 12 weeks. Shorten to 3 weeks if the job would end within 6 weeks, or 6 weeks if within 12 weeks or in particular hardship. Deduct 21 or 42 days respectively. For 12 weeks deduct max(84, floor(original days ÷ 4)), rounding reduction in the claimant's favour. No such reduction if the separation event is over one year old when eligibility is met (§148(2)). Distinguish elapsed suspension from consumed entitlement.

### 3.2 Formula, Calculation Order & Statutory Rounding

1. **Assessment** (S4–S5). Use completed relevant insured payroll periods in the one-year frame ending on the last insured day. B = contributory gross ÷ covered pay days. Multiply before division and round to cents half up (§338) unless specifically overridden. Constant full employment for 365 days allows gross × 12 ÷ 365 for monthly gross after applicable caps.
2. **Deduction** (S5, S7, S9, S11–S13). Deduct rounded 20% of B plus daily standardized wage tax and solidarity surcharge. Use the PAP at the beginning of the year the right arose, applicable tax class (generally beginning-of-year, subject to §153 changes) and recorded class IV factor. No church tax or personal extra allowances.
3. PAP 2026 Anlage 2 general daily table: annualize B × 360 for tax only. Select €36 annual bands using the upper endpoint A = 36 × floor(360B ÷ 36) + 35.99. For the ordinary federal assumptions, R = min(A,101400), H = min(A,69750), P = (7% + 2.9% ÷ 2 + 1.8%) × H. Provision = ceiling in euros of 9.3% × R + max(P, min(1900, P + 1.3% × R)) in I–V. VI omits the unemployment component. Standard deductions I–V €1,230 + €36, II additionally €4,260, VI €0. For I–IV, floor nonnegative taxable euros after dividing by 2 in III, otherwise by 1. Apply §32a to x and floor the tax to euros before re-multiplying in III.

| Annual x (€) | Tariff T before truncation (S12) |
|---|---|
| 0–12,348 | 0 |
| 12,349–17,799 | (914.51y + 1400)y, y = (x − 12348)/10000 |
| 17,800–69,878 | (173.10z + 2397)z + 1034.87, z = (x − 17799)/10000 |
| 69,879–277,825 | 0.42x − 11135.63 |
| ≥277,826 | 0.45x − 19470.38 |

4. V/VI use PAP MST5-6, UP5-6: U(x) = larger of 14% minimum and twice the difference of taxes on 125% and 75% bases. Through €14,071 use U, up to €34,939 limit U to U(14071) + 42% of excess over €14,071. Above €34,939 start at U(34939), add 42% through €222,260 and 45% beyond. Apply PAP integer truncations at each marked step. Annual solidarity charge on applicable tax above €20,350 (€40,700 for III) is the lesser of 5.5% of the base and 11.9% of excess. Use PAP MSOLZ and UPANTEIL, divide annual amounts by 360 and truncate daily cents.
5. Daily benefit = round-half-up to cents of (B − 20% deduction − wage tax − solidarity charge) × 60%, or 67% with qualifying child (§149). Each full benefit month pays 30 daily amounts, partial months actual days (§154). A projection multiplies the rounded rate by remaining entitlement days.
- **Statutory Rules vs Local Conventions / Product Assumptions**: A constant monthly salary and unchanged eligibility are estimation assumptions. Actual net pay, annual income tax on gross, and a fixed 30-day salary divisor do not supply the statutory daily assessment.

### 3.3 Eligibility, Exceptions & Exclusions

- S1, S4, S14: require registration, unemployment, own efforts and availability for ≥15 hours/week. Combined side work ordinarily must be <15 hours/week. Rights end after the month of attaining statutory retirement age. For births in 1958–1963 the respective general ages are 66 years plus 0/2/4/6/8/10 months, then 67 from 1964. Earlier cohorts have already passed this limit in 2026. The 67% test requires a child under EStG §32(1),(3)–(5), including a qualifying spouse/partner's child if both fully taxable and not permanently separated.
- S2–S5: extend assessment to two years when <150 pay days (90 for short qualifying cases), or in qualifying hardship cases on request. If still insufficient, §152 fictional daily reference divisors by qualification are 300/360/450/600 (group 4 also has a minimum-wage safeguard). Refer special assessment, protected prior earnings, reduced availability, training, side income, earlier rights, multiple sanctions, cross-border cases and uncertain eligibility to the agency.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

Assume new rights on 1 July 2026, regular insured work, tax I, no previous claim. Cases 1–4 have 365 covered days and at least 12 recent months. At €912.50/month, B = €10,950 ÷ 365 = €30.00, tax band top €10,835.99 below allowance, no tax or solidarity charge. Daily net base €30 − €6 = €24.

1. **Case 1 (Ordinary minimum)**: age 30, 12 insured months, €912.50/month, no child or suspension → €24 × 60% = €14.40/day, €432/month, 180 × €14.40 = **€2,592.00**.
2. **Case 2 (Maximum duration and child)**: age 58, 48 months, €912.50/month, eligible child, 12-week separation → 720 − max(84,180) = 540 days, €24 × 67% = €16.08/day, €482.40/month, 540 × €16.08 = **€8,683.20**.
3. **Case 3 (Fractional reduction)**: age 50, 30 months, €912.50/month, no child, 12-week separation → 450 − floor(112.5) = 338 days, 338 × €14.40 = **€4,867.20**.
4. **Case 4 (Taxable, below age threshold)**: age 49, 30 months, €1,825/month, no child, 12-week separation → €21,900 ÷ 365 = €60, A = €21,635.99, provision = ceil(19.55% × A) = €4,230, x = floor(A − 1266 − 4230) = 16,139, y = 0.3791, annual tax €662, daily tax €1.83, solidarity €0. Rate = round((60 − 12 − 1.83) × 60%) = €27.70, €831/month. (360 − 90) × €27.70 = **€7,479.00**.
5. **Case 5 (Two different frames)**: age 40, 24 months in 60 but only 11 in 30, no qualifying short contracts → 11 < 12, no ordinary right, payable = **€0.00**.

---

## 5. Uncertainties & Open Questions

- **MISMATCH**. The 2026 metadata, five independent checks (including the 112-day reduction), age 55 with 36 months → 540 days and explicit date bounds agree. Tests accepted both endpoints and rejected 2025-12-31 and 2027-01-01. Short contracts, fictional assessment, side income and IV factor are expressly outside the product. Treat the voluntary-quit option only as a full 12-week scenario.
- **Historical ceiling** (S4, S5, S9, S10). With an entitlement date of 1 July 2026 and €8,450/month throughout July 2025–June 2026, contributory pay is 6 × €8,050 + 6 × €8,450 = €99,000. B = €271.23/day. The current calculation returns €277.81 by using the 2026 ceiling for all months. A single average cannot identify mixed payroll periods or monthly variation.
- **Retirement** (S1, S14). A claimant already aged 67 on 1 July 2026 was born no later than 1959 and is past the cutoff. For 30/48 insured months, €912.50/month, tax I, no child or suspension, the current calculation grants 720 days (€10,368) instead of zero. Exact birthdays are needed near retirement.
- **Inconsistent history** (S2, S3). For age 58 and 12 recent months, a standard 60-month frame allows at most 42 counted months. A 12/60 input currently produces 720 days. Require clarification of conflicting history.
- **Class III** (S12 §39b(2) sentence 5 no. 3(e), S13 MVSPHB). The product configuration specifies €3,000 instead of €1,900 for the combined unemployment allowance limit. No separate payout difference established for this parameter. Distinguish this parameter defect from the doubled class III solidarity exemption.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | 2026 new ALG I rights and payroll parameters | `verified-enacted-in-force` | S1–S13 | Recorded primary baseline for comparison, awaiting dual review. |
| `2026-12-30` | Claim year ceiling used for historical pay | `implementation-bug` | S4–S5, S9–S10 | Recorded €6.58 daily assessment excess for July claim. |
| `2026-12-30` | 67-year-old treated as eligible in 2026 | `implementation-bug` | S1, S14 | Recorded false 720-day entitlement. |
| `2026-12-30` | Inconsistent ordinary insurance windows accepted | `implementation-bug` | S2–S3 | Recorded missing consistency check. |
| `2026-12-30` | Class III provision limit differs from PAP | `implementation-bug` | S12–S13 | Parameter discrepancy only. All findings held for review, no calculation changes. |
