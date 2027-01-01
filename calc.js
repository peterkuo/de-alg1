'use strict';

// Single-source-of-truth adapter delegating all German Arbeitslosengeld I (ALG I) 2026
// (SGB III §§ 142, 143, 147, 148, 149, 151, 153, 154, 159 & BMF PAP 2026 Anlage 2 / § 32a EStG)
// euro-cent exact BigInt calculations to calculator-kit + descriptor.
const DeAlg1Calc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const DE_PARAMS = DESCRIPTOR.params.de2027;
const BBG_MONTHLY_CENTS_2026 = Number(DESCRIPTOR.params.de2026.bbgMonthlyCents);

const LAW_META = Object.freeze({
  region: 'DE',
  jurisdiction: DESCRIPTOR.LAW_META.jurisdiction,
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  effectiveTo: DESCRIPTOR.LAW_META.effectiveTo,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  timeZone: DESCRIPTOR.LAW_META.timeZone,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: LAW_META.timeZone || 'Europe/Berlin',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now).map(p => [p.type, p.value])
  );
  const localDay = Number(`${parts.year}${parts.month}${parts.day}`);
  return localDay >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const TAX_CLASSES = Object.freeze(['I', 'II', 'III', 'IV', 'V', 'VI']);
const SEPARATION_TYPES = Object.freeze(['termination', 'voluntary_quit']);
const MAX_MONTHLY_GROSS_CENTS = Number(DE_PARAMS.maxMonthlyGrossCents);
const BBG_MONTHLY_CENTS = Number(DE_PARAMS.bbgMonthlyCents);
const MIN_AGE_YEARS = Number(DE_PARAMS.minAgeYears);
const MAX_AGE_YEARS = Number(DE_PARAMS.maxAgeYears);
const MAX_INSURED_MONTHS_30M = Number(DE_PARAMS.maxInsuredMonths30m);
const MAX_INSURED_MONTHS = Number(DE_PARAMS.maxInsuredMonths5y);

const DEFAULT_STATE = Object.freeze({
  monthlyGrossCents: 400000,
  taxClass: 'I',
  hasChild: false,
  ageYears: 35,
  insuredMonths30m: 24,
  insuredMonths5y: 24,
  separationType: 'termination'
});

const SCENARIO_PRESETS = Object.freeze({
  standard: DEFAULT_STATE,
  family: Object.freeze({
    monthlyGrossCents: 500000,
    taxClass: 'III',
    hasChild: true,
    ageYears: 42,
    insuredMonths30m: 30,
    insuredMonths5y: 36,
    separationType: 'termination'
  }),
  seniorBbg: Object.freeze({
    monthlyGrossCents: 885000,
    taxClass: 'I',
    hasChild: false,
    ageYears: 58,
    insuredMonths30m: 30,
    insuredMonths5y: 48,
    separationType: 'termination'
  }),
  quitSperrzeit: Object.freeze({
    monthlyGrossCents: 400000,
    taxClass: 'I',
    hasChild: false,
    ageYears: 35,
    insuredMonths30m: 24,
    insuredMonths5y: 24,
    separationType: 'voluntary_quit'
  })
});

function isDeLang(lang = 'de') {
  return String(lang || '').toLowerCase().startsWith('de');
}

function fmtEur(n, lang = 'de') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num) * 100);
  const neg = num < 0 && roundedMag > 0 ? '−' : '';
  const absEur = roundedMag / 100;
  const de = isDeLang(lang);
  const formatted = new Intl.NumberFormat(de ? 'de-DE' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absEur);
  return de ? `${neg}${formatted}\u00A0€` : `${neg}€${formatted}`;
}

function fmtSignedEur(n, lang = 'de') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num) * 100);
  const sign = roundedMag === 0 ? '' : (num > 0 ? '+' : '−');
  const absEur = roundedMag / 100;
  const de = isDeLang(lang);
  const formatted = new Intl.NumberFormat(de ? 'de-DE' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absEur);
  return de ? `${sign}${formatted}\u00A0€` : `${sign}€${formatted}`;
}

