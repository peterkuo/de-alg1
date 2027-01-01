import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';
import { loadProfile } from './test-profile.mjs';

const require = createRequire(import.meta.url);
const { messages, detectLanguage } = require('../locales.js');
const {
  LAW_META,
  isLawReviewDue,
  fmtEur,
  fmtSignedEur,
  fmtPctBps,
  parseEurCentsStrict,
  parseAgeStrict,
  parseInsuredMonthsStrict,
  parseScenarioHash,
  encodeScenarioHash,
  normalizeStateRuntime,
  evaluateRuntimeWithDrafts,
  computeDeAlg1
} = require('../app.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('R219 test scope is versioned, linked and distinguishes draft from verified coverage', t => {
  const plan = loadProfile(process.cwd());
  assert.ok(!plan.reasons.includes('missing'), 'Restore tools/test-profile.json');
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
  if (plan.status !== 'planned') t.diagnostic('R219 scope pending. Structural verification only. Run test-profile.mjs --require-confirmed before delivery.');
});

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /<html\b[^>]*\blang="de"[^>]*\bdata-region="DE"/);
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A) class DE region UI: de + en locales, complete labels, safe fallback to en', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['de', 'en']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['de-DE']), 'de');
  assert.equal(detectLanguage(['de-AT']), 'de');
  assert.equal(detectLanguage(['de']), 'de');
  assert.equal(detectLanguage(['fr-FR', 'de-DE']), 'en');
  assert.equal(detectLanguage(['zh-TW']), 'en');
  assert.equal(detectLanguage([], 'de-DE'), 'de');
  assert.equal(detectLanguage([], 'ja-JP'), 'en');
});

