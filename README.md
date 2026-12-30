# Arbeitslosengeld I Rechner 2026 (`de-alg1`)

100% local, offline-capable Germany Unemployment Benefit I (**Arbeitslosengeld I / ALG I**) calculator for **2026** (`SGB III §§ 142–159` & `BMF PAP 2026` / `§ 32a EStG`).

- **2026 Unified BBG**: €8,450/month (€101,400/year) nationwide (West & East unified).
- **Exact BigInt BMF PAP 2026**: Steuerklassen I–VI (`UPTAB26` + `MST5-6`), Grundfreibetrag €12,348, SolZ Freigrenze €20,350 (€40,700 StKl III), 20% flat social security deduction, excluding church tax.
- **Rates & Duration**: 60% (no child) / 67% (with child) × 30 calendar days/month; 6–24 months by age & insured months.
- **Sperrzeit Counterfactual**: Exact side-by-side comparison of Employer Termination vs. Voluntary Quit (12-week / 84-day suspension + `max(84d, floor(baseDays/4))` entitlement reduction).
