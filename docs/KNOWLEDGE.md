# Knowledge — `de-alg1` (Germany ALG I 2026)

## 🎯 願景、憲法與真人原話
- M06 Unemployment Insurance (`DE-National`, `EUR`, `(A)`-class `data-region="DE"`, bilingual `[de, en]` + 18-language `directory-names.json`).
- Pure deterministic `BigInt` calculation engine (`calculator-kit` descriptor), strict API validation (zero silent fallback/clamping), full counterfactual reconciliation (60% vs 67% child rate; Termination vs Voluntary Quit Sperrzeit), default-deny Share privacy (`privacy.share: "none"` + opt-in `#shareIncludeScenarioBtn`).

## 💡 給人看的技術真相與決策依據
- **BMF PAP 2026 Anlage 2 €36 annual bracket upper bound**: Official BMF Lohnsteuertabelle evaluates daily wages (`× 360 / ÷ 360`) at the upper bound of €36 annual brackets (`floor(zre4 / 36€) × 36€ + 35.99€`), matching all 8 official BMF PAP 2026 Anlage 2 p.21 Prüftabelle test points (`19,980 I=404, V=2,289, VI=2,821; 22,500 I=818, II=36, V=3,141; 29,988 I=2,299, VI=6,203`) with **0 € error**!
- **Separate `insuredMonths30m` (Rahmenfrist §§ 142, 143) vs `insuredMonths5y` (Duration § 147)**: Eligibility requires ≥ 12 insured months in the last 30 months (while duration depends on age & insured months in the last 5 years), with strict cross-field guard `insuredMonths30m <= insuredMonths5y` (zero silent clamping).
- **Horner's form + SolZ proof**: Expanding §32a EStG 2026 progression zones in Horner's form and noting that `m5LeW2 <= 10,448 < 20,350` (SolZ Freigrenze) keeps the 177-node BigInt descriptor at DAG depth ≤ 32 with zero floats.
- **15-month (450-day) Sperrzeit 1/4 rounding**: `450 / 4 = 112.5` days; per BA practice in favor of claimants (`§ 148 SGB III`), reduction is floored to 112 days (338 payable days).

## ⭐ 核心決策與踩坑解法
- `calculator-kit` `money` input `max` is in minor units (`"100000000"` = €1,000,000.00), not major units.
- `DERIVED_OUTPUT_IDS` includes `'traceRuleVal'` and clears all stale highlight classes (`is-winner`, `is-warn`, `accent-text`, `negative-text`, `muted-hero`) on invalid draft retraction (R266).

## 📥 近期收件區
- v001 initial build completed with 18 independent-hand-calculation oracles and 10 R230 probes.