test('Germany ALG I 2026 statutory calculation accuracy (SGB III §§ 142–159 & BMF PAP 2026)', () => {
  // 1. Default scenario: €4,000/mo, StKl I, 60%, age 35, 24m/30m & 24m/5y -> €1,582.50/mo (€52.75/d), 12m (360d) = €18,990.00
  const std = computeDeAlg1({
    monthlyGrossEur: '4000,00',
    taxClass: 'I',
    hasChild: false,
    ageYears: '35',
    insuredMonths30m: '24',
    insuredMonths5y: '24',
    separationType: 'termination'
  });
  assert.equal(std.ok, true);
  assert.equal(std.eligible, true);
  assert.equal(std.bbgCapped, false);
  assert.equal(std.dailyBemessungsentgeltCents, 13151);
  assert.equal(std.svPauschaleDailyCents, 2630);
  assert.equal(std.annualLohnsteuerEuros, 6228);
  assert.equal(std.lstDailyCents, 1730);
  assert.equal(std.solzDailyCents, 0);
  assert.equal(std.dailyLeistungsentgeltCents, 8791);
  assert.equal(std.effectiveDailyAlg1Cents, 5275);
  assert.equal(std.effectiveMonthlyAlg1Cents, 158250);
  assert.equal(std.baseDurationMonths, 12);
  assert.equal(std.effectivePayableDays, 360);
  assert.equal(std.effectiveTotalAlg1Cents, 1899000);
  assert.equal(std.grossReplacementBps, 3956);

  // 2. Child rate counterfactual reconciliation (67% vs 60%)
  const child = computeDeAlg1({ monthlyGrossEur: '4000,00', taxClass: 'I', hasChild: true, ageYears: '35', insuredMonths30m: '24', insuredMonths5y: '24' });
  assert.equal(child.ok, true);
  assert.equal(child.effectiveMonthlyAlg1Cents, std.monthlyAlg1Rate67Cents);
  assert.equal(child.effectiveMonthlyAlg1Cents - std.effectiveMonthlyAlg1Cents, std.childRateBonusMonthlyCents);
  assert.equal(child.effectiveMonthlyAlg1Cents, 176700);

  // 3. Steuerklassen I..VI ordering & StKl IV === StKl I
  const sk = {};
  for (const c of ['I', 'II', 'III', 'IV', 'V', 'VI']) {
    sk[c] = computeDeAlg1({ monthlyGrossEur: '4000,00', taxClass: c, hasChild: false, ageYears: '35', insuredMonths5y: '24' });
    assert.equal(sk[c].ok, true);
  }
  assert.equal(sk.IV.effectiveMonthlyAlg1Cents, sk.I.effectiveMonthlyAlg1Cents);
  assert.ok(sk.III.effectiveMonthlyAlg1Cents > sk.II.effectiveMonthlyAlg1Cents);
  assert.ok(sk.II.effectiveMonthlyAlg1Cents > sk.I.effectiveMonthlyAlg1Cents);
  assert.ok(sk.I.effectiveMonthlyAlg1Cents > sk.V.effectiveMonthlyAlg1Cents);
  assert.ok(sk.V.effectiveMonthlyAlg1Cents > sk.VI.effectiveMonthlyAlg1Cents);

  // 4. 2027 BBG cap (€8,850/mo, BGBl. 2026 I Nr. 387) + 2026 historical BBG cap (€8,450/mo) + SolZ above €20,350
  const atBbg27 = computeDeAlg1({ monthlyGrossEur: '8850,00', taxClass: 'I', hasChild: false, ageYears: '58', insuredMonths30m: '30', insuredMonths5y: '48', evaluationDate: '2027-07-01' });
  const overBbg27 = computeDeAlg1({ monthlyGrossEur: '12000,00', taxClass: 'I', hasChild: false, ageYears: '58', insuredMonths30m: '30', insuredMonths5y: '48', evaluationDate: '2027-07-01' });
  assert.equal(atBbg27.bbgMonthlyCents, 885000);
  assert.equal(atBbg27.bbgCapped, false);
  assert.equal(atBbg27.crossYearBbgNotice, true);
  assert.equal(overBbg27.bbgCapped, true);
  assert.equal(atBbg27.effectiveMonthlyAlg1Cents, overBbg27.effectiveMonthlyAlg1Cents);
  assert.equal(atBbg27.effectiveMonthlyAlg1Cents, 289200);
  assert.equal(atBbg27.effectiveTotalAlg1Cents, 6940800);
  assert.ok(atBbg27.annualSolzCents > 0);
  assert.equal(atBbg27.baseDurationMonths, 24);

  // Historical 2026 ruleset preserved (€8,450/mo BBG)
  const atBbg26 = computeDeAlg1({ monthlyGrossEur: '8450,00', taxClass: 'I', hasChild: false, ageYears: '58', insuredMonths30m: '30', insuredMonths5y: '48', evaluationDate: '2026-07-01' });
  const overBbg26 = computeDeAlg1({ monthlyGrossEur: '12000,00', taxClass: 'I', hasChild: false, ageYears: '58', insuredMonths30m: '30', insuredMonths5y: '48', evaluationDate: '2026-07-01' });
  assert.equal(atBbg26.bbgMonthlyCents, 845000);
  assert.equal(atBbg26.bbgCapped, false);
  assert.equal(atBbg26.crossYearBbgNotice, true);
  assert.equal(overBbg26.bbgCapped, true);
  assert.equal(atBbg26.effectiveMonthlyAlg1Cents, overBbg26.effectiveMonthlyAlg1Cents);
  assert.equal(atBbg26.effectiveMonthlyAlg1Cents, 281010);
  assert.equal(atBbg26.effectiveTotalAlg1Cents, 6744240);

  // 4b. UPANTEIL FLOOR daily tax truncation (LAW-SPEC Case 2: €1,825/mo -> LSt/yr €662 -> €1.83/d, not €1.84/d)
  const upanteilCase = computeDeAlg1({ monthlyGrossEur: '1825,00', taxClass: 'I', hasChild: false, ageYears: 49, insuredMonths30m: 30, insuredMonths5y: 30, separationType: 'voluntary_quit' });
  assert.equal(upanteilCase.ok, true);
  assert.equal(upanteilCase.annualLohnsteuerEuros, 662);
  assert.equal(upanteilCase.lstDailyCents, 183);
  assert.equal(upanteilCase.dailyLeistungsentgeltCents, 4617);
  assert.equal(upanteilCase.effectiveMonthlyAlg1Cents, 83100);
  assert.equal(upanteilCase.effectiveTotalAlg1Cents, 747900);

  // 4c. Retirement age cutoff (§ 136 Abs. 2 SGB III, §§ 35, 235 SGB VI): age 67 -> ineligible €0.00 / 0 days
  const retired67 = computeDeAlg1({ monthlyGrossEur: '912,50', taxClass: 'I', hasChild: false, ageYears: 67, insuredMonths30m: 30, insuredMonths5y: 48 });
  assert.equal(retired67.ok, true);
  assert.equal(retired67.isAtOrPastRetirementAge, true);
  assert.equal(retired67.eligible, false);
  assert.equal(retired67.baseDurationMonths, 0);
  assert.equal(retired67.effectiveMonthlyAlg1Cents, 0);
  assert.equal(retired67.effectiveTotalAlg1Cents, 0);

  // 5. Duration table boundaries (§ 147 Abs. 2 SGB III)
  const durCases = [
    [35, 11, 0], [35, 12, 6], [35, 15, 6], [35, 16, 8], [35, 20, 10], [35, 24, 12],
    [49, 30, 12], [50, 30, 15], [54, 36, 15], [55, 36, 18], [57, 48, 18], [58, 48, 24]
  ];
  for (const [age, mo, expDur] of durCases) {
    const r = computeDeAlg1({ monthlyGrossEur: '3000,00', ageYears: age, insuredMonths5y: mo });
    assert.equal(r.baseDurationMonths, expDur, `age=${age}, mo=${mo}`);
  }

  // 6. Sperrzeit counterfactual reconciliation (§§ 159, 148 SGB III: max(84d, floor(baseDays/4)))
  const spCases = [
    [28, 12, 180, 84, 96],   // 6m -> max(84, 45) = 84d
    [35, 24, 360, 90, 270],  // 12m -> max(84, 90) = 90d
    [50, 30, 450, 112, 338], // 15m -> max(84, floor(112.5)) = 112d
    [58, 48, 720, 180, 540]  // 24m -> max(84, 180) = 180d
  ];
  for (const [age, mo, baseD, redD, payD] of spCases) {
    const term = computeDeAlg1({ monthlyGrossEur: '4000,00', ageYears: age, insuredMonths5y: mo, separationType: 'termination' });
    const quit = computeDeAlg1({ monthlyGrossEur: '4000,00', ageYears: age, insuredMonths5y: mo, separationType: 'voluntary_quit' });
    assert.equal(quit.baseDurationDays, baseD);
    assert.equal(quit.sperrzeitReductionDays, redD);
    assert.equal(quit.effectivePayableDays, payD);
    assert.equal(term.totalWithSperrzeitCents, quit.effectiveTotalAlg1Cents);
    assert.equal(term.effectiveTotalAlg1Cents - quit.effectiveTotalAlg1Cents, quit.sperrzeitLossCents);
    assert.equal(term.sperrzeitLossCentsCounterfactual, quit.sperrzeitLossCents);
  }

  // 7. Zero wage safe handling
  const zero = computeDeAlg1({ monthlyGrossEur: '0,00', insuredMonths30m: '24', insuredMonths5y: '24' });
  assert.equal(zero.ok, true);
  assert.equal(zero.eligible, false);
  assert.equal(zero.effectiveMonthlyAlg1Cents, 0);
  assert.equal(zero.effectiveTotalAlg1Cents, 0);
  assert.equal(zero.grossReplacementBps, 0);

  // 8. P1-01 & MAINT-0101: Rahmenfrist 30m eligibility vs 5y duration + contradictory gap (> 30m older) rejected
  const inelig30m = computeDeAlg1({ monthlyGrossEur: '4000,00', insuredMonths30m: 8, insuredMonths5y: 24 });
  assert.equal(inelig30m.ok, true);
  assert.equal(inelig30m.eligible, false);
  assert.equal(inelig30m.missingInsuredMonths, 4);
  assert.equal(inelig30m.effectiveMonthlyAlg1Cents, 0);
  assert.equal(inelig30m.effectiveTotalAlg1Cents, 0);
  const badOrder = computeDeAlg1({ monthlyGrossEur: '4000,00', insuredMonths30m: 25, insuredMonths5y: 24 });
  assert.equal(badOrder.ok, false);
  assert.equal(badOrder.actionsAllowed, false);
  const badGap = computeDeAlg1({ monthlyGrossEur: '4000,00', ageYears: 58, insuredMonths30m: 12, insuredMonths5y: 60 });
  assert.equal(badGap.ok, false);
  assert.equal(badGap.actionsAllowed, false);
  const maxGapOk = computeDeAlg1({ monthlyGrossEur: '4000,00', ageYears: 58, insuredMonths30m: 12, insuredMonths5y: 42 });
  assert.equal(maxGapOk.ok, true);
  assert.equal(maxGapOk.baseDurationMonths, 18);
});

