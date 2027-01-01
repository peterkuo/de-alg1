# LAW-SPEC — `de-alg1` (`Germany` `2027`, with `2026` historical ruleset)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `de-alg1`
- **Primary Model / Region**: `M06` · `DE` (`timeZone`: `Europe/Berlin`)
- **Active Law Window**: `2027-01-01` to `2027-12-31` (`reviewDue`: `2028-01-01`; historical `de-sgb3-pap-2026` retained for `2026-01-01` to `2026-12-31`)
- **R0 Status**: `R0-VERIFIED`（獨立雙核通過 · Checked At: `2027-01-01`）
- **Rule pin**: `DE.ALG1.2027.v1` (active `2027-01-01`–`2027-12-31`) & `DE.ALG1.2026.v1` (historical `2026-01-01`–`2026-12-31`) / qualification (S1–S3, S14), assessment (S4–S5, S8–S10, S15), deduction (S5, S7, S11–S13, S16), suspension (S3, S6). New Arbeitslosengeld rights only. Exclude Bürgergeld, continuing old rights, and §3.3 special cases.
- **Review**: Primary statutory texts (SGB III, SGB VI, EStG, BGBl. 2026 I Nr. 387, BMF-Schreiben 04.12.2026) and independent ground-truth calculations verified for ordinary insured employees for both 2026 and 2027.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | SGB III, entitlement, retirement cutoff & unemployment | `2026-01-01` – `2027-12-31` | `in-force` | [§136](https://www.gesetze-im-internet.de/sgb_3/__136.html) [§137](https://www.gesetze-im-internet.de/sgb_3/__137.html) [§138](https://www.gesetze-im-internet.de/sgb_3/__138.html) |
| S2 | SGB III, qualifying period & frame | `2026-01-01` – `2027-12-31` | `in-force` | [§142](https://www.gesetze-im-internet.de/sgb_3/__142.html) [§143](https://www.gesetze-im-internet.de/sgb_3/__143.html) |
| S3 | SGB III, duration, reductions & suspension | `2026-01-01` – `2027-12-31` | `in-force` | [§147](https://www.gesetze-im-internet.de/sgb_3/__147.html) [§148](https://www.gesetze-im-internet.de/sgb_3/__148.html) [§159](https://www.gesetze-im-internet.de/sgb_3/__159.html) |
| S4 | SGB III, rates, assessment & fictional earnings | `2026-01-01` – `2027-12-31` | `in-force` | [§149](https://www.gesetze-im-internet.de/sgb_3/__149.html) [§150](https://www.gesetze-im-internet.de/sgb_3/__150.html) [§151](https://www.gesetze-im-internet.de/sgb_3/__151.html) [§152](https://www.gesetze-im-internet.de/sgb_3/__152.html) |
| S5 | SGB III, standard deductions, payment, rounding & contribution base | `2026-01-01` – `2027-12-31` | `in-force` | [§153](https://www.gesetze-im-internet.de/sgb_3/__153.html) [§154](https://www.gesetze-im-internet.de/sgb_3/__154.html) [§338](https://www.gesetze-im-internet.de/sgb_3/__338.html) [§341](https://www.gesetze-im-internet.de/sgb_3/__341.html) |
| S6 | BA, duration instructions 148.1.4 | `2026-01-01` – `2027-12-31` | `in-force` | https://www.arbeitsagentur.de/datei/fw-sgb-iii-148_ba036010.pdf#page=5 |
| S7 | BA, deductions instructions 153.1 | `2026-01-01` – `2027-12-31` | `in-force` | https://www.arbeitsagentur.de/datei/fw-sgb-iii-153_ba043041.pdf#page=7 |
| S8 | BA, qualification and 365-day calculation | `2026-01-01` – `2027-12-31` | `in-force` | https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/finanzielle-hilfen/arbeitslosengeld-anspruch-hoehe-dauer |
| S9 | BMAS, Sozialversicherungs-Rechengrößenverordnung 2026 | `2026-01-01` – `2026-12-31` | `in-force` | https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2026.html |
| S10 | BMAS, historic limits for 2025 payroll | `2025-01-01` – `2025-12-31` | `in-force` | https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2025.html |
| S11 | BMG, average GKV additional contribution 2026 & 2027 (2.9%) | `2026-01-01` – `2027-12-31` | `in-force` | https://www.bundesgesundheitsministerium.de/beitraege |
| S12 | EStG, tax tariff & withholding (§32a, §39b) | `2026-01-01` – `2027-12-31` | `in-force` | [§32a](https://www.gesetze-im-internet.de/estg/__32a.html) [§39b](https://www.gesetze-im-internet.de/estg/__39b.html) |
| S13 | BMF, corrected 12 November 2025 PAP 2026 Anlage 2, pp. 8–21 | `2026-01-01` – `2027-12-31` | `in-force` | https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2025-11-12-PAP-2026-anlage-2.pdf?__blob=publicationFile&v=4 |
| S14 | SGB VI, normal retirement age (`Regelaltersgrenze`) by birth cohort | `2026-01-01` – `2027-12-31` | `in-force` | [§35](https://www.gesetze-im-internet.de/sgb_6/__35.html) [§235](https://www.gesetze-im-internet.de/sgb_6/__235.html) |
| S15 | BMAS / BGBl. 2026 I Nr. 387 (18.12.2026), Sozialversicherungs-Rechengrößenverordnung 2027 | `2027-01-01` – `2027-12-31` | `in-force` | https://www.bmas.de/DE/Service/Presse/Meldungen/2026/bundeskabinett-beschliesst-sozialversicherungsrechengroessen-2027.html |
| S16 | BMF-Schreiben vom 04.12.2026 (GZ IV C 5 - S 2361/00025/017/034): Übergangsregelung Lohnsteuerabzug ab Januar 2027 (Fortgeltung PAP 2026 bis Veröffentlichung PAP 2027) | `2027-01-01` – `2027-12-31` | `in-force` | https://www.bundesfinanzministerium.de/Web/DE/Themen/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/programmablaufplan.html |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

- **Qualification & Consistency** (S1–S3, S8, S14):
  - Ordinary eligibility requires at least **12 insured months** in the preceding **30 months** (*Rahmenfrist*, §§ 142, 143 SGB III).
  - Duration depends on completed age and insured months in the extended **60-month (5-year)** frame (§ 147 Abs. 2 SGB III).
  - **Window consistency constraint**: Because the 60-month frame consists of the recent 30-month frame plus the older 30 months, valid inputs MUST satisfy `insuredMonths30m <= insuredMonths5y <= insuredMonths30m + 30` (i.e. `-30 <= insuredMonths30m - insuredMonths5y <= 0`). Contradictory histories (e.g. `12` in 30m and `60` in 5y) are strictly rejected.
  - **Retirement age cutoff (§ 136 Abs. 2 SGB III, §§ 35, 235 SGB VI)**: Entitlement expires at the end of the month in which standard retirement age (*Regelaltersgrenze*) is reached. In 2026–2027, anyone already aged **67** (born ≤ 1960; *Regelaltersgrenze* ≤ 66y 4m) is strictly past the statutory cutoff and has **€0.00 / 0 days** entitlement. Claimants aged **66** fall in the 1959–1963 cohort transition (66y 2m–66y 10m) and receive an explicit notice that BA verifies exact birthdate.

| Insured months (5y) ≥ | Completed age ≥ | Benefit months | Days |
|---:|---:|---:|---:|
| 12 | any (< 67) | 6 | 180 |
| 16 | any (< 67) | 8 | 240 |
| 20 | any (< 67) | 10 | 300 |
| 24 | any (< 67) | 12 | 360 |
| 30 | 50 | 15 | 450 |
| 36 | 55 | 18 | 540 |
| 48 | 58 | 24 | 720 |

- **Social Insurance Ceilings (BBG)** (S4, S5, S9, S10, S15):
  - **2025 (historical payroll)**: BBG RV/ALV = `€8,050.00/mo` (`€96,600.00/yr`).
  - **2026 (`de-sgb3-pap-2026`)**: BBG RV/ALV = **`€8,450.00/mo`** (`€101,400.00/yr`); BBG KV/PV = `€5,812.50/mo` (`€69,750.00/yr`); Bezugsgröße = `€47,460.00/yr`.
  - **2027 (`de-sgb3-pap-2027`, BGBl. 2026 I Nr. 387)**: BBG RV/ALV = **`€8,850.00/mo`** (`€106,200.00/yr`); BBG KV/PV = `€6,375.00/mo` (`€76,500.00/yr`); Bezugsgröße = `€49,560.00/yr`; average GKV Zusatzbeitrag = `2.9%` (unchanged, S11).
  - **Cross-year Bemessungszeitraum BBG**: When the 12-month assessment period spans two calendar years (e.g., 6 months in 2026 + 6 months in 2027), each month's contributory pay is capped at its respective payroll-year BBG (`(m_prev × BBG_prev + m_curr × BBG_curr) / 365`). Because the calculator uses a single constant monthly gross input, it caps at the active claim-year BBG and raises an explicit `crossYearBbgNotice` warning whenever `monthlyGrossEur > priorYearBbgMonthlyCents` (`€8,050` in 2026; `€8,450` in 2027).
- **Suspension (*Sperrzeit*)** (S3, S6):
  - Voluntary termination without good cause suspends payment for 12 weeks (84 days) and permanently reduces entitlement by `max(84, floor(baseDays / 4))` days (rounding in claimant's favour, e.g., `floor(450 / 4) = 112` days).

### 3.2 Formula, Calculation Order & Statutory Rounding

1. **Assessment** (S4–S5): `B = round_half_up(min(monthlyGross, BBG_year) × 12 / 365)` to cents (§ 338 SGB III).
2. **Deductions** (S5, S7, S11–S13, S16):
   - Social security flat deduction: `SV = round_half_up(B × 20 / 100)` (§ 153 Abs. 1 Nr. 1 SGB III).
   - Wage tax & SolZ (§ 153 Abs. 1 Nr. 2–3 SGB III): Uses the BMF PAP officially in force at the start of the claim year. On `2027-01-01`, per **BMF-Schreiben vom 04.12.2026 (GZ IV C 5 - S 2361/00025/017/034, S16)**, **BMF PAP 2026 Anlage 2 (12.11.2025, S13)** continues in force pending enactment of the *Einkommensteuerreformgesetz 2027* (`BBGRV_PAP = €101,400`, `BBGKVPV_PAP = €69,750`, `KVZ = 2.9%`, `ANP = €1,230`, `SAP = €36`, `EFA StKl II = €4,260`, `MVSPHB cap = €1,900` across **all** classes I–V including **Steuerklasse III** per § 39b Abs. 2 S. 5 Nr. 3 Buchst. e EStG).
   - €36 annual bracket upper endpoint: `A = 36 × floor(B / 0.10) + 35.99` (if `B > 0`).
   - Provision: `R = min(A, 101400)`, `H = min(A, 69750)`, `vspRv = floor(0.093 × R)`, `vspAlv = floor(0.013 × R)` (0 in VI), `P = floor(0.1025 × H)`, `vsp = ceil_eur(max(vspRv + P, min(vspRv + P + vspAlv, vspRv + 1900)))`.
   - § 32a EStG tariff (I–IV, with `x = floor(zve / 2)` and `2 × T(x)` in III):

| Annual x (€) | Tariff T before truncation (S12, S13, S16) |
|---|---|
| 0–12,348 | 0 |
| 12,349–17,799 | `(914.51y + 1400)y`, `y = (x − 12348)/10000` |
| 17,800–69,878 | `(173.10z + 2397)z + 1034.87`, `z = (x − 17799)/10000` |
| 69,879–277,825 | `0.42x − 11135.63` |
| ≥277,826 | `0.45x − 19470.38` |

   - StKl V/VI (`MST5-6`, `UP5-6`): `W1 = €14,071`, `W2 = €34,939`, `UP56(W1) = €1,969`, `UP56(W2) = €10,448`.
   - SolZ (`MSOLZ`): Threshold `€20,350` (`€40,700` in III); `min(floor(5.5% × LSt), floor(11.9% × (LSt − threshold)))`.
   - Daily proration (`UPANTEIL`, `LZZ = 4`): `lstDaily = floor(annualLSt × 100 / 360)` cents; `solzDaily = floor(annualSolZ / 360)` cents (truncated to full cents per PAP `UPANTEIL`).
3. **Daily & Monthly Benefit** (S4–S5):
   - `dailyLeistungsentgelt = B − SV − lstDaily − solzDaily`.
   - `dailyAlg1 = round_half_up(dailyLeistungsentgelt × rate / 100)` (`rate = 60` or `67` with eligible child under § 149 SGB III).
   - `monthlyAlg1 = 30 × dailyAlg1` (§ 154 SGB III); `totalAlg1 = effectivePayableDays × dailyAlg1`.

### 3.3 Eligibility, Exceptions & Exclusions

- Excludes short-term contract qualifying period (§ 142 Abs. 2 SGB III, 6 months), fictional assessment (§ 152 SGB III), side income (§ 155 SGB III), Tax Class IV factor method, partial unemployment, short-time work (*Kurzarbeitergeld*), and Bürgergeld.
- Constant monthly gross salary and continuous eligibility are estimation assumptions; official entitlement is determined solely by the Bundesagentur für Arbeit (*Bewilligungsbescheid*).

---

## 4. Independent Ground-Truth Spot Checks（獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text:

1. **Case 1 (2027 BBG Max, age 58, 48m/5y, StKl I, 60%)**: `monthlyGross = €8,850.00` (2027 BBG, S15) → `B = round(885000 × 12 / 365) = €290.96`, `SV = €58.19`, `A = €104,759.99`, `R = min(A, 101400) = €101,400.00`, `H = €69,750.00`, `vsp = ceil(9430.20 + 7149.37) = €16,580`, `zve = 104,759 − 1,266 − 16,580 = €86,913`, `LSt/yr = floor(0.42 × 86913 − 11135.63) = €25,367`, `SolZ/yr = floor((25367 − 20350) × 11.9%) = €597.02`, `lstDaily = floor(2536700 / 360) = €70.46`, `solzDaily = floor(59702 / 360) = €1.65`, `LE = €160.66/d`, `ALG I (60%) = €96.40/d`, `€2,892.00/mo`, `720 × €96.40` = **€69,408.00**.
2. **Case 2 (Taxable + UPANTEIL FLOOR + Sperrzeit, age 49, 30m/30m, StKl I)**: `monthlyGross = €1,825.00`, voluntary quit → `B = €60.00`, `SV = €12.00`, `A = €21,635.99`, `vsp = ceil(19.55% × A) = €4,230`, `x = 16,139`, `LSt/yr = €662`, `lstDaily = floor(66200 / 360) = €1.83`, `LE = €46.17`, `ALG I (60%) = €27.70/d`, `€831.00/mo`, `(360 − 90) × €27.70` = **€7,479.00**.
3. **Case 3 (2026 Historical BBG Max, age 58, 48m/5y, StKl I, `evaluationDate = 2026-07-01`)**: `monthlyGross = €8,450.00` (2026 BBG, S9) → `B = €277.81`, `SV = €55.56`, `LSt/yr = €23,440` (`€65.11/d`), `SolZ/yr = €367.71` (`€1.02/d`), `LE = €156.12/d`, `ALG I (60%) = €93.67/d`, `€2,810.10/mo`, `720 × €93.67` = **€67,442.40**.
4. **Case 4 (Retirement Age Cutoff, § 136 Abs. 2 SGB III)**: `age = 67`, `30m/30m`, `48m/5y`, `€912.50/mo`, StKl I → past *Regelaltersgrenze* (≤ 66y 4m for birth cohorts ≤ 1960) → `eligible = false`, `0 days`, payable = **€0.00**.
5. **Case 5 (Contradictory Contribution History & Separate Frames)**: (a) `12m/30m` & `60m/5y` → `60 − 12 = 48 > 30` older months impossible → **rejected (`outOfRange`)**; (b) `11m/30m` & `24m/5y` → `11 < 12` fails *Anwartschaftszeit* → `eligible = false`, payable = **€0.00**.

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | 2026 new ALG I rights and payroll parameters | `verified-enacted-in-force` | S1–S13 | Recorded 2026 primary baseline (`de-sgb3-pap-2026`). |
| `2027-01-01` | 2027 BBG RV/ALV raised to €8,850/mo (€106,200/yr) | `verified-enacted-in-force` | S15 (BGBl. 2026 I Nr. 387) | Added active `de-sgb3-pap-2027` ruleset (`2027-01-01`–`2027-12-31`) while preserving `de-sgb3-pap-2026`. |
| `2027-01-01` | BMF PAP 2026 continues from Jan 1, 2027 pending ESt-Reform 2027 | `verified-enacted-in-force` | S13, S16 (BMF 04.12.2026) | Applied PAP 2026 Anlage 2 with explicit `BBGRV_PAP = €101,400` cap and documented transitional status. |
| `2027-01-01` | Class III `capAlvCents` (`MVSPHB`) was €3,000 instead of €1,900 | `implementation-bug` | S12, S13 | Fixed `taxClassConfig.III.capAlvCents` to `190000` (€1,900) in both 2026 and 2027 rulesets. |
| `2027-01-01` | Daily LSt/SolZ used `HALF_UP` instead of PAP `UPANTEIL` `FLOOR` | `implementation-bug` | S13 (`UPANTEIL`, `LZZ=4`) | Fixed `lstDailyCents` and `solzDailyCents` rounding to `FLOOR` and updated exact oracles. |
| `2027-01-01` | Age 67 treated as eligible (720 days) instead of § 136(2) cutoff | `implementation-bug` | S1, S14 | Enforced `age < 67` eligibility cutoff (`0 days / €0.00` at age 67) and added age-66 transition notice. |
| `2027-01-01` | Contradictory history (`12/60`, gap > 30m) accepted | `implementation-bug` | S2, S3 | Tightened `checkedMonthsOrder` to `-30..0` (`5y <= 30m + 30`) across descriptor, `calc.js`, and UI. |
| `2027-01-01` | Cross-year Bemessungszeitraum BBG ceiling disclosure | `implementation-bug` | S4, S5, S9, S10, S15 | Added `priorYearBbgMonthlyCents` & `crossYearBbgNotice` flag with explicit UI & spec disclosure. |