function fmtEurCents(cents, lang = 'de') {
  return fmtEur(Number(cents) / 100, lang);
}

function fmtSignedEurCents(cents, lang = 'de') {
  return fmtSignedEur(Number(cents) / 100, lang);
}

function fmtPctBps(bps, lang = 'de') {
  const rounded = Math.round(Number(bps) || 0);
  const absBps = Math.abs(rounded);
  const sign = rounded < 0 && absBps > 0 ? '−' : '';
  const whole = Math.floor(absBps / 100);
  const frac = String(absBps % 100).padStart(2, '0');
  const sep = isDeLang(lang) ? ',' : '.';
  return `${sign}${whole}${sep}${frac}%`;
}

function fmtMonthsFromDays(days, lang = 'de') {
  const d = Math.max(0, Math.round(Number(days) || 0));
  if (d % 30 === 0) return String(d / 30);
  const tenths = Math.round((d * 10) / 30);
  const whole = Math.floor(tenths / 10);
  const frac = tenths % 10;
  const sep = isDeLang(lang) ? ',' : '.';
  return `${whole}${sep}${frac}`;
}

function formatCentsForInput(cents, lang = 'de') {
  const sep = isDeLang(lang) ? ',' : '.';
  return CK.formatMinorToDecimalString(BigInt(Math.round(Number(cents) || 0)), 2, sep);
}