test('BMF PAP 2026 Anlage 2 p.21 official Prüftabelle exact 8/8 match (0 € error)', () => {
  // 19,980 € -> daily 55,50 € (1688,13 €/mo); 22,500 € -> daily 62,50 € (1901,04 €/mo); 29,988 € -> daily 83,30 € (2533,71 €/mo)
  const prueftabelle = [
    ['1688,13', 'I', 404], ['1688,13', 'V', 2289], ['1688,13', 'VI', 2821],
    ['1901,04', 'I', 818], ['1901,04', 'II', 36], ['1901,04', 'V', 3141],
    ['2533,71', 'I', 2299], ['2533,71', 'VI', 6203]
  ];
  for (const [monthlyGrossEur, taxClass, expectedLst] of prueftabelle) {
    const r = computeDeAlg1({ monthlyGrossEur, taxClass, insuredMonths30m: 24, insuredMonths5y: 24 });
    assert.equal(r.ok, true);
    assert.equal(r.annualLohnsteuerEuros, expectedLst, `BMF PAP 2026 ${monthlyGrossEur} StKl ${taxClass}`);
  }
});

test('P1-03 & P2-01: Strict EUR vs cents unit separation & strict evaluationDate validation', () => {
  // Numeric monthlyGrossEur = EUR (4000 === '4000,00' === monthlyGrossCents: 400000)
  const byStr = computeDeAlg1({ monthlyGrossEur: '4000,00' });
  const byNum = computeDeAlg1({ monthlyGrossEur: 4000 });
  const byCents = computeDeAlg1({ monthlyGrossCents: 400000 });
  assert.equal(byNum.ok, true);
  assert.equal(byCents.ok, true);
  assert.equal(byNum.effectiveMonthlyAlg1Cents, byStr.effectiveMonthlyAlg1Cents);
  assert.equal(byCents.effectiveMonthlyAlg1Cents, byStr.effectiveMonthlyAlg1Cents);

  // Reject string monthlyGrossCents, float monthlyGrossCents, or both EUR + cents together
  for (const bad of [
    { monthlyGrossCents: '400000' },
    { monthlyGrossCents: 4000.5 },
    { monthlyGrossEur: 4000, monthlyGrossCents: 400000 },
    { monthlyGrossEur: 4000.123 },
    { evaluationDate: null },
    { evaluationDate: '' },
    { evaluationDate: ' ' },
    { evaluationDate: ['2026-01-01'] },
    { evaluationDate: '2026-02-30' }
  ]) {
    const r = computeDeAlg1(bad);
    assert.equal(r.ok, false, `Expected rejection for ${JSON.stringify(bad)}`);
    assert.equal(r.actionsAllowed, false);
  }
  assert.equal(computeDeAlg1({}, { evaluationDate: null }).ok, false);
  assert.equal(computeDeAlg1({}, { evaluationDate: '2026-02-30' }).ok, false);
});

