# Knowledge — `de-alg1` (Germany ALG I 2027 + 2026 Historical)

## 🎯 願景、憲法與真人原話
- M06 Unemployment Insurance (`DE-National`, `EUR`, `(A)`-class `data-region="DE"`, bilingual `[de, en]` + 18-language `directory-names.json`).
- Pure deterministic `BigInt` calculation engine (`calculator-kit` descriptor), strict API validation (zero silent fallback/clamping), full counterfactual reconciliation (60% vs 67% child rate; Termination vs Voluntary Quit Sperrzeit), default-deny Share privacy (`privacy.share: "none"` + opt-in `#shareIncludeScenarioBtn`).

## 💡 給人看的技術真相與決策依據
- **2027 BBG vs BMF PAP 2026 Übergangsregelung**: On `2027-01-01`, `Sozialversicherungs-Rechengrößenverordnung 2027` (`BGBl. 2026 I Nr. 387`) raised nationwide BBG RV/ALV to **€8,850/mo (€106,200/yr)**, while **BMF-Schreiben vom 04.12.2026 (`IV C 5 - S 2361/00025/017/034`)** directed that **BMF PAP 2026 Anlage 2** continues in force for Lohnsteuer withholding until the final PAP 2027 is gazetted. Because `360 × €290.96 = €104,745.60 > €101,400` (`BBGRV_PAP 2026`), `vspRvCents` must be capped at `€9,430.20` (`9.3% × €101,400`) inside the DAG.
- **DAG Depth ≤ 32 with Exact RV/KV Caps**: Factoring `vspTotalCents = vspRvCents + max(vspKvPvCents, min(vspKvPvRawCents + vspAlvCents, capAlvCents))` with `vspRvCents = min(floor(A × 93 / 1000), maxVspRvCents)` keeps the BigInt DAG at max depth **32** with zero approximation.
- **BMF PAP 2026 `MVSPHB` & `UPANTEIL` Exactness**: Under the 2026 Vorsorgepauschale reform (§ 39b Abs. 2 S. 5 Nr. 3 Buchst. e EStG), the combined KV/PV/ALV cap is **€1,900 (`190000` cents) across all tax classes I–V including Class III** (not €3,000). Daily LSt and SolZ proration (`UPANTEIL`, `LZZ = 4`) truncates (`FLOOR`) `annual / 360` to full cents.
- **Contribution Window Geometry (`30m` vs `5y`)**: A 60-month window = recent 30 months + older 30 months. Valid histories must satisfy BOTH `insuredMonths30m <= insuredMonths5y` (error on `insuredMonths30m`) AND `insuredMonths5y - insuredMonths30m <= 30` (error on `insuredMonths5y`), rejecting contradictory inputs like `12/60`.
- **Retirement Age Cutoff (§ 136 Abs. 2 SGB III, §§ 35, 235 SGB VI)**: Anyone aged `67` in 2026–2027 (birth cohort ≤ 1960, *Regelaltersgrenze* ≤ 66y 4m) has expired ALG I entitlement (`eligible = false`, `0 days`, `€0.00`). Age `66` surfaces a cohort-transition disclosure.
- **Cross-Year Bemessungszeitraum BBG**: When `monthlyGrossEur > priorYearBbgMonthlyCents` (`€8,450` in 2027; `€8,050` in 2026), `crossYearBbgNotice` flags that prior-year payroll months in a 12-month assessment period are capped at the prior-year BBG.

## ⭐ 核心決策與踩坑解法
- Split `checkedMonthsOrder` (`-60..0`, `errorField: "insuredMonths30m"`) and `checkedMonthsGap` (`-30..60`, `errorField: "insuredMonths5y"`) so R230 field probes and UI highlight the exact offending input.
- `DERIVED_OUTPUT_IDS` includes `'traceRuleVal'` and clears all stale highlight classes (`is-winner`, `is-warn`, `accent-text`, `negative-text`, `muted-hero`) on invalid draft retraction (R266).

## 📥 近期收件區
- **2027-01-01 (v004, MAINT-0101 Inbox #665)**: Upgraded `docs/LAW-SPEC.md` to `R0-VERIFIED`, added active `de-sgb3-pap-2027` ruleset (`€8,850/mo` BBG) preserving `de-sgb3-pap-2026`, fixed Class III `capAlvCents` (`€1,900`), `UPANTEIL FLOOR`, age-67 cutoff, `5y <= 30m + 30` guard, and cross-year BBG notice. Rebuilt `offline.html` and passed all local gates; ready for independent re-verification.