function parseEurCentsStrict(raw, { minCents = 0, maxCents = MAX_MONTHLY_GROSS_CENTS } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') && trimmed.includes('.')) {
    return { ok: false, status: 'invalid', reason: 'mixed-separators', value: null };
  }
  const decimal = trimmed.includes('.') ? '.' : ',';
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 2,
    decimal,
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(minCents),
    max: BigInt(maxCents)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseBoundedWholeIntStrict(raw, { min, max }) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') || trimmed.includes('.')) {
    return { ok: false, status: 'invalid', reason: 'fractional-not-allowed', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseAgeStrict(raw) {
  return parseBoundedWholeIntStrict(raw, { min: MIN_AGE_YEARS, max: MAX_AGE_YEARS });
}

function parseInsuredMonths30mStrict(raw) {
  return parseBoundedWholeIntStrict(raw, { min: 0, max: MAX_INSURED_MONTHS_30M });
}

function parseInsuredMonthsStrict(raw) {
  return parseBoundedWholeIntStrict(raw, { min: 0, max: MAX_INSURED_MONTHS });
}

// Strict ISO calendar date validator (rejects null, "", " ", arrays, non-strings, and invalid dates like 2026-02-30).
function isValidIsoDateStrict(val) {
  if (typeof val !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val);
  if (!m) return false;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function clampInt(val, min, max, fallback) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function normalizeStateRuntime(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const insuredMonths5y = clampInt(obj.insuredMonths5y, 0, MAX_INSURED_MONTHS, DEFAULT_STATE.insuredMonths5y);
  const insuredMonths30m = clampInt(obj.insuredMonths30m, 0, MAX_INSURED_MONTHS_30M, DEFAULT_STATE.insuredMonths30m);
  return {
    monthlyGrossCents: clampInt(obj.monthlyGrossCents, 0, MAX_MONTHLY_GROSS_CENTS, DEFAULT_STATE.monthlyGrossCents),
    taxClass: TAX_CLASSES.includes(obj.taxClass) ? obj.taxClass : DEFAULT_STATE.taxClass,
    hasChild: typeof obj.hasChild === 'boolean' ? obj.hasChild : DEFAULT_STATE.hasChild,
    ageYears: clampInt(obj.ageYears, MIN_AGE_YEARS, MAX_AGE_YEARS, DEFAULT_STATE.ageYears),
    insuredMonths30m,
    insuredMonths5y,
    separationType: SEPARATION_TYPES.includes(obj.separationType) ? obj.separationType : DEFAULT_STATE.separationType
  };
}

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const p = new URLSearchParams({
    g: String(s.monthlyGrossCents),
    sk: s.taxClass,
    ch: s.hasChild ? '1' : '0',
    ag: String(s.ageYears),
    im30: String(s.insuredMonths30m),
    im: String(s.insuredMonths5y),
    sp: s.separationType === 'voluntary_quit' ? 'q' : 't'
  });
  return '#' + p.toString();
}

function parseScenarioHash(hashStr) {
  if (typeof hashStr !== 'string' || hashStr.length < 2) return null;
  try {
    const raw = hashStr.startsWith('#') ? hashStr.slice(1) : hashStr;
    const p = new URLSearchParams(raw);
    if (!p.has('g') && !p.has('sk') && !p.has('im') && !p.has('im30') && !p.has('ag') && !p.has('sp')) return null;

    const sk = p.get('sk') ?? DEFAULT_STATE.taxClass;
    if (!TAX_CLASSES.includes(sk)) return null;

    const chRaw = p.get('ch');
    if (chRaw !== null && chRaw !== '0' && chRaw !== '1') return null;

    const spRaw = p.get('sp');
    if (spRaw !== null && spRaw !== 't' && spRaw !== 'q') return null;

    const parseBoundedIntParam = (key, min, max, fallback) => {
      if (!p.has(key)) return fallback;
      const v = p.get(key);
      if (!/^\d+$/.test(v)) return null;
      const n = Number(v);
      if (!Number.isSafeInteger(n) || n < min || n > max) return null;
      return n;
    };

    const g = parseBoundedIntParam('g', 0, MAX_MONTHLY_GROSS_CENTS, DEFAULT_STATE.monthlyGrossCents);
    const ag = parseBoundedIntParam('ag', MIN_AGE_YEARS, MAX_AGE_YEARS, DEFAULT_STATE.ageYears);
    const im = parseBoundedIntParam('im', 0, MAX_INSURED_MONTHS, DEFAULT_STATE.insuredMonths5y);
    if ([g, ag, im].some(x => x === null)) return null;

    const im30 = parseBoundedIntParam('im30', 0, MAX_INSURED_MONTHS_30M, DEFAULT_STATE.insuredMonths30m);
    if (im30 === null) return null;

    return normalizeStateRuntime({
      monthlyGrossCents: g,
      taxClass: sk,
      hasChild: chRaw === null ? DEFAULT_STATE.hasChild : chRaw === '1',
      ageYears: ag,
      insuredMonths30m: im30,
      insuredMonths5y: im,
      separationType: spRaw === null ? DEFAULT_STATE.separationType : (spRaw === 'q' ? 'voluntary_quit' : 'termination')
    });
  } catch {
    return null;
  }
}

const RUNTIME_FIELD_SPECS = Object.freeze([
  { stateKey: 'monthlyGrossCents', descKey: 'monthlyGrossEur', domId: 'grossInput', kind: 'eur', min: 0, max: MAX_MONTHLY_GROSS_CENTS },
  { stateKey: 'ageYears', descKey: 'ageYears', domId: 'ageInput', kind: 'age', min: MIN_AGE_YEARS, max: MAX_AGE_YEARS },
  { stateKey: 'insuredMonths30m', descKey: 'insuredMonths30m', domId: 'months30mInput', kind: 'months30m', min: 0, max: MAX_INSURED_MONTHS_30M },
  { stateKey: 'insuredMonths5y', descKey: 'insuredMonths5y', domId: 'monthsInput', kind: 'months', min: 0, max: MAX_INSURED_MONTHS }
]);

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  const monthlyAlg1Rate60Cents = intOut('monthlyAlg1Rate60Cents');
  const monthlyAlg1Rate67Cents = intOut('monthlyAlg1Rate67Cents');

  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    state: cleanState,
    snapshot,
    dateCtx,
    bbgMonthlyCents: intOut('bbgMonthlyCents'),
    priorYearBbgMonthlyCents: intOut('priorYearBbgMonthlyCents'),
    bbgCapped: Boolean(out.bbgCapped),
    crossYearBbgNotice: Boolean(out.crossYearBbgNotice),
    isAtOrPastRetirementAge: Boolean(out.isAtOrPastRetirementAge),
    cappedMonthlyGrossCents: intOut('cappedMonthlyGrossCents'),
    dailyBemessungsentgeltCents: intOut('dailyBemessungsentgeltCents'),
    svPauschaleDailyCents: intOut('svPauschaleDailyCents'),
    annualLohnsteuerEuros: intOut('annualLohnsteuerEuros'),
    annualSolzCents: intOut('annualSolzCents'),
    lstDailyCents: intOut('lstDailyCents'),
    solzDailyCents: intOut('solzDailyCents'),
    dailyLeistungsentgeltCents: intOut('dailyLeistungsentgeltCents'),
    leistungssatzPct: intOut('leistungssatzPct'),
    dailyAlg1Rate60Cents: intOut('dailyAlg1Rate60Cents'),
    dailyAlg1Rate67Cents: intOut('dailyAlg1Rate67Cents'),
    monthlyAlg1Rate60Cents,
    monthlyAlg1Rate67Cents,
    childRateBonusMonthlyCents: monthlyAlg1Rate67Cents - monthlyAlg1Rate60Cents,
    dailyAlg1BaseCents: intOut('dailyAlg1BaseCents'),
    monthlyAlg1BaseCents: intOut('monthlyAlg1BaseCents'),
    hasMinInsuredMonths30m: Boolean(out.hasMinInsuredMonths30m),
    hasMinInsuredMonths: Boolean(out.hasMinInsuredMonths30m),
    missingInsuredMonths: intOut('missingInsuredMonths'),
    eligible: Boolean(out.eligible),
    baseDurationMonths: intOut('baseDurationMonths'),
    baseDurationDays: intOut('baseDurationDays'),
    isVoluntaryQuit: Boolean(out.isVoluntaryQuit),
    sperrzeitWeeks: intOut('sperrzeitWeeks'),
    sperrzeitSuspensionDays: intOut('sperrzeitSuspensionDays'),
    sperrzeitReductionDaysCounterfactual: intOut('sperrzeitReductionDaysCounterfactual'),
    sperrzeitReductionDays: intOut('sperrzeitReductionDays'),
    payableDaysNoSperrzeit: intOut('payableDaysNoSperrzeit'),
    payableDaysWithSperrzeit: intOut('payableDaysWithSperrzeit'),
    effectivePayableDays: intOut('effectivePayableDays'),
    effectiveDailyAlg1Cents: intOut('effectiveDailyAlg1Cents'),
    effectiveMonthlyAlg1Cents: intOut('effectiveMonthlyAlg1Cents'),
    totalNoSperrzeitCents: intOut('totalNoSperrzeitCents'),
    totalWithSperrzeitCents: intOut('totalWithSperrzeitCents'),
    effectiveTotalAlg1Cents: intOut('effectiveTotalAlg1Cents'),
    sperrzeitLossCentsCounterfactual: intOut('sperrzeitLossCentsCounterfactual'),
    sperrzeitLossCents: intOut('sperrzeitLossCents'),
    grossReplacementBps: intOut('grossReplacementBps')
  };
}