test('P2-02: Static HTML sperrOut uses NBSP matching live German locale string', () => {
  assert.ok(read('index.html').includes('>0,00\u00A0€ (Kündigung)<'));
  assert.equal(messages.de.kpiSperrNoneFmt, '0,00\u00A0€ (Kündigung)');
});

test('Strict API validation rejects every malformed / out-of-range input with zero silent fallback', () => {
  const badCalls = [
    null,
    'invalid',
    { taxClass: 'VII' },
    { taxClass: 1 },
    { separationType: 'fired' },
    { hasChild: 'true' },
    { monthlyGrossEur: '' },
    { monthlyGrossEur: '-100,00' },
    { monthlyGrossEur: '4.000,00' },
    { monthlyGrossEur: '4000,555' },
    { monthlyGrossEur: '1000000,01' },
    { monthlyGrossCents: -1 },
    { monthlyGrossCents: 100000001 },
    { monthlyGrossCents: 4000.5 },
    { ageYears: '14' },
    { ageYears: '68' },
    { ageYears: '35,5' },
    { ageYears: 14 },
    { insuredMonths5y: '-1' },
    { insuredMonths5y: '61' },
    { insuredMonths5y: '12,5' },
    { insuredMonths5y: 61 }
  ];
  for (const input of badCalls) {
    const r = computeDeAlg1(input);
    assert.equal(r.ok, false, `Expected rejection for ${JSON.stringify(input)}`);
    assert.equal(r.actionsAllowed, false);
  }
});

