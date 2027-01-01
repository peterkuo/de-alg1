'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "de-alg1",
  "revision": "2.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "DE",
    "jurisdiction": "DE-National",
    "taxYear": 2027,
    "effectiveFrom": "2027-01-01",
    "effectiveTo": "2027-12-31",
    "reviewDue": "2028-01-01",
    "authority": "Bundesagentur für Arbeit (BA) & Bundesministerium der Finanzen (BMF) — SGB III §§ 136, 142–159, SV-Rechengrößenverordnung 2027 (BGBl. 2026 I Nr. 387) & BMF PAP 2026 Anlage 2 (Übergangsregelung BMF-Schreiben 04.12.2026)",
    "officialUrl": "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/finanzielle-hilfen/arbeitslosengeld-anspruch-hoehe-dauer",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Berlin",
    "sources": [
      "Sozialversicherungs-Rechengrößenverordnung 2027 (BGBl. 2026 I Nr. 387 vom 18.12.2026, BMAS): Bundeseinheitliche BBG Arbeitslosen-/Rentenversicherung 2027 €8.850,00/Monat (€106.200,00/Jahr; 2026: €8.450,00/Monat = €101.400,00/Jahr); BBG KV/PV 2027 €6.375,00/Monat (€76.500,00/Jahr; 2026: €69.750,00/Jahr); Bezugsgröße 2027 €49.560,00/Jahr; durchschnittlicher GKV-Zusatzbeitrag 2026 & 2027: 2,9 % (BMG)",
      "BMF-Schreiben vom 04.12.2026 (GZ IV C 5 - S 2361/00025/017/034) & BMF PAP 2026 Anlage 2 (12.11.2025, § 32a & § 39b EStG): Übergangsregelung zur Fortgeltung des PAP 2026 ab 01.01.2027 bis zur Verkündung des PAP 2027 (€36-Jahreslohnstufen, Grundfreibetrag €12.348, ANP €1.230, SAP €36, EFA StKl II €4.260, MVSPHB-Höchstbetrag €1.900 in allen Steuerklassen I–V inkl. StKl III, SolZ-Freigrenze €20.350 / StKl III €40.700, UPANTEIL-Abrundung ÷ 360 auf volle Cent)",
      "SGB III §§ 136, 142, 143, 147, 148, 149, 151, 153, 154, 159 & SGB VI §§ 35, 235: Regel-Anwartschaftszeit ≥ 12 Monate in 30 Monaten (5J-Fenster max. 30M + 30 ältere Monate); Regelaltersgrenze-Ausschluss (§ 136 Abs. 2 SGB III: kein Anspruch ab vollendetem 67. Lebensjahr); Anspruchsdauer 6–24 Monate; 20 % SV-Pauschale; Leistungssatz 60 % / 67 %; Sperrzeit 12 Wochen + mind. 1/4 Minderung"
    ],
    "exclusions": [
      "Unverbindliche lokale Modellrechnung für reguläres Arbeitslosengeld I (SGB III) — ersetzt keinen amtlichen Bewilligungsbescheid der Bundesagentur für Arbeit und keine Rechtsberatung",
      "Sonderfälle wie die verkürzte Anwartschaftszeit (§ 142 Abs. 2 SGB III: 6 Monate bei kurz Befristeten ≤ 14 Wochen), fiktive Bemessung (§ 152 SGB III), Nebeneinkommen (§ 155 SGB III), Steuerklassen-Faktorverfahren (IV mit Faktor) oder exakte taggenaue Geburtsdatumsprüfung im Übergangsalter 66 (§ 235 SGB VI) werden nicht gesondert abgebildet",
      "Jahresübergreifender Bemessungszeitraum: Bei Entgeltmonaten aus dem Vorjahr (z. B. 2026 bei Anspruchsbeginn 2027) gilt für jene Monate anteilig die Vorjahres-BBG (€8.450/Mon. für 2026 bzw. €8.050/Mon. für 2025); die Modellrechnung setzt die volle Jahres-BBG an und weist ab Überschreiten der Vorjahres-BBG gesondert darauf hin"
    ],
    "assumptions": [
      "Alle Geldbeträge und Steuerformeln laufen 100 % exakt in Euro-Cent / vollen Euro mit BigInt (HALF_UP für Bemessungsentgelt, SV-Pauschale & Tagessatz nach § 338 SGB III; FLOOR/CEIL inkl. UPANTEIL-Abrundung ÷ 360 exakt nach BMF PAP 2026 Anlage 2, null Gleitkommazahlen).",
      "Ab 01.01.2027 gilt die neue BBG ALV von €8.850,00/Monat (BGBl. 2026 I Nr. 387), während für den Lohnsteuerabzug gemäß BMF-Schreiben vom 04.12.2026 (Übergangsregelung) zunächst der BMF PAP 2026 Anlage 2 (mit BBGRV €101.400 / BBGKVPV €69.750 / MVSPHB €1.900 in I–V) fortgilt.",
      "Die 2026-Regelperiode (de-sgb3-pap-2026, BBG €8.450/Mon.) bleibt für historische Bewertungen 2026-01-01 bis 2026-12-31 vollständig erhalten."
    ]
  },
  "ruleSets": [
    {
      "id": "de-sgb3-pap-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "de2026"
    },
    {
      "id": "de-sgb3-pap-2027",
      "from": "2027-01-01",
      "toExclusive": "2028-01-01",
      "paramsRef": "de2027"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "monthlyGrossEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "4000,00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "taxClass",
      "type": "enum",
      "options": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI"
      ],
      "default": "I",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasChild",
      "type": "boolean",
      "default": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ageYears",
      "type": "integer",
      "min": "15",
      "max": "67",
      "default": "35",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "insuredMonths30m",
      "type": "integer",
      "min": "0",
      "max": "30",
      "default": "24",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "insuredMonths5y",
      "type": "integer",
      "min": "0",
      "max": "60",
      "default": "24",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "separationType",
      "type": "enum",
      "options": [
        "termination",
        "voluntary_quit"
      ],
      "default": "termination",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "standard-sk1",
      "kind": "synthetic",
      "values": {
        "monthlyGrossEur": "4000,00",
        "taxClass": "I",
        "hasChild": false,
        "ageYears": "35",
        "insuredMonths30m": "24",
        "insuredMonths5y": "24",
        "separationType": "termination"
      }
    },
    {
      "id": "family-sk3",
      "kind": "synthetic",
      "values": {
        "monthlyGrossEur": "5000,00",
        "taxClass": "III",
        "hasChild": true,
        "ageYears": "42",
        "insuredMonths30m": "30",
        "insuredMonths5y": "36",
        "separationType": "termination"
      }
    },
    {
      "id": "senior-bbg-24m",
      "kind": "official",
      "values": {
        "monthlyGrossEur": "8850,00",
        "taxClass": "I",
        "hasChild": false,
        "ageYears": "58",
        "insuredMonths30m": "30",
        "insuredMonths5y": "48",
        "separationType": "termination"
      }
    },
    {
      "id": "quit-sperrzeit",
      "kind": "official",
      "values": {
        "monthlyGrossEur": "4000,00",
        "taxClass": "I",
        "hasChild": false,
        "ageYears": "35",
        "insuredMonths30m": "24",
        "insuredMonths5y": "24",
        "separationType": "voluntary_quit"
      }
    }
  ],
  "params": {
    "de2026": {
      "maxMonthlyGrossCents": "100000000",
      "minAgeYears": "15",
      "maxAgeYears": "67",
      "maxInsuredMonths30m": "30",
      "maxInsuredMonths5y": "60",
      "bbgMonthlyCents": "845000",
      "priorYearBbgMonthlyCents": "805000",
      "maxVspRvCents": "943020",
      "maxVspKvPvCents": "714937",
      "w1Stkl5": "14071",
      "w2Stkl5": "34939",
      "up56W1": "1969",
      "up56W2": "10448",
      "taxClassConfig": {
        "I": {
          "code": "1",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "II": {
          "code": "2",
          "anpCap": "1230",
          "sapPlusEfa": "4296",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "III": {
          "code": "3",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "40700"
        },
        "IV": {
          "code": "4",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "V": {
          "code": "5",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "VI": {
          "code": "6",
          "anpCap": "0",
          "sapPlusEfa": "0",
          "alvRatePermille": "0",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        }
      },
      "separationConfig": {
        "termination": {
          "isQuit": "0"
        },
        "voluntary_quit": {
          "isQuit": "1"
        }
      }
    },
    "de2027": {
      "maxMonthlyGrossCents": "100000000",
      "minAgeYears": "15",
      "maxAgeYears": "67",
      "maxInsuredMonths30m": "30",
      "maxInsuredMonths5y": "60",
      "bbgMonthlyCents": "885000",
      "priorYearBbgMonthlyCents": "845000",
      "maxVspRvCents": "943020",
      "maxVspKvPvCents": "714937",
      "w1Stkl5": "14071",
      "w2Stkl5": "34939",
      "up56W1": "1969",
      "up56W2": "10448",
      "taxClassConfig": {
        "I": {
          "code": "1",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "II": {
          "code": "2",
          "anpCap": "1230",
          "sapPlusEfa": "4296",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "III": {
          "code": "3",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "40700"
        },
        "IV": {
          "code": "4",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "V": {
          "code": "5",
          "anpCap": "1230",
          "sapPlusEfa": "36",
          "alvRatePermille": "13",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        },
        "VI": {
          "code": "6",
          "anpCap": "0",
          "sapPlusEfa": "0",
          "alvRatePermille": "0",
          "capAlvCents": "190000",
          "solzFreiEuros": "20350"
        }
      },
      "separationConfig": {
        "termination": {
          "isQuit": "0"
        },
        "voluntary_quit": {
          "isQuit": "1"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedMonthlyGross",
      "op": "round.clamp",
      "args": [
        "$in.monthlyGrossEur"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxMonthlyGrossCents",
      "errorField": "monthlyGrossEur"
    },
    {
      "id": "checkedAge",
      "op": "round.clamp",
      "args": [
        "$in.ageYears"
      ],
      "hardMin": "$p.minAgeYears",
      "hardMax": "$p.maxAgeYears",
      "errorField": "ageYears"
    },
    {
      "id": "checkedInsuredMonths30m",
      "op": "round.clamp",
      "args": [
        "$in.insuredMonths30m"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxInsuredMonths30m",
      "errorField": "insuredMonths30m"
    },
    {
      "id": "checkedInsuredMonths5y",
      "op": "round.clamp",
      "args": [
        "$in.insuredMonths5y"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxInsuredMonths5y",
      "errorField": "insuredMonths5y"
    },
    {
      "id": "months30mMinus5y",
      "op": "math.sub",
      "args": [
        "$n.checkedInsuredMonths30m",
        "$n.checkedInsuredMonths5y"
      ]
    },
    {
      "id": "checkedMonthsOrder",
      "op": "round.clamp",
      "args": [
        "$n.months30mMinus5y"
      ],
      "hardMin": {
        "int": "-60"
      },
      "hardMax": {
        "int": "0"
      },
      "errorField": "insuredMonths30m"
    },
    {
      "id": "checkedMonthsGap",
      "op": "round.clamp",
      "args": [
        "$n.months30mMinus5y"
      ],
      "hardMin": {
        "int": "-30"
      },
      "hardMax": {
        "int": "60"
      },
      "errorField": "insuredMonths5y"
    },
    {
      "id": "bbgMonthlyCents",
      "op": "math.add",
      "args": [
        "$p.bbgMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "priorYearBbgMonthlyCents",
      "op": "math.add",
      "args": [
        "$p.priorYearBbgMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "crossYearBbgNotice",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonthlyGross",
        "$p.priorYearBbgMonthlyCents"
      ]
    },
    {
      "id": "bbgCapped",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonthlyGross",
        "$p.bbgMonthlyCents"
      ]
    },
    {
      "id": "cappedMonthlyGrossCents",
      "op": "math.min",
      "args": [
        "$n.checkedMonthlyGross",
        "$p.bbgMonthlyCents"
      ]
    },
    {
      "id": "dailyBemessungsentgeltCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cappedMonthlyGrossCents",
        {
          "int": "12"
        },
        {
          "int": "365"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "svPauschaleDailyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyBemessungsentgeltCents",
        {
          "int": "20"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "bemMinusSvDailyCents",
      "op": "math.sub",
      "args": [
        "$n.dailyBemessungsentgeltCents",
        "$n.svPauschaleDailyCents"
      ]
    },
    {
      "id": "hasPositiveDaily",
      "op": "logic.gt",
      "args": [
        "$n.dailyBemessungsentgeltCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bracketIdx",
      "op": "math.divRound",
      "args": [
        "$n.dailyBemessungsentgeltCents",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zre4BrBaseCents",
      "op": "math.mul",
      "args": [
        "$n.bracketIdx",
        {
          "int": "3600"
        }
      ]
    },
    {
      "id": "zre4BrAddCents",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveDaily",
        {
          "int": "3599"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "zre4BracketCents",
      "op": "math.add",
      "args": [
        "$n.zre4BrBaseCents",
        "$n.zre4BrAddCents"
      ]
    },
    {
      "id": "zre4BrBaseEuros",
      "op": "math.mul",
      "args": [
        "$n.bracketIdx",
        {
          "int": "36"
        }
      ]
    },
    {
      "id": "zre4BrAddEuros",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveDaily",
        {
          "int": "35"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "zre4Euros",
      "op": "math.add",
      "args": [
        "$n.zre4BrBaseEuros",
        "$n.zre4BrAddEuros"
      ]
    },
    {
      "id": "stklCode",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "code"
    },
    {
      "id": "anpCapEuros",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "anpCap"
    },
    {
      "id": "sapPlusEfaEuros",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "sapPlusEfa"
    },
    {
      "id": "alvRatePermille",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "alvRatePermille"
    },
    {
      "id": "capAlvCents",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "capAlvCents"
    },
    {
      "id": "solzFreiEuros",
      "op": "lookup.exact",
      "args": [
        "$p.taxClassConfig",
        "$in.taxClass"
      ],
      "field": "solzFreiEuros"
    },
    {
      "id": "isStkl3",
      "op": "logic.eq",
      "args": [
        "$n.stklCode",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "isStkl5or6",
      "op": "logic.gte",
      "args": [
        "$n.stklCode",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "anpEuros",
      "op": "math.min",
      "args": [
        "$n.zre4Euros",
        "$n.anpCapEuros"
      ]
    },
    {
      "id": "ztabfbEuros",
      "op": "math.add",
      "args": [
        "$n.anpEuros",
        "$n.sapPlusEfaEuros"
      ]
    },
    {
      "id": "zre4MinusZtabfb",
      "op": "math.sub",
      "args": [
        "$n.zre4Euros",
        "$n.ztabfbEuros"
      ]
    },
    {
      "id": "vspRvRawCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.zre4BracketCents",
        {
          "int": "93"
        },
        {
          "int": "1000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vspRvCents",
      "op": "math.min",
      "args": [
        "$n.vspRvRawCents",
        "$p.maxVspRvCents"
      ]
    },
    {
      "id": "vspAlvCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.zre4BracketCents",
        "$n.alvRatePermille",
        {
          "int": "1000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vspKvPvRawCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.zre4BracketCents",
        {
          "int": "1025"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vspKvPvCents",
      "op": "math.min",
      "args": [
        "$n.vspKvPvRawCents",
        "$p.maxVspKvPvCents"
      ]
    },
    {
      "id": "vspKvPvPlusAlv",
      "op": "math.add",
      "args": [
        "$n.vspKvPvRawCents",
        "$n.vspAlvCents"
      ]
    },
    {
      "id": "vspRestCapped",
      "op": "math.min",
      "args": [
        "$n.vspKvPvPlusAlv",
        "$n.capAlvCents"
      ]
    },
    {
      "id": "vspRestMax",
      "op": "math.max",
      "args": [
        "$n.vspKvPvCents",
        "$n.vspRestCapped"
      ]
    },
    {
      "id": "vspTotalCents",
      "op": "math.add",
      "args": [
        "$n.vspRvCents",
        "$n.vspRestMax"
      ]
    },
    {
      "id": "vspEuros",
      "op": "math.divRound",
      "args": [
        "$n.vspTotalCents",
        {
          "int": "100"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "zveSub",
      "op": "math.sub",
      "args": [
        "$n.zre4MinusZtabfb",
        "$n.vspEuros"
      ]
    },
    {
      "id": "zveEuros",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.zveSub"
      ]
    },
    {
      "id": "stkl3Factor",
      "op": "logic.if",
      "args": [
        "$n.isStkl3",
        {
          "int": "2"
        },
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "stdTariffInput",
      "op": "math.divRound",
      "args": [
        "$n.zveEuros",
        "$n.stkl3Factor"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "std_isZ1",
      "op": "logic.lte",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "std_isZ2",
      "op": "logic.lte",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "17799"
        }
      ]
    },
    {
      "id": "std_d2",
      "op": "math.sub",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "std_z2A",
      "op": "math.mul",
      "args": [
        "$n.std_d2",
        {
          "int": "91451"
        }
      ]
    },
    {
      "id": "std_z2B",
      "op": "math.add",
      "args": [
        "$n.std_z2A",
        {
          "int": "1400000000"
        }
      ]
    },
    {
      "id": "std_z2Val",
      "op": "math.mulDivRound",
      "args": [
        "$n.std_z2B",
        "$n.std_d2",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "std_z3A",
      "op": "math.mul",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "17310"
        }
      ]
    },
    {
      "id": "std_z3B",
      "op": "math.add",
      "args": [
        "$n.std_z3A",
        {
          "int": "1780798620"
        }
      ]
    },
    {
      "id": "std_z3C",
      "op": "math.mul",
      "args": [
        "$n.std_z3B",
        "$n.stdTariffInput"
      ]
    },
    {
      "id": "std_z3D",
      "op": "math.add",
      "args": [
        "$n.std_z3C",
        {
          "int": "-26831618818690"
        }
      ]
    },
    {
      "id": "std_z3Val",
      "op": "math.divRound",
      "args": [
        "$n.std_z3D",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "std_z12",
      "op": "logic.if",
      "args": [
        "$n.std_isZ1",
        {
          "int": "0"
        },
        "$n.std_z2Val"
      ]
    },
    {
      "id": "std_isZ3",
      "op": "logic.lte",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "69878"
        }
      ]
    },
    {
      "id": "std_z4A",
      "op": "math.mul",
      "args": [
        "$n.stdTariffInput",
        {
          "int": "42"
        }
      ]
    },
    {
      "id": "std_z4B",
      "op": "math.sub",
      "args": [
        "$n.std_z4A",
        {
          "int": "1113563"
        }
      ]
    },
    {
      "id": "std_z4Val",
      "op": "math.divRound",
      "args": [
        "$n.std_z4B",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "std_z34",
      "op": "logic.if",
      "args": [
        "$n.std_isZ3",
        "$n.std_z3Val",
        "$n.std_z4Val"
      ]
    },
    {
      "id": "std_res",
      "op": "logic.if",
      "args": [
        "$n.std_isZ2",
        "$n.std_z12",
        "$n.std_z34"
      ]
    },
    {
      "id": "stStandardOrSplit",
      "op": "math.mul",
      "args": [
        "$n.std_res",
        "$n.stkl3Factor"
      ]
    },
    {
      "id": "zx125",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveEuros",
        {
          "int": "125"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zx075",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveEuros",
        {
          "int": "75"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5a_isZ1",
      "op": "logic.lte",
      "args": [
        "$n.zx125",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "m5a_isZ2",
      "op": "logic.lte",
      "args": [
        "$n.zx125",
        {
          "int": "17799"
        }
      ]
    },
    {
      "id": "m5a_d2",
      "op": "math.sub",
      "args": [
        "$n.zx125",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "m5a_z2A",
      "op": "math.mul",
      "args": [
        "$n.m5a_d2",
        {
          "int": "91451"
        }
      ]
    },
    {
      "id": "m5a_z2B",
      "op": "math.add",
      "args": [
        "$n.m5a_z2A",
        {
          "int": "1400000000"
        }
      ]
    },
    {
      "id": "m5a_z2Val",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5a_z2B",
        "$n.m5a_d2",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5a_z3A",
      "op": "math.mul",
      "args": [
        "$n.zx125",
        {
          "int": "17310"
        }
      ]
    },
    {
      "id": "m5a_z3B",
      "op": "math.add",
      "args": [
        "$n.m5a_z3A",
        {
          "int": "1780798620"
        }
      ]
    },
    {
      "id": "m5a_z3C",
      "op": "math.mul",
      "args": [
        "$n.m5a_z3B",
        "$n.zx125"
      ]
    },
    {
      "id": "m5a_z3D",
      "op": "math.add",
      "args": [
        "$n.m5a_z3C",
        {
          "int": "-26831618818690"
        }
      ]
    },
    {
      "id": "m5a_z3Val",
      "op": "math.divRound",
      "args": [
        "$n.m5a_z3D",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5a_z12",
      "op": "logic.if",
      "args": [
        "$n.m5a_isZ1",
        {
          "int": "0"
        },
        "$n.m5a_z2Val"
      ]
    },
    {
      "id": "m5a_res",
      "op": "logic.if",
      "args": [
        "$n.m5a_isZ2",
        "$n.m5a_z12",
        "$n.m5a_z3Val"
      ]
    },
    {
      "id": "m5b_isZ1",
      "op": "logic.lte",
      "args": [
        "$n.zx075",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "m5b_isZ2",
      "op": "logic.lte",
      "args": [
        "$n.zx075",
        {
          "int": "17799"
        }
      ]
    },
    {
      "id": "m5b_d2",
      "op": "math.sub",
      "args": [
        "$n.zx075",
        {
          "int": "12348"
        }
      ]
    },
    {
      "id": "m5b_z2A",
      "op": "math.mul",
      "args": [
        "$n.m5b_d2",
        {
          "int": "91451"
        }
      ]
    },
    {
      "id": "m5b_z2B",
      "op": "math.add",
      "args": [
        "$n.m5b_z2A",
        {
          "int": "1400000000"
        }
      ]
    },
    {
      "id": "m5b_z2Val",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5b_z2B",
        "$n.m5b_d2",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5b_z3A",
      "op": "math.mul",
      "args": [
        "$n.zx075",
        {
          "int": "17310"
        }
      ]
    },
    {
      "id": "m5b_z3B",
      "op": "math.add",
      "args": [
        "$n.m5b_z3A",
        {
          "int": "1780798620"
        }
      ]
    },
    {
      "id": "m5b_z3C",
      "op": "math.mul",
      "args": [
        "$n.m5b_z3B",
        "$n.zx075"
      ]
    },
    {
      "id": "m5b_z3D",
      "op": "math.add",
      "args": [
        "$n.m5b_z3C",
        {
          "int": "-26831618818690"
        }
      ]
    },
    {
      "id": "m5b_z3Val",
      "op": "math.divRound",
      "args": [
        "$n.m5b_z3D",
        {
          "int": "10000000000"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5b_z12",
      "op": "logic.if",
      "args": [
        "$n.m5b_isZ1",
        {
          "int": "0"
        },
        "$n.m5b_z2Val"
      ]
    },
    {
      "id": "m5b_res",
      "op": "logic.if",
      "args": [
        "$n.m5b_isZ2",
        "$n.m5b_z12",
        "$n.m5b_z3Val"
      ]
    },
    {
      "id": "m5DiffRaw",
      "op": "math.sub",
      "args": [
        "$n.m5a_res",
        "$n.m5b_res"
      ]
    },
    {
      "id": "m5Diff2",
      "op": "math.mul",
      "args": [
        "$n.m5DiffRaw",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "m5Mist",
      "op": "math.mulDivRound",
      "args": [
        "$n.zveEuros",
        {
          "int": "14"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5Up56Zx",
      "op": "math.max",
      "args": [
        "$n.m5Diff2",
        "$n.m5Mist"
      ]
    },
    {
      "id": "zxGtW1",
      "op": "logic.gt",
      "args": [
        "$n.zveEuros",
        "$p.w1Stkl5"
      ]
    },
    {
      "id": "zxMinusW1",
      "op": "math.sub",
      "args": [
        "$n.zveEuros",
        "$p.w1Stkl5"
      ]
    },
    {
      "id": "m5HochAdd",
      "op": "math.mulDivRound",
      "args": [
        "$n.zxMinusW1",
        {
          "int": "42"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5HochRaw",
      "op": "math.add",
      "args": [
        "$p.up56W1",
        "$n.m5HochAdd"
      ]
    },
    {
      "id": "m5HochCap",
      "op": "logic.if",
      "args": [
        "$n.zxGtW1",
        "$n.m5HochRaw",
        {
          "int": "999999999"
        }
      ]
    },
    {
      "id": "m5LeW2",
      "op": "math.min",
      "args": [
        "$n.m5Up56Zx",
        "$n.m5HochCap"
      ]
    },
    {
      "id": "zxLeW2",
      "op": "logic.lte",
      "args": [
        "$n.zveEuros",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "useM5LeW2",
      "op": "logic.and",
      "args": [
        "$n.isStkl5or6",
        "$n.zxLeW2"
      ]
    },
    {
      "id": "zxMinusW2",
      "op": "math.sub",
      "args": [
        "$n.zveEuros",
        "$p.w2Stkl5"
      ]
    },
    {
      "id": "m5GtW2Add",
      "op": "math.mulDivRound",
      "args": [
        "$n.zxMinusW2",
        {
          "int": "42"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "m5GtW2Val",
      "op": "math.add",
      "args": [
        "$p.up56W2",
        "$n.m5GtW2Add"
      ]
    },
    {
      "id": "otherTaxBranch",
      "op": "logic.if",
      "args": [
        "$n.isStkl5or6",
        "$n.m5GtW2Val",
        "$n.stStandardOrSplit"
      ]
    },
    {
      "id": "annualLohnsteuerEuros",
      "op": "logic.if",
      "args": [
        "$n.useM5LeW2",
        "$n.m5LeW2",
        "$n.otherTaxBranch"
      ]
    },
    {
      "id": "solzFullCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.otherTaxBranch",
        {
          "int": "55"
        },
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "solzExcessRaw",
      "op": "math.sub",
      "args": [
        "$n.otherTaxBranch",
        "$n.solzFreiEuros"
      ]
    },
    {
      "id": "solzMildRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.solzExcessRaw",
        {
          "int": "119"
        },
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "solzMinRaw",
      "op": "math.min",
      "args": [
        "$n.solzFullCents",
        "$n.solzMildRaw"
      ]
    },
    {
      "id": "annualSolzCents",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.solzMinRaw"
      ]
    },
    {
      "id": "lstDailyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualLohnsteuerEuros",
        {
          "int": "100"
        },
        {
          "int": "360"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "solzDailyCents",
      "op": "math.divRound",
      "args": [
        "$n.annualSolzCents",
        {
          "int": "360"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bemMinusSvLstDaily",
      "op": "math.sub",
      "args": [
        "$n.bemMinusSvDailyCents",
        "$n.lstDailyCents"
      ]
    },
    {
      "id": "dailyLeistungsentgeltCents",
      "op": "math.sub",
      "args": [
        "$n.bemMinusSvLstDaily",
        "$n.solzDailyCents"
      ]
    },
    {
      "id": "hasPositiveWage",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonthlyGross",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hasMinInsuredMonths30m",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths30m",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "belowRetirementAge",
      "op": "logic.lt",
      "args": [
        "$n.checkedAge",
        {
          "int": "67"
        }
      ]
    },
    {
      "id": "isAtOrPastRetirementAge",
      "op": "logic.gte",
      "args": [
        "$n.checkedAge",
        {
          "int": "67"
        }
      ]
    },
    {
      "id": "eligibleWageAndMonths",
      "op": "logic.and",
      "args": [
        "$n.hasMinInsuredMonths30m",
        "$n.hasPositiveWage"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.and",
      "args": [
        "$n.eligibleWageAndMonths",
        "$n.belowRetirementAge"
      ]
    },
    {
      "id": "rawMissingMonths",
      "op": "math.sub",
      "args": [
        {
          "int": "12"
        },
        "$n.checkedInsuredMonths30m"
      ]
    },
    {
      "id": "missingInsuredMonths",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.rawMissingMonths"
      ]
    },
    {
      "id": "m12",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "m16",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "16"
        }
      ]
    },
    {
      "id": "m20",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "20"
        }
      ]
    },
    {
      "id": "m24",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "m30",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "m36",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "36"
        }
      ]
    },
    {
      "id": "m48",
      "op": "logic.gte",
      "args": [
        "$n.checkedInsuredMonths5y",
        {
          "int": "48"
        }
      ]
    },
    {
      "id": "age50",
      "op": "logic.gte",
      "args": [
        "$n.checkedAge",
        {
          "int": "50"
        }
      ]
    },
    {
      "id": "age55",
      "op": "logic.gte",
      "args": [
        "$n.checkedAge",
        {
          "int": "55"
        }
      ]
    },
    {
      "id": "age58",
      "op": "logic.gte",
      "args": [
        "$n.checkedAge",
        {
          "int": "58"
        }
      ]
    },
    {
      "id": "qual15m",
      "op": "logic.and",
      "args": [
        "$n.m30",
        "$n.age50"
      ]
    },
    {
      "id": "qual18m",
      "op": "logic.and",
      "args": [
        "$n.m36",
        "$n.age55"
      ]
    },
    {
      "id": "qual24m",
      "op": "logic.and",
      "args": [
        "$n.m48",
        "$n.age58"
      ]
    },
    {
      "id": "dur0_6",
      "op": "logic.if",
      "args": [
        "$n.m12",
        {
          "int": "6"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "dur_8",
      "op": "logic.if",
      "args": [
        "$n.m16",
        {
          "int": "8"
        },
        "$n.dur0_6"
      ]
    },
    {
      "id": "dur_10",
      "op": "logic.if",
      "args": [
        "$n.m20",
        {
          "int": "10"
        },
        "$n.dur_8"
      ]
    },
    {
      "id": "dur_12",
      "op": "logic.if",
      "args": [
        "$n.m24",
        {
          "int": "12"
        },
        "$n.dur_10"
      ]
    },
    {
      "id": "dur_15",
      "op": "logic.if",
      "args": [
        "$n.qual15m",
        {
          "int": "15"
        },
        "$n.dur_12"
      ]
    },
    {
      "id": "dur_18",
      "op": "logic.if",
      "args": [
        "$n.qual18m",
        {
          "int": "18"
        },
        "$n.dur_15"
      ]
    },
    {
      "id": "baseDurationMonthsRaw",
      "op": "logic.if",
      "args": [
        "$n.qual24m",
        {
          "int": "24"
        },
        "$n.dur_18"
      ]
    },
    {
      "id": "baseDurationMonths",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.baseDurationMonthsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "baseDurationDays",
      "op": "math.mul",
      "args": [
        "$n.baseDurationMonths",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "sepCode",
      "op": "lookup.exact",
      "args": [
        "$p.separationConfig",
        "$in.separationType"
      ],
      "field": "isQuit"
    },
    {
      "id": "isVoluntaryQuit",
      "op": "logic.eq",
      "args": [
        "$n.sepCode",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "isActiveSperrzeit",
      "op": "logic.and",
      "args": [
        "$n.isVoluntaryQuit",
        "$n.eligible"
      ]
    },
    {
      "id": "sperrzeitWeeks",
      "op": "logic.if",
      "args": [
        "$n.isActiveSperrzeit",
        {
          "int": "12"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "sperrzeitSuspensionDays",
      "op": "logic.if",
      "args": [
        "$n.isActiveSperrzeit",
        {
          "int": "84"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "quarterDurationDays",
      "op": "math.divRound",
      "args": [
        "$n.baseDurationDays",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "max84OrQuarter",
      "op": "math.max",
      "args": [
        {
          "int": "84"
        },
        "$n.quarterDurationDays"
      ]
    },
    {
      "id": "sperrzeitReductionDaysCounterfactual",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.max84OrQuarter",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "sperrzeitReductionDays",
      "op": "logic.if",
      "args": [
        "$n.isActiveSperrzeit",
        "$n.sperrzeitReductionDaysCounterfactual",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "payableDaysNoSperrzeit",
      "op": "math.add",
      "args": [
        "$n.baseDurationDays",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawPayableWithSperrzeit",
      "op": "math.sub",
      "args": [
        "$n.baseDurationDays",
        "$n.sperrzeitReductionDaysCounterfactual"
      ]
    },
    {
      "id": "payableDaysWithSperrzeit",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.rawPayableWithSperrzeit"
      ]
    },
    {
      "id": "effectivePayableDays",
      "op": "logic.if",
      "args": [
        "$n.isActiveSperrzeit",
        "$n.payableDaysWithSperrzeit",
        "$n.payableDaysNoSperrzeit"
      ]
    },
    {
      "id": "leistungssatzPct",
      "op": "logic.if",
      "args": [
        "$in.hasChild",
        {
          "int": "67"
        },
        {
          "int": "60"
        }
      ]
    },
    {
      "id": "effectiveRatePct",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.leistungssatzPct",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "dailyAlg1Rate60Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyLeistungsentgeltCents",
        {
          "int": "60"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "dailyAlg1Rate67Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyLeistungsentgeltCents",
        {
          "int": "67"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "dailyAlg1BaseCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyLeistungsentgeltCents",
        "$n.leistungssatzPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveDailyAlg1Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyLeistungsentgeltCents",
        "$n.effectiveRatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyAlg1Rate60Cents",
      "op": "math.mul",
      "args": [
        "$n.dailyAlg1Rate60Cents",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "monthlyAlg1Rate67Cents",
      "op": "math.mul",
      "args": [
        "$n.dailyAlg1Rate67Cents",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "monthlyAlg1BaseCents",
      "op": "math.mul",
      "args": [
        "$n.dailyAlg1BaseCents",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "effectiveMonthlyAlg1Cents",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "totalNoSperrzeitCents",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        "$n.payableDaysNoSperrzeit"
      ]
    },
    {
      "id": "totalWithSperrzeitCents",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        "$n.payableDaysWithSperrzeit"
      ]
    },
    {
      "id": "effectiveTotalAlg1Cents",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        "$n.effectivePayableDays"
      ]
    },
    {
      "id": "sperrzeitLossCentsCounterfactual",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        "$n.sperrzeitReductionDaysCounterfactual"
      ]
    },
    {
      "id": "sperrzeitLossCents",
      "op": "math.mul",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        "$n.sperrzeitReductionDays"
      ]
    },
    {
      "id": "safeGrossDenom",
      "op": "math.max",
      "args": [
        {
          "int": "1"
        },
        "$n.checkedMonthlyGross"
      ]
    },
    {
      "id": "grossReplacementBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.effectiveDailyAlg1Cents",
        {
          "int": "300000"
        },
        "$n.safeGrossDenom"
      ],
      "rounding": "HALF_UP"
    }
  ],
  "outputs": [
    {
      "id": "monthsOrderDelta",
      "ref": "$n.checkedMonthsOrder",
      "type": "integer"
    },
    {
      "id": "monthsGapDelta",
      "ref": "$n.checkedMonthsGap",
      "type": "integer"
    },
    {
      "id": "bbgMonthlyCents",
      "ref": "$n.bbgMonthlyCents",
      "type": "money"
    },
    {
      "id": "priorYearBbgMonthlyCents",
      "ref": "$n.priorYearBbgMonthlyCents",
      "type": "money"
    },
    {
      "id": "crossYearBbgNotice",
      "ref": "$n.crossYearBbgNotice",
      "type": "boolean"
    },
    {
      "id": "isAtOrPastRetirementAge",
      "ref": "$n.isAtOrPastRetirementAge",
      "type": "boolean"
    },
    {
      "id": "bbgCapped",
      "ref": "$n.bbgCapped",
      "type": "boolean"
    },
    {
      "id": "cappedMonthlyGrossCents",
      "ref": "$n.cappedMonthlyGrossCents",
      "type": "money"
    },
    {
      "id": "dailyBemessungsentgeltCents",
      "ref": "$n.dailyBemessungsentgeltCents",
      "type": "money"
    },
    {
      "id": "svPauschaleDailyCents",
      "ref": "$n.svPauschaleDailyCents",
      "type": "money"
    },
    {
      "id": "annualLohnsteuerEuros",
      "ref": "$n.annualLohnsteuerEuros",
      "type": "integer"
    },
    {
      "id": "annualSolzCents",
      "ref": "$n.annualSolzCents",
      "type": "money"
    },
    {
      "id": "lstDailyCents",
      "ref": "$n.lstDailyCents",
      "type": "money"
    },
    {
      "id": "solzDailyCents",
      "ref": "$n.solzDailyCents",
      "type": "money"
    },
    {
      "id": "dailyLeistungsentgeltCents",
      "ref": "$n.dailyLeistungsentgeltCents",
      "type": "money"
    },
    {
      "id": "leistungssatzPct",
      "ref": "$n.leistungssatzPct",
      "type": "integer"
    },
    {
      "id": "dailyAlg1Rate60Cents",
      "ref": "$n.dailyAlg1Rate60Cents",
      "type": "money"
    },
    {
      "id": "dailyAlg1Rate67Cents",
      "ref": "$n.dailyAlg1Rate67Cents",
      "type": "money"
    },
    {
      "id": "monthlyAlg1Rate60Cents",
      "ref": "$n.monthlyAlg1Rate60Cents",
      "type": "money"
    },
    {
      "id": "monthlyAlg1Rate67Cents",
      "ref": "$n.monthlyAlg1Rate67Cents",
      "type": "money"
    },
    {
      "id": "dailyAlg1BaseCents",
      "ref": "$n.dailyAlg1BaseCents",
      "type": "money"
    },
    {
      "id": "monthlyAlg1BaseCents",
      "ref": "$n.monthlyAlg1BaseCents",
      "type": "money"
    },
    {
      "id": "hasMinInsuredMonths30m",
      "ref": "$n.hasMinInsuredMonths30m",
      "type": "boolean"
    },
    {
      "id": "missingInsuredMonths",
      "ref": "$n.missingInsuredMonths",
      "type": "integer"
    },
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean"
    },
    {
      "id": "baseDurationMonths",
      "ref": "$n.baseDurationMonths",
      "type": "integer"
    },
    {
      "id": "baseDurationDays",
      "ref": "$n.baseDurationDays",
      "type": "integer"
    },
    {
      "id": "isVoluntaryQuit",
      "ref": "$n.isVoluntaryQuit",
      "type": "boolean"
    },
    {
      "id": "sperrzeitWeeks",
      "ref": "$n.sperrzeitWeeks",
      "type": "integer"
    },
    {
      "id": "sperrzeitSuspensionDays",
      "ref": "$n.sperrzeitSuspensionDays",
      "type": "integer"
    },
    {
      "id": "sperrzeitReductionDaysCounterfactual",
      "ref": "$n.sperrzeitReductionDaysCounterfactual",
      "type": "integer"
    },
    {
      "id": "sperrzeitReductionDays",
      "ref": "$n.sperrzeitReductionDays",
      "type": "integer"
    },
    {
      "id": "payableDaysNoSperrzeit",
      "ref": "$n.payableDaysNoSperrzeit",
      "type": "integer"
    },
    {
      "id": "payableDaysWithSperrzeit",
      "ref": "$n.payableDaysWithSperrzeit",
      "type": "integer"
    },
    {
      "id": "effectivePayableDays",
      "ref": "$n.effectivePayableDays",
      "type": "integer"
    },
    {
      "id": "effectiveDailyAlg1Cents",
      "ref": "$n.effectiveDailyAlg1Cents",
      "type": "money"
    },
    {
      "id": "effectiveMonthlyAlg1Cents",
      "ref": "$n.effectiveMonthlyAlg1Cents",
      "type": "money"
    },
    {
      "id": "totalNoSperrzeitCents",
      "ref": "$n.totalNoSperrzeitCents",
      "type": "money"
    },
    {
      "id": "totalWithSperrzeitCents",
      "ref": "$n.totalWithSperrzeitCents",
      "type": "money"
    },
    {
      "id": "effectiveTotalAlg1Cents",
      "ref": "$n.effectiveTotalAlg1Cents",
      "type": "money"
    },
    {
      "id": "sperrzeitLossCentsCounterfactual",
      "ref": "$n.sperrzeitLossCentsCounterfactual",
      "type": "money"
    },
    {
      "id": "sperrzeitLossCents",
      "ref": "$n.sperrzeitLossCents",
      "type": "money"
    },
    {
      "id": "grossReplacementBps",
      "ref": "$n.grossReplacementBps",
      "type": "integer"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "effectiveMonthlyAlg1Cents",
          "effectiveDailyAlg1Cents",
          "effectivePayableDays",
          "effectiveTotalAlg1Cents"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "DE-ALG1-01-STD-4000-SK1-60PCT-12M",
      "DE-ALG1-02-STD-4000-SK1-67PCT-CHILD",
      "DE-ALG1-03-SK2-SINGLE-PARENT-EFA",
      "DE-ALG1-04-SK3-SPLITTING-67PCT",
      "DE-ALG1-05-SK4-MATCHES-SK1",
      "DE-ALG1-06-SK5-MST56-LOW-WAGE",
      "DE-ALG1-07-SK6-NO-ALLOWANCES",
      "DE-ALG1-08-BBG-CAP-EXACT-8450",
      "DE-ALG1-09-BBG-ABOVE-CAP-12000-SOLZ",
      "DE-ALG1-10-INELIGIBLE-11M",
      "DE-ALG1-11-ZERO-WAGE-INELIGIBLE",
      "DE-ALG1-12-DUR-12M-6M-AND-SPERRZEIT-84D",
      "DE-ALG1-13-DUR-16M-8M-BOUNDARY",
      "DE-ALG1-14-DUR-20M-10M-BOUNDARY",
      "DE-ALG1-15-DUR-30M-AGE50-15M-SPERRZEIT-112D",
      "DE-ALG1-16-DUR-36M-AGE55-18M",
      "DE-ALG1-17-DUR-48M-AGE58-24M-SPERRZEIT-180D",
      "DE-ALG1-18-SPERRZEIT-12M-90D-QUARTER-RULE",
      "DE-ALG1-19-INELIGIBLE-5Y-24M-BUT-30M-8M",
      "DE-ALG1-20-2027-BBG-CAP-EXACT-8850",
      "DE-ALG1-21-2027-OVER-BBG-12000-SOLZ",
      "DE-ALG1-22-AGE67-RETIREMENT-CUTOFF",
      "DE-ALG1-23-CASE4-UPANTEIL-FLOOR-1825"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
