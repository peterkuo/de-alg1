# Handoff — `de-alg1` (Arbeitslosengeld I Rechner 2027)

- **Version**: `v004 · Beta` (upgraded from `v003`; MAINT-0101 Inbox #665 local remediation)
- **Category / Region**: `(A)`-class `DE` (`DE-National`, `Europe/Berlin`, `EUR`, bilingual `de` / `en`, 18-language `tools/directory-names.json`)
- **Test Profile (R219)**: [tools/test-profile.json](../tools/test-profile.json) (`status: "confirmed"`, `checkedVersion: "v001"`)
- **Active Statutory Basis (2027, with 2026 Historical RuleSet Retained)**:
  - `Sozialversicherungs-Rechengrößenverordnung 2027` (BGBl. 2026 I Nr. 387, 18.12.2026, BMAS): nationwide unified BBG Arbeitslosen-/Rentenversicherung `€8,850.00/mo` (`€106,200.00/yr`; historical `de-sgb3-pap-2026`: `€8,450.00/mo` = `€101,400.00/yr`), BBG KV/PV `€6,375.00/mo` (`€76,500.00/yr`), Bezugsgröße `€49,560.00/yr`, avg GKV Zusatzbeitrag `2.9%` (unchanged, BMG).
  - `BMF-Schreiben vom 04.12.2026` (GZ IV C 5 - S 2361/00025/017/034) & `BMF PAP 2026 Anlage 2` (12.11.2025, `§ 32a` & `§ 39b EStG`): official transitional decree continuing PAP 2026 from `2027-01-01` pending enactment of the *Einkommensteuerreformgesetz 2027* (`BBGRV_PAP = €101,400`, `BBGKVPV_PAP = €69,750`, Grundfreibetrag `€12,348`, ANP `€1,230`, SAP `€36`, EFA StKl II `€4,260`, `MVSPHB` combined ALV/KV/PV cap **`€1,900` across all classes I–V including StKl III**, SolZ Freigrenze `€20,350` / StKl III `€40,700`, `UPANTEIL` daily truncation `FLOOR(÷ 360)`).
  - `SGB III §§ 136, 142, 143, 147, 148, 149, 151, 153, 154, 159` & `SGB VI §§ 35, 235`:
    - Retirement age cutoff (`§ 136 Abs. 2 SGB III`): age `67` yields `eligible = false` (`0 days / €0.00`); age `66` displays cohort transition notice (`1959–1963: 66y 2m–10m`).
    - Contribution window consistency (`§§ 142, 143, 147 SGB III`): enforces both `insuredMonths30m <= insuredMonths5y` and `insuredMonths5y <= insuredMonths30m + 30` (rejects contradictory histories such as `12/60`).
    - Cross-year Bemessungszeitraum BBG disclosure (`crossYearBbgNotice`): explicitly flags when `monthlyGrossEur` exceeds prior-year BBG (`€8,450` in 2027; `€8,050` in 2026).
- **LAW-SPEC Status**: `docs/LAW-SPEC.md` upgraded from `DRAFT` → **`R0-VERIFIED`** (`2027-01-01`).
- **Local Verification (2027-01-01, v004)**:
  - `check-law-spec.mjs C:\projects\webApp\de-alg1 --require-r0-verified` — PASS (`R0-VERIFIED`, 29 source URLs, 5 spot checks, 8 log rows)
  - `node --test tools/verify.mjs` — PASS (25/25)
  - `verify-calc-app.mjs de-alg1` — PASS (23/23 oracles, 11/11 R230 probes)
  - `stability-lint.mjs C:\projects\webApp\de-alg1 --strict` — PASS (0 error, 0 warn)
  - `stability-smoke.mjs C:\projects\webApp\de-alg1` — verified locally
- **Publish / Acceptance Status**: Local commit only (NO `git push`, NO publish). Ready for Codex ThinkTank-2 / Maintenance Control / Independent Verification Center re-verification.

- **Historical Reference — Codex 獨立複審 (R3, 2026-12-30, v001)**: PASS (0 P0 / 0 P1 / 0 P2, **96/100**), session 01a2c5f1-a1d5-7f61-a187-84778a11b173.