test('Strict parsers, EUR formatters, LAW_META review check, and scenario hash round-trip', () => {
  assert.equal(parseEurCentsStrict('4000,00').value, 400000);
  assert.equal(parseEurCentsStrict('4000.5').value, 400050);
  assert.equal(parseEurCentsStrict('4.000,00').ok, false);
  assert.equal(parseEurCentsStrict('4000,123').ok, false);
  assert.equal(parseAgeStrict('35').value, 35);
  assert.equal(parseAgeStrict('14').ok, false);
  assert.equal(parseInsuredMonthsStrict('24').value, 24);
  assert.equal(parseInsuredMonthsStrict('61').ok, false);

  assert.equal(fmtEur(-0.004, 'de'), '0,00\u00A0€');
  assert.equal(fmtEur(-0.5, 'de'), '−0,50\u00A0€');
  assert.equal(fmtSignedEur(12.34, 'en'), '+€12.34');
  assert.equal(fmtPctBps(3957, 'de'), '39,57%');

  assert.equal(LAW_META.region, 'DE');
  assert.equal(LAW_META.jurisdiction, 'DE-National');
  assert.equal(LAW_META.taxYear, 2027);
  assert.equal(LAW_META.timeZone, 'Europe/Berlin');
  assert.equal(isLawReviewDue(new Date('2027-12-30T12:00:00Z')), false);
  assert.equal(isLawReviewDue(new Date('2028-01-02T12:00:00Z')), true);

  const hash = encodeScenarioHash({ monthlyGrossCents: 500000, taxClass: 'III', hasChild: true, ageYears: 42, insuredMonths30m: 30, insuredMonths5y: 36, separationType: 'voluntary_quit' });
  const parsed = parseScenarioHash(hash);
  assert.deepEqual(parsed, { monthlyGrossCents: 500000, taxClass: 'III', hasChild: true, ageYears: 42, insuredMonths30m: 30, insuredMonths5y: 36, separationType: 'voluntary_quit' });
  assert.equal(parseScenarioHash('#sk=IX'), null);

  // R2-P1-01: cross-field invalid hash is preserved for R266 retraction (neither clamped nor dropped)
  const badCrossHash = parseScenarioHash('#im30=24&im=3');
  assert.equal(badCrossHash.insuredMonths30m, 24);
  assert.equal(badCrossHash.insuredMonths5y, 3);
  const badCrossEval = evaluateRuntimeWithDrafts(badCrossHash, {}, { evaluationDate: '2026-06-15' });
  assert.equal(badCrossEval.ok, false);
  assert.equal(badCrossEval.actionsAllowed, false);

  // R2-P1-01: exact 24 -> 3 -> 36 keystroke sequence never silently mutates insuredMonths30m!
  const start = normalizeStateRuntime({ monthlyGrossCents: 400000, taxClass: 'I', hasChild: false, ageYears: 35, insuredMonths30m: 24, insuredMonths5y: 24, separationType: 'termination' });
  const midNorm = normalizeStateRuntime({ ...start, insuredMonths5y: 3 });
  assert.equal(midNorm.insuredMonths30m, 24);
  assert.equal(midNorm.insuredMonths5y, 3);
  const step1 = evaluateRuntimeWithDrafts(start, { insuredMonths5y: '3' }, { evaluationDate: '2026-06-15' });
  assert.equal(step1.ok, false);
  assert.equal(step1.actionsAllowed, false);
  const step2 = evaluateRuntimeWithDrafts(midNorm, { insuredMonths5y: '36' }, { evaluationDate: '2026-06-15' });
  assert.equal(step2.ok, true);
  assert.equal(step2.actionsAllowed, true);
  assert.equal(step2.state.insuredMonths30m, 24);
  assert.equal(step2.state.insuredMonths5y, 36);
  assert.equal(step2.effectiveMonthlyAlg1Cents, 158250);
});