function evaluateRuntimeWithDrafts(state = DEFAULT_STATE, drafts = {}, options = {}) {
  const now = options.now instanceof Date ? options.now : new Date();
  if (Object.hasOwn(options, 'evaluationDate') && options.evaluationDate !== undefined && !isValidIsoDateStrict(options.evaluationDate)) {
    return {
      ok: false,
      status: 'invalid',
      errorField: 'evaluationDate',
      errorDomId: null,
      errorKind: 'date',
      reason: 'invalid-evaluation-date',
      actionsAllowed: false,
      snapshot: null,
      dateCtx: null
    };
  }
  const dateCtx = CK.resolveUiEvaluationDate(DESCRIPTOR, options.evaluationDate, now);
  if (dateCtx.status === 'notApplicable') {
    return {
      ok: false,
      status: 'notApplicable',
      errorDomId: null,
      errorKind: 'date',
      reason: dateCtx.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const cleanRuntime = normalizeStateRuntime(state);

  for (const fSpec of RUNTIME_FIELD_SPECS) {
    if (Object.hasOwn(drafts, fSpec.stateKey)) {
      const rawDraft = drafts[fSpec.stateKey] === '__BAD_INPUT__' ? '' : String(drafts[fSpec.stateKey]);
      const parsed = fSpec.kind === 'eur'
        ? parseEurCentsStrict(rawDraft, { minCents: fSpec.min, maxCents: fSpec.max })
        : (fSpec.kind === 'age'
            ? parseAgeStrict(rawDraft)
            : (fSpec.kind === 'months30m' ? parseInsuredMonths30mStrict(rawDraft) : parseInsuredMonthsStrict(rawDraft)));
      if (!parsed.ok) {
        return {
          ok: false,
          status: parsed.status,
          errorDomId: fSpec.domId,
          errorKind: fSpec.kind,
          reason: parsed.reason,
          actionsAllowed: false,
          snapshot: null,
          dateCtx
        };
      }
      cleanRuntime[fSpec.stateKey] = parsed.value;
    }
  }

  // Strict cross-field guards:
  // 1) insuredMonths30m <= insuredMonths5y (NO silent clamping!)
  // 2) insuredMonths5y - insuredMonths30m <= 30 (older 30 months of 5-year frame cannot exceed 30 insured months)
  if (cleanRuntime.insuredMonths30m > cleanRuntime.insuredMonths5y) {
    return {
      ok: false,
      status: 'outOfRange',
      errorField: 'insuredMonths30m',
      errorDomId: 'months30mInput',
      errorKind: 'monthsOrder',
      reason: 'insuredMonths30m-exceeds-5y',
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }
  if (cleanRuntime.insuredMonths5y - cleanRuntime.insuredMonths30m > 30) {
    return {
      ok: false,
      status: 'outOfRange',
      errorField: 'insuredMonths5y',
      errorDomId: 'monthsInput',
      errorKind: 'monthsGap',
      reason: 'insuredMonths5y-exceeds-30m-plus-30',
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const engineInputs = {
    monthlyGrossEur: CK.formatMinorToDecimalString(BigInt(cleanRuntime.monthlyGrossCents), 2, ','),
    taxClass: cleanRuntime.taxClass,
    hasChild: cleanRuntime.hasChild,
    ageYears: String(cleanRuntime.ageYears),
    insuredMonths30m: String(cleanRuntime.insuredMonths30m),
    insuredMonths5y: String(cleanRuntime.insuredMonths5y),
    separationType: cleanRuntime.separationType
  };

  const evalRes = kitEngine.evaluate(engineInputs, {
    evaluationDate: dateCtx.evaluationDate,
    now
  });
  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return {
      ok: false,
      status: evalRes.status,
      errorField: evalRes.errorField || null,
      errorDomId: evalRes.errorField === 'insuredMonths30m' ? 'months30mInput' : null,
      errorKind: evalRes.errorField === 'insuredMonths30m' ? 'monthsOrder' : 'engine',
      reason: evalRes.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }
  return projectSnapshotToResult(cleanRuntime, evalRes.snapshot, dateCtx);
}

// Strict API validation:
// - Strict unit separation: monthlyGrossEur = EUR (string or finite number), monthlyGrossCents = integer cents ONLY!
// - Reject providing BOTH monthlyGrossEur and monthlyGrossCents simultaneously.
// - Strict insuredMonths30m <= insuredMonths5y validation (zero silent clamping).
// - Strict evaluationDate validation (reject null, "", " ", arrays, invalid calendar dates).
function computeDeAlg1(input = {}, options = {}) {
  if (input !== undefined && (input === null || typeof input !== 'object' || Array.isArray(input))) {
    return { ok: false, status: 'invalid', errorField: 'input', actionsAllowed: false, snapshot: null };
  }
  if (options !== undefined && (options === null || typeof options !== 'object' || Array.isArray(options))) {
    return { ok: false, status: 'invalid', errorField: 'options', actionsAllowed: false, snapshot: null };
  }
  const src = input || {};
  const opts = options || {};

  // P2-01: Strict evaluationDate check in both input and options
  const hasSrcDate = Object.hasOwn(src, 'evaluationDate') && src.evaluationDate !== undefined;
  const hasOptDate = Object.hasOwn(opts, 'evaluationDate') && opts.evaluationDate !== undefined;
  if (hasSrcDate && !isValidIsoDateStrict(src.evaluationDate)) {
    return { ok: false, status: 'invalid', errorField: 'evaluationDate', reason: 'invalid-evaluation-date', actionsAllowed: false, snapshot: null };
  }
  if (hasOptDate && !isValidIsoDateStrict(opts.evaluationDate)) {
    return { ok: false, status: 'invalid', errorField: 'evaluationDate', reason: 'invalid-evaluation-date', actionsAllowed: false, snapshot: null };
  }

  const taxClass = src.taxClass !== undefined ? src.taxClass : DEFAULT_STATE.taxClass;
  if (typeof taxClass !== 'string' || !TAX_CLASSES.includes(taxClass)) {
    return { ok: false, status: 'invalid', errorField: 'taxClass', actionsAllowed: false, snapshot: null };
  }

  const separationType = src.separationType !== undefined ? src.separationType : DEFAULT_STATE.separationType;
  if (typeof separationType !== 'string' || !SEPARATION_TYPES.includes(separationType)) {
    return { ok: false, status: 'invalid', errorField: 'separationType', actionsAllowed: false, snapshot: null };
  }

  if (src.hasChild !== undefined && typeof src.hasChild !== 'boolean') {
    return { ok: false, status: 'invalid', errorField: 'hasChild', actionsAllowed: false, snapshot: null };
  }
  const hasChild = src.hasChild ?? DEFAULT_STATE.hasChild;

  // P1-03: Strict EUR vs cents separation
  const hasEur = Object.hasOwn(src, 'monthlyGrossEur') && src.monthlyGrossEur !== undefined;
  const hasCents = Object.hasOwn(src, 'monthlyGrossCents') && src.monthlyGrossCents !== undefined;
  if (hasEur && hasCents) {
    return { ok: false, status: 'invalid', errorField: 'monthlyGrossEur', reason: 'ambiguous-wage-units', actionsAllowed: false, snapshot: null };
  }

  let monthlyGrossCents = DEFAULT_STATE.monthlyGrossCents;
  if (hasEur) {
    const rawEur = src.monthlyGrossEur;
    if (typeof rawEur === 'string') {
      const parsed = parseEurCentsStrict(rawEur, { minCents: 0, maxCents: MAX_MONTHLY_GROSS_CENTS });
      if (!parsed.ok) {
        return { ok: false, status: parsed.status, errorField: 'monthlyGrossEur', reason: parsed.reason, actionsAllowed: false, snapshot: null };
      }
      monthlyGrossCents = parsed.value;
    } else if (typeof rawEur === 'number') {
      if (!Number.isFinite(rawEur) || rawEur < 0 || rawEur > MAX_MONTHLY_GROSS_CENTS / 100) {
        return { ok: false, status: 'outOfRange', errorField: 'monthlyGrossEur', actionsAllowed: false, snapshot: null };
      }
      const parsed = parseEurCentsStrict(String(rawEur), { minCents: 0, maxCents: MAX_MONTHLY_GROSS_CENTS });
      if (!parsed.ok) {
        return { ok: false, status: parsed.status, errorField: 'monthlyGrossEur', reason: parsed.reason, actionsAllowed: false, snapshot: null };
      }
      monthlyGrossCents = parsed.value;
    } else {
      return { ok: false, status: 'invalid', errorField: 'monthlyGrossEur', actionsAllowed: false, snapshot: null };
    }
  } else if (hasCents) {
    const rawCents = src.monthlyGrossCents;
    if (typeof rawCents !== 'number' || !Number.isSafeInteger(rawCents) || rawCents < 0 || rawCents > MAX_MONTHLY_GROSS_CENTS) {
      return { ok: false, status: typeof rawCents === 'number' ? 'outOfRange' : 'invalid', errorField: 'monthlyGrossCents', actionsAllowed: false, snapshot: null };
    }
    monthlyGrossCents = rawCents;
  }

  const parseIntField = (key, min, max, fallback) => {
    if (!Object.hasOwn(src, key) || src[key] === undefined) return { ok: true, value: fallback, explicit: false };
    const v = src[key];
    if (typeof v === 'string') {
      const p = parseBoundedWholeIntStrict(v, { min, max });
      if (!p.ok) return { ok: false, status: p.status, errorField: key, reason: p.reason };
      return { ok: true, value: p.value, explicit: true };
    }
    if (typeof v === 'number') {
      if (!Number.isSafeInteger(v) || v < min || v > max) return { ok: false, status: 'outOfRange', errorField: key };
      return { ok: true, value: v, explicit: true };
    }
    return { ok: false, status: 'invalid', errorField: key };
  };

  const ageRes = parseIntField('ageYears', MIN_AGE_YEARS, MAX_AGE_YEARS, DEFAULT_STATE.ageYears);
  if (!ageRes.ok) return { ...ageRes, actionsAllowed: false, snapshot: null };

  const m5yRes = parseIntField('insuredMonths5y', 0, MAX_INSURED_MONTHS, DEFAULT_STATE.insuredMonths5y);
  if (!m5yRes.ok) return { ...m5yRes, actionsAllowed: false, snapshot: null };

  const default30m = m5yRes.explicit ? Math.min(MAX_INSURED_MONTHS_30M, m5yRes.value) : DEFAULT_STATE.insuredMonths30m;
  const m30mRes = parseIntField('insuredMonths30m', 0, MAX_INSURED_MONTHS_30M, default30m);
  if (!m30mRes.ok) return { ...m30mRes, actionsAllowed: false, snapshot: null };

  if (m30mRes.value > m5yRes.value) {
    return {
      ok: false,
      status: 'outOfRange',
      errorField: 'insuredMonths30m',
      reason: 'insuredMonths30m-exceeds-5y',
      actionsAllowed: false,
      snapshot: null
    };
  }
  if (m5yRes.value - m30mRes.value > 30) {
    return {
      ok: false,
      status: 'outOfRange',
      errorField: 'insuredMonths5y',
      reason: 'insuredMonths5y-exceeds-30m-plus-30',
      actionsAllowed: false,
      snapshot: null
    };
  }

  const runtimePatch = {
    monthlyGrossCents,
    taxClass,
    hasChild,
    ageYears: ageRes.value,
    insuredMonths30m: m30mRes.value,
    insuredMonths5y: m5yRes.value,
    separationType
  };

  const hasExplicitDateOrClock = hasSrcDate || hasOptDate || opts.now !== undefined;
  return evaluateRuntimeWithDrafts(runtimePatch, {}, {
    evaluationDate: hasSrcDate ? src.evaluationDate : (hasOptDate ? opts.evaluationDate : (hasExplicitDateOrClock ? undefined : LAW_META.effectiveFrom)),
    now: opts.now
  });
}

return Object.freeze({
  LAW_META,
  isLawReviewDue,
  TAX_CLASSES,
  SEPARATION_TYPES,
  MAX_MONTHLY_GROSS_CENTS,
  BBG_MONTHLY_CENTS,
  BBG_MONTHLY_CENTS_2026,
  MIN_AGE_YEARS,
  MAX_AGE_YEARS,
  MAX_INSURED_MONTHS_30M,
  MAX_INSURED_MONTHS,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtEur,
  fmtSignedEur,
  fmtEurCents,
  fmtSignedEurCents,
  fmtPctBps,
  fmtMonthsFromDays,
  formatCentsForInput,
  parseEurCentsStrict,
  parseAgeStrict,
  parseInsuredMonths30mStrict,
  parseInsuredMonthsStrict,
  isValidIsoDateStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computeDeAlg1
});
})();

if (typeof module !== 'undefined') {
  module.exports = DeAlg1Calc;
}
