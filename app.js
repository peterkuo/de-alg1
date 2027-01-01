'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const alg1Mod = isNodeCjs
  ? require('./calc.js')
  : (typeof DeAlg1Calc !== 'undefined' ? DeAlg1Calc : null);

if (!alg1Mod) {
  throw new Error('DeAlg1Calc (calc.js) must be loaded before app.js');
}

const {
  isLawReviewDue,
  TAX_CLASSES,
  SEPARATION_TYPES,
  MAX_MONTHLY_GROSS_CENTS,
  MIN_AGE_YEARS,
  MAX_AGE_YEARS,
  MAX_INSURED_MONTHS_30M,
  MAX_INSURED_MONTHS,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtEurCents,
  fmtPctBps,
  fmtMonthsFromDays,
  formatCentsForInput,
  parseEurCentsStrict,
  parseAgeStrict,
  parseInsuredMonths30mStrict,
  parseInsuredMonthsStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts
} = alg1Mod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266 Guardrail: ALL derived outputs including traceRuleVal are retracted to '—' on invalid draft!
  const DERIVED_OUTPUT_IDS = [
    'heroMonthlyOut', 'heroSubOut',
    'barTermVal', 'barQuitVal', 'barChildVal',
    'leistungOut', 'leistungSub',
    'rateOut', 'rateSub',
    'durationOut', 'durationSub',
    'sperrOut', 'sperrSub',
    'traceRuleVal'
  ];

  const stateSchema = CalculatorKit.createStrictStateSchema({
    monthlyGrossCents: {
      type: 'int',
      min: 0,
      max: MAX_MONTHLY_GROSS_CENTS,
      default: DEFAULT_STATE.monthlyGrossCents,
      v2String: true
    },
    taxClass: { type: 'enum', options: [...TAX_CLASSES], default: DEFAULT_STATE.taxClass },
    hasChild: { type: 'boolean', default: DEFAULT_STATE.hasChild },
    ageYears: { type: 'int', min: MIN_AGE_YEARS, max: MAX_AGE_YEARS, default: DEFAULT_STATE.ageYears },
    insuredMonths30m: { type: 'int', min: 0, max: MAX_INSURED_MONTHS_30M, default: DEFAULT_STATE.insuredMonths30m },
    insuredMonths5y: { type: 'int', min: 0, max: MAX_INSURED_MONTHS, default: DEFAULT_STATE.insuredMonths5y },
    separationType: { type: 'enum', options: [...SEPARATION_TYPES], default: DEFAULT_STATE.separationType }
  }, {
    normalizeState: normalizeStateRuntime,
    crossCheck: st => st.insuredMonths30m <= st.insuredMonths5y && (st.insuredMonths5y - st.insuredMonths30m) <= 30
  });

  const PRESET_BTN_MAP = [
    ['standard', 'presetStdBtn'],
    ['family', 'presetFamilyBtn'],
    ['seniorBbg', 'presetSeniorBtn'],
    ['quitSperrzeit', 'presetQuitBtn']
  ];

  function statesMatch(a, b) {
    return a.monthlyGrossCents === b.monthlyGrossCents &&
      a.taxClass === b.taxClass &&
      a.hasChild === b.hasChild &&
      a.ageYears === b.ageYears &&
      a.insuredMonths30m === b.insuredMonths30m &&
      a.insuredMonths5y === b.insuredMonths5y &&
      a.separationType === b.separationType;
  }

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'de-alg1',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'grossInput',
        field: 'monthlyGrossCents',
        parse: raw => parseEurCentsStrict(raw, { minCents: 0, maxCents: MAX_MONTHLY_GROSS_CENTS }),
        formatDisplay: (val, { lang }) => formatCentsForInput(val, lang),
        formatFocus: (val, { lang }) => formatCentsForInput(val, lang),
        stepDownId: 'grossDown',
        stepUpId: 'grossUp',
        stepDelta: 25000,
        stepMin: 0,
        stepMax: MAX_MONTHLY_GROSS_CENTS
      },
      {
        id: 'ageInput',
        field: 'ageYears',
        parse: raw => parseAgeStrict(raw),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'ageDown',
        stepUpId: 'ageUp',
        stepDelta: 1,
        stepMin: MIN_AGE_YEARS,
        stepMax: MAX_AGE_YEARS
      },
      {
        id: 'months30mInput',
        field: 'insuredMonths30m',
        parse: raw => parseInsuredMonths30mStrict(raw),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'months30mDown',
        stepUpId: 'months30mUp',
        stepDelta: 1,
        stepMin: st => Math.max(0, st.insuredMonths5y - 30),
        stepMax: st => Math.min(MAX_INSURED_MONTHS_30M, st.insuredMonths5y)
      },
      {
        id: 'monthsInput',
        field: 'insuredMonths5y',
        parse: raw => parseInsuredMonthsStrict(raw),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'monthsDown',
        stepUpId: 'monthsUp',
        stepDelta: 1,
        stepMin: st => st.insuredMonths30m,
        stepMax: st => Math.min(MAX_INSURED_MONTHS, st.insuredMonths30m + 30)
      }
    ],
    segmented: [
      {
        selector: '[data-tax-class]',
        datasetKey: 'taxClass',
        field: 'taxClass'
      },
      {
        selector: '[data-has-child]',
        datasetKey: 'hasChild',
        field: 'hasChild',
        parseValue: v => v === 'true',
        serializeValue: v => String(Boolean(v))
      },
      {
        selector: '[data-separation-type]',
        datasetKey: 'separationType',
        field: 'separationType'
      }
    ],
    toggles: [],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const draftKeys = Object.keys(drafts);
      for (const [presetKey, btnId] of PRESET_BTN_MAP) {
        const btn = el(btnId);
        if (btn) {
          const active = draftKeys.length === 0 && statesMatch(state, SCENARIO_PRESETS[presetKey]);
          btn.setAttribute('aria-pressed', String(active));
        }
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const pill = el('statusPill');
      const banner = el('insightBanner');
      const heroOut = el('heroMonthlyOut');
      const barTermVal = el('barTermVal');
      const barQuitVal = el('barQuitVal');
      const barChildVal = el('barChildVal');
      const barTermFill = el('barTermFill');
      const barQuitFill = el('barQuitFill');
      const barChildFill = el('barChildFill');
      const sperrOut = el('sperrOut');

      if (!res.ok || (hasDraftError && draftKeys.length > 0)) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        let errMsg = t.invalidEurFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
        if (res.status === 'notApplicable') {
          errMsg = t.dateNotApplicableHint;
        } else if (res.errorKind === 'age') {
          errMsg = t.invalidAgeFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
        } else if (res.errorKind === 'months30m') {
          errMsg = t.invalidMonths30mFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
        } else if (res.errorKind === 'monthsOrder') {
          errMsg = t.invalidMonthsOrder;
        } else if (res.errorKind === 'monthsGap') {
          errMsg = t.invalidMonthsGap;
        } else if (res.errorKind === 'months') {
          errMsg = t.invalidMonthsFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
        }

        if (badInput) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        // R266: clear ALL stale highlight classes & retract every derived output including traceRuleVal!
        heroOut.classList.remove('muted-hero');
        barTermVal.classList.remove('accent-text', 'negative-text');
        barQuitVal.classList.remove('accent-text', 'negative-text');
        barChildVal.classList.remove('accent-text', 'negative-text');
        barTermFill.classList.remove('is-winner', 'is-warn');
        barQuitFill.classList.remove('is-winner', 'is-warn');
        barChildFill.classList.remove('is-winner', 'is-warn');
        sperrOut.classList.remove('accent-text', 'negative-text');

        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        barTermFill.style.width = '0%';
        barQuitFill.style.width = '0%';
        barChildFill.style.width = '0%';
        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const zeroStr = fmtEurCents(0, lang);
      const monthlyStr = fmtEurCents(res.effectiveMonthlyAlg1Cents, lang);
      const dailyStr = fmtEurCents(res.effectiveDailyAlg1Cents, lang);
      const totalStr = fmtEurCents(res.effectiveTotalAlg1Cents, lang);
      const totalNoStr = fmtEurCents(res.totalNoSperrzeitCents, lang);
      const totalWithStr = fmtEurCents(res.totalWithSperrzeitCents, lang);
      const lossCfStr = fmtEurCents(res.sperrzeitLossCentsCounterfactual, lang);
      const leStr = fmtEurCents(res.dailyLeistungsentgeltCents, lang);
      const bemStr = fmtEurCents(res.dailyBemessungsentgeltCents, lang);
      const lstStr = fmtEurCents(res.lstDailyCents, lang);
      const solzStr = fmtEurCents(res.solzDailyCents, lang);
      const pctStr = fmtPctBps(res.grossReplacementBps, lang);
      const m60Str = fmtEurCents(res.monthlyAlg1Rate60Cents, lang);
      const m67Str = fmtEurCents(res.monthlyAlg1Rate67Cents, lang);
      const bonusStr = fmtEurCents(res.childRateBonusMonthlyCents, lang);
      const payMonthsStr = fmtMonthsFromDays(res.effectivePayableDays, lang);

      if (res.eligible && !res.isVoluntaryQuit) {
        pill.dataset.status = 'ok';
        pill.textContent = t.statusEligibleFmt
          .replaceAll('{months}', String(res.baseDurationMonths))
          .replaceAll('{rate}', String(res.leistungssatzPct));
        heroOut.classList.remove('muted-hero');
        heroOut.textContent = t.heroMonthlyFmt.replaceAll('{monthly}', monthlyStr);
        el('heroSubOut').textContent = t.subMetricEligibleFmt
          .replaceAll('{daily}', dailyStr)
          .replaceAll('{days}', String(res.effectivePayableDays))
          .replaceAll('{total}', totalStr)
          .replaceAll('{pct}', pctStr);
      } else if (res.eligible && res.isVoluntaryQuit) {
        pill.dataset.status = 'warn';
        pill.textContent = t.statusSperrzeitFmt
          .replaceAll('{payMonths}', payMonthsStr)
          .replaceAll('{baseMonths}', String(res.baseDurationMonths));
        heroOut.classList.remove('muted-hero');
        heroOut.textContent = t.heroMonthlyFmt.replaceAll('{monthly}', monthlyStr);
        el('heroSubOut').textContent = t.subMetricSperrzeitFmt
          .replaceAll('{daily}', dailyStr)
          .replaceAll('{payDays}', String(res.effectivePayableDays))
          .replaceAll('{baseDays}', String(res.baseDurationDays))
          .replaceAll('{total}', totalStr)
          .replaceAll('{loss}', lossCfStr);
      } else {
        pill.dataset.status = 'warn';
        pill.textContent = res.isAtOrPastRetirementAge ? t.statusRetired : t.statusIneligible;
        heroOut.classList.add('muted-hero');
        heroOut.textContent = t.heroIneligibleFmt.replaceAll('{zero}', zeroStr);
        el('heroSubOut').textContent = res.isAtOrPastRetirementAge
          ? t.subMetricIneligibleRetired
          : (!res.hasMinInsuredMonths
              ? t.subMetricIneligibleMonthsFmt.replaceAll('{missing}', String(res.missingInsuredMonths))
              : t.subMetricIneligibleZeroFmt);
      }

      // 3-bar apples-to-apples total comparison on the exact same EUR scale:
      // Termination total vs Voluntary Quit total vs 67% Child-rate total (same payable days as Termination)
      const totalRate67Cents = res.eligible ? res.dailyAlg1Rate67Cents * res.baseDurationDays : 0;
      const maxTotal = Math.max(res.totalNoSperrzeitCents, res.totalWithSperrzeitCents, totalRate67Cents, 100);
      const wTerm = res.eligible ? Math.min(100, Math.max(4, (res.totalNoSperrzeitCents / maxTotal) * 100)) : 0;
      const wQuit = res.eligible ? Math.min(100, Math.max(4, (res.totalWithSperrzeitCents / maxTotal) * 100)) : 0;
      const wChild = res.eligible ? Math.min(100, Math.max(4, (totalRate67Cents / maxTotal) * 100)) : 0;

      barTermFill.style.width = `${wTerm.toFixed(1)}%`;
      barQuitFill.style.width = `${wQuit.toFixed(1)}%`;
      barChildFill.style.width = `${wChild.toFixed(1)}%`;

      barTermFill.classList.toggle('is-winner', res.eligible && !res.isVoluntaryQuit);
      barTermFill.classList.remove('is-warn');
      barQuitFill.classList.toggle('is-warn', res.eligible && res.isVoluntaryQuit);
      barQuitFill.classList.remove('is-winner');
      barChildFill.classList.toggle('is-winner', res.eligible && state.hasChild);
      barChildFill.classList.remove('is-warn');

      barTermVal.textContent = totalNoStr;
      barQuitVal.textContent = totalWithStr;
      barChildVal.textContent = fmtEurCents(totalRate67Cents, lang);

      barTermVal.classList.toggle('accent-text', res.eligible && !res.isVoluntaryQuit);
      barQuitVal.classList.toggle('negative-text', res.eligible && res.isVoluntaryQuit);
      barChildVal.classList.toggle('accent-text', res.eligible && state.hasChild);

      // 4 KPI cells
      el('leistungOut').textContent = `${leStr} / ${lang === 'de' ? 'Tag' : 'day'}`;
      el('leistungSub').textContent = res.solzDailyCents > 0
        ? t.kpiLeistungSolzSubFmt
            .replaceAll('{bem}', bemStr)
            .replaceAll('{lst}', lstStr)
            .replaceAll('{solz}', solzStr)
        : t.kpiLeistungSubFmt
            .replaceAll('{bem}', bemStr)
            .replaceAll('{lst}', lstStr);

      el('rateOut').textContent = t.kpiRateTitleFmt
        .replaceAll('{rate}', String(res.leistungssatzPct))
        .replaceAll('{altRate}', state.hasChild ? '60' : '67')
        .replaceAll('{altMonthly}', state.hasChild ? m60Str : m67Str);
      el('rateSub').textContent = (state.hasChild ? t.kpiRateSubChildFmt : t.kpiRateSubNoChildFmt)
        .replaceAll('{bonus}', bonusStr);

      if (res.eligible) {
        el('durationOut').textContent = res.isVoluntaryQuit
          ? t.kpiDurationSperrFmt
              .replaceAll('{payDays}', String(res.effectivePayableDays))
              .replaceAll('{baseDays}', String(res.baseDurationDays))
          : t.kpiDurationOkFmt
              .replaceAll('{months}', String(res.baseDurationMonths))
              .replaceAll('{days}', String(res.baseDurationDays));
        el('durationSub').textContent = res.baseDurationMonths >= 24
          ? t.kpiDurationMaxSub
          : t.kpiDurationNextSubFmt
              .replaceAll('{age}', String(state.ageYears))
              .replaceAll('{ins30}', String(state.insuredMonths30m))
              .replaceAll('{ins}', String(state.insuredMonths5y))
              .replaceAll('{bbgState}', res.bbgCapped ? t.bbgStateCapped : t.bbgStateWithin);
      } else {
        el('durationOut').textContent = res.isAtOrPastRetirementAge ? t.kpiDurationRetiredTitle : t.kpiDurationIneligTitle;
        el('durationSub').textContent = res.isAtOrPastRetirementAge
          ? t.kpiDurationRetiredSub
          : (!res.hasMinInsuredMonths
              ? t.kpiDurationMissSubFmt.replaceAll('{missing}', String(res.missingInsuredMonths))
              : t.subMetricIneligibleZeroFmt);
      }

      if (!res.eligible) {
        sperrOut.textContent = zeroStr;
        sperrOut.classList.remove('accent-text', 'negative-text');
        el('sperrSub').textContent = t.kpiSperrIneligSub;
      } else if (res.isVoluntaryQuit) {
        sperrOut.textContent = t.kpiSperrActiveFmt
          .replaceAll('{loss}', lossCfStr)
          .replaceAll('{redDays}', String(res.sperrzeitReductionDays));
        sperrOut.classList.remove('accent-text');
        sperrOut.classList.add('negative-text');
        el('sperrSub').textContent = t.kpiSperrActiveSubFmt
          .replaceAll('{payDays}', String(res.effectivePayableDays));
      } else {
        sperrOut.textContent = t.kpiSperrNoneFmt;
        sperrOut.classList.add('accent-text');
        sperrOut.classList.remove('negative-text');
        el('sperrSub').textContent = t.kpiSperrNoneSubFmt
          .replaceAll('{loss}', lossCfStr)
          .replaceAll('{redDays}', String(res.sperrzeitReductionDaysCounterfactual));
      }

      // Contextual insight banner
      const extraNotes = [];
      if (res.eligible && res.crossYearBbgNotice) {
        extraNotes.push(
          t.insightCrossYearBbgNote
            .replaceAll('{prevBbg}', fmtEurCents(res.priorYearBbgMonthlyCents, lang))
            .replaceAll('{curBbg}', fmtEurCents(res.bbgMonthlyCents, lang))
        );
      }
      if (res.eligible && state.ageYears === 66) {
        extraNotes.push(t.insightAge66Note);
      }
      const noteSuffix = extraNotes.length > 0 ? ' ' + extraNotes.join(' ') : '';

      if (!res.eligible) {
        banner.dataset.tone = 'info';
        banner.textContent = res.isAtOrPastRetirementAge
          ? t.insightIneligRetired
          : (!res.hasMinInsuredMonths30m
              ? t.insightIneligMonthsFmt
                  .replaceAll('{ins30}', String(state.insuredMonths30m))
                  .replaceAll('{ins}', String(state.insuredMonths5y))
                  .replaceAll('{baseMonthly}', fmtEurCents(res.monthlyAlg1BaseCents, lang))
              : t.insightIneligZeroFmt);
      } else if (res.isVoluntaryQuit) {
        banner.dataset.tone = 'warn';
        banner.textContent = t.insightSperrFmt
          .replaceAll('{redDays}', String(res.sperrzeitReductionDays))
          .replaceAll('{baseDays}', String(res.baseDurationDays))
          .replaceAll('{loss}', lossCfStr)
          .replaceAll('{totalWith}', totalWithStr)
          .replaceAll('{totalNo}', totalNoStr) + noteSuffix;
      } else if (res.bbgCapped) {
        banner.dataset.tone = 'info';
        banner.textContent = t.insightBbgFmt
          .replaceAll('{bbg}', fmtEurCents(res.bbgMonthlyCents, lang))
          .replaceAll('{sk}', state.taxClass)
          .replaceAll('{rate}', String(res.leistungssatzPct))
          .replaceAll('{monthly}', monthlyStr)
          .replaceAll('{total}', totalStr) + noteSuffix;
      } else {
        banner.dataset.tone = 'ok';
        banner.textContent = t.insightOkFmt
          .replaceAll('{sk}', state.taxClass)
          .replaceAll('{le}', leStr)
          .replaceAll('{rate}', String(res.leistungssatzPct))
          .replaceAll('{daily}', dailyStr)
          .replaceAll('{monthly}', monthlyStr)
          .replaceAll('{months}', String(res.baseDurationMonths))
          .replaceAll('{total}', totalStr) + noteSuffix;
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy: zero personal wage, tax class, amounts, or #-hash unless explicitly opted in!
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl,
          copyText,
          copiedMessage: t.shareCopied
        };
      }

      const summary = t.summaryTemplate
        .replaceAll('{gross}', fmtEurCents(state.monthlyGrossCents, lang))
        .replaceAll('{sk}', state.taxClass)
        .replaceAll('{rate}', String(res.leistungssatzPct))
        .replaceAll('{age}', String(state.ageYears))
        .replaceAll('{ins}', String(state.insuredMonths5y))
        .replaceAll('{le}', fmtEurCents(res.dailyLeistungsentgeltCents, lang))
        .replaceAll('{monthly}', fmtEurCents(res.effectiveMonthlyAlg1Cents, lang))
        .replaceAll('{daily}', fmtEurCents(res.effectiveDailyAlg1Cents, lang))
        .replaceAll('{payDays}', String(res.effectivePayableDays))
        .replaceAll('{baseDays}', String(res.baseDurationDays))
        .replaceAll('{redDays}', String(res.sperrzeitReductionDays))
        .replaceAll('{total}', fmtEurCents(res.effectiveTotalAlg1Cents, lang))
        .replaceAll('{totalNo}', fmtEurCents(res.totalNoSperrzeitCents, lang))
        .replaceAll('{totalWith}', fmtEurCents(res.totalWithSperrzeitCents, lang))
        .replaceAll('{loss}', fmtEurCents(res.sperrzeitLossCentsCounterfactual, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${summary}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;

      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      return [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: 'Active RuleSet' }, { kind: 'text', value: res.snapshot ? res.snapshot.ruleSetId : 'de-sgb3-pap-2027' }, { kind: 'text', value: 'id' }],
        [{ kind: 'text', value: 'Monthly Gross Salary' }, { kind: 'validated-number', minor: BigInt(state.monthlyGrossCents), digits: 2 }, { kind: 'text', value: 'EUR/mo' }],
        [{ kind: 'text', value: 'BBG Cap Applied' }, { kind: 'text', value: res.bbgCapped ? 'true' : 'false' }, { kind: 'text', value: 'boolean' }],
        [{ kind: 'text', value: 'Cross-Year BBG Notice' }, { kind: 'text', value: res.crossYearBbgNotice ? 'true' : 'false' }, { kind: 'text', value: 'boolean' }],
        [{ kind: 'text', value: 'Retirement Age Cutoff (§ 136 Abs. 2)' }, { kind: 'text', value: res.isAtOrPastRetirementAge ? 'true' : 'false' }, { kind: 'text', value: 'boolean' }],
        [{ kind: 'text', value: 'Tax Class (Lohnsteuerklasse)' }, { kind: 'text', value: state.taxClass }, { kind: 'text', value: 'class' }],
        [{ kind: 'text', value: 'Eligible Child (§ 149 SGB III)' }, { kind: 'text', value: state.hasChild ? 'true (67%)' : 'false (60%)' }, { kind: 'text', value: 'rate' }],
        [{ kind: 'text', value: 'Age at Claim Start' }, { kind: 'validated-number', minor: BigInt(state.ageYears), digits: 0 }, { kind: 'text', value: 'years' }],
        [{ kind: 'text', value: 'Insured Months (Last 30m Rahmenfrist)' }, { kind: 'validated-number', minor: BigInt(state.insuredMonths30m), digits: 0 }, { kind: 'text', value: 'months' }],
        [{ kind: 'text', value: 'Insured Months (Last 5y)' }, { kind: 'validated-number', minor: BigInt(state.insuredMonths5y), digits: 0 }, { kind: 'text', value: 'months' }],
        [{ kind: 'text', value: 'Separation Type' }, { kind: 'text', value: state.separationType }, { kind: 'text', value: 'type' }],
        [{ kind: 'text', value: 'Daily Bemessungsentgelt (§ 151)' }, { kind: 'validated-number', minor: BigInt(res.dailyBemessungsentgeltCents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: '20% Social Security Flat Deduction' }, { kind: 'validated-number', minor: BigInt(res.svPauschaleDailyCents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: 'Daily Lohnsteuer (BMF PAP 2026)' }, { kind: 'validated-number', minor: BigInt(res.lstDailyCents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: 'Daily Solidaritätszuschlag' }, { kind: 'validated-number', minor: BigInt(res.solzDailyCents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: 'Daily Leistungsentgelt (§ 153)' }, { kind: 'validated-number', minor: BigInt(res.dailyLeistungsentgeltCents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: 'Daily ALG I' }, { kind: 'validated-number', minor: BigInt(res.effectiveDailyAlg1Cents), digits: 2 }, { kind: 'text', value: 'EUR/day' }],
        [{ kind: 'text', value: 'Monthly ALG I (× 30 days, § 154)' }, { kind: 'validated-number', minor: BigInt(res.effectiveMonthlyAlg1Cents), digits: 2 }, { kind: 'text', value: 'EUR/mo' }],
        [{ kind: 'text', value: 'Monthly ALG I (60% no child)' }, { kind: 'validated-number', minor: BigInt(res.monthlyAlg1Rate60Cents), digits: 2 }, { kind: 'text', value: 'EUR/mo' }],
        [{ kind: 'text', value: 'Monthly ALG I (67% with child)' }, { kind: 'validated-number', minor: BigInt(res.monthlyAlg1Rate67Cents), digits: 2 }, { kind: 'text', value: 'EUR/mo' }],
        [{ kind: 'text', value: 'Base Entitlement Duration (§ 147)' }, { kind: 'validated-number', minor: BigInt(res.baseDurationDays), digits: 0 }, { kind: 'text', value: 'days' }],
        [{ kind: 'text', value: 'Sperrzeit Reduction (§ 148)' }, { kind: 'validated-number', minor: BigInt(res.sperrzeitReductionDays), digits: 0 }, { kind: 'text', value: 'days' }],
        [{ kind: 'text', value: 'Effective Payable Days' }, { kind: 'validated-number', minor: BigInt(res.effectivePayableDays), digits: 0 }, { kind: 'text', value: 'days' }],
        [{ kind: 'text', value: 'Total Benefit (Effective)' }, { kind: 'validated-number', minor: BigInt(res.effectiveTotalAlg1Cents), digits: 2 }, { kind: 'text', value: 'EUR' }],
        [{ kind: 'text', value: 'Total Benefit (Termination / No Sperrzeit)' }, { kind: 'validated-number', minor: BigInt(res.totalNoSperrzeitCents), digits: 2 }, { kind: 'text', value: 'EUR' }],
        [{ kind: 'text', value: 'Total Benefit (Voluntary Quit / Sperrzeit)' }, { kind: 'validated-number', minor: BigInt(res.totalWithSperrzeitCents), digits: 2 }, { kind: 'text', value: 'EUR' }],
        [{ kind: 'text', value: 'Sperrzeit Total Loss (Counterfactual)' }, { kind: 'validated-number', minor: BigInt(res.sperrzeitLossCentsCounterfactual), digits: 2 }, { kind: 'text', value: 'EUR' }]
      ];
    }
  });

  for (const [presetKey, btnId] of PRESET_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      workbench.applyExternalState(SCENARIO_PRESETS[presetKey], {
        persist: true,
        pushToHistory: true,
        historyLabel: `preset-${presetKey}`
      });
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (typeof module !== 'undefined') {
  module.exports = alg1Mod;
}
})();