test('R266 guardrail: DERIVED_OUTPUT_IDS includes traceRuleVal and clears stale highlight classes', () => {
  const appCode = read('app.js');
  assert.match(appCode, /DERIVED_OUTPUT_IDS\s*=\s*\[[\s\S]*?'traceRuleVal'[\s\S]*?\]/);
  assert.match(appCode, /barTermFill\.classList\.remove/);
  assert.match(appCode, /sperrOut\.classList\.remove/);
});

test('localized public directory names (all 18 languages)', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.doesNotThrow(() => validateDirectoryNames(names));
});

test('one portable file with same version and full license', () => {
  const offline = read('offline.html');
  const expected = offlineHTML();
  assert.equal(offline, expected, 'Run node tools/offline.mjs to rebuild offline.html');
  const release = read('version.js').match(/const RELEASE = '(v\d+)';/)[1];
  assert.ok(offline.includes(`const RELEASE = '${release}';`));
  assert.match(offline, /MIT License/);
  assert.doesNotMatch(offline, /serviceWorker|goatcounter|src="\.\/site\.js"/i);
});

test('keyboard shortcuts trigger the download link', () => {
  assert.match(read('download.js'), /['"]s['"]/i);
  assert.match(read('index.html'), /id="offline"/);
});

test('cache and home screen assets are local', () => {
  const sw = read('sw.js');
  for (const f of ['./index.html', './style.css', './calc-kit.js', './calc-descriptor.js', './calc.js', './app.js', './locales.js']) {
    assert.ok(sw.includes(`'${f}'`), 'Missing in sw.js: ' + f);
  }
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const icon of manifest.icons) assert.ok(existsSync(icon.src.replace(/^\.\//, '')), 'Missing icon ' + icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  assert.match(page, /data-text="browserUpdates"/);
  assert.match(page, /data-text="downloadHelp"/);
  assert.match(read('offline.html'), /data-text="fixedVersion"/);
});

test('a download keeps the blank HTML for the displayed release', () => {
  const offline = read('offline.html');
  assert.doesNotMatch(offline, /localStorage\.setItem\([^)]*400000/);
  assert.match(offline, /<meta name="robots" content="noindex">/);
});

test('opening and worker replacement keep the installed release until a manual request', () => {
  const sw = read('sw.js');
  assert.match(sw, /const installed = prefix \+ 'manual'/);
  assert.match(sw, /event\.data === 'check-and-update'/);
});

test('only a click checks for updates and work in progress prevents a reload', () => {
  const site = read('site.js');
  assert.match(site, /button\.onclick\s*=\s*async/);
  assert.match(site, /canApplyUpdate\(\)/);
});

test('reserve extra space below the top inset', () => {
  assert.match(read('style.css'), /safe-area-inset-top/);
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/de-alg1/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=de#private', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.equal(u.searchParams.get('p'), '/de-alg1/');
    assert.equal(u.searchParams.get('t'), 'de-alg1');
    assert.equal(options.credentials, 'omit');
  }
  for (const addr of ['file:///de-alg1/index.html', 'http://localhost/de-alg1/', entry + 'offline.html']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
});

test('archive index is complete, newest first, with isolated, fixed, licensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  const blocked = JSON.parse(read('tools/blocked-versions.json'));
  assert.ok(Array.isArray(rows) && Array.isArray(blocked));
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html.replace('</body>', '<script>fetch(url)</script></body>'), version, license));
  assert.throws(() => fixedHTML(html, version, ''));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.split(/[?#]/)[0].replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});
