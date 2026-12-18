#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "202",
  "slug": "dat-excel-sheets-advanced-modeling",
  "title": "Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas",
  "description": "Builds auditable, dynamic spreadsheet models in Excel and Google Sheets using XLOOKUP, INDEX/MATCH, SUMIFS, and spilling array formulas while eliminating fragile hardcoded cell references.",
  "category": "Data Analytics & Spreadsheets",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Workbook Structure",
      "detail": "Existing spreadsheet tabs or target model layout and destination platform (Excel 365 vs Google Sheets)."
    },
    {
      "field": "Source Data Tables",
      "detail": "Raw transaction, budget, or lookup tables with column headers."
    },
    {
      "field": "Business Logic Rules",
      "detail": "Calculation formulas, tier thresholds, date rollups, and currency/unit rules."
    },
    {
      "field": "Output Views",
      "detail": "Required summary tables, sensitivity grids, or executive KPI blocks."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Normalize Source Tables and Headers",
      "actions": [
        "Convert raw data ranges into structured Excel Tables (or clean header-locked ranges in Sheets) with unique column names.",
        "Standardize key columns (trim whitespace, consistent text/number types) so lookups never fail silently."
      ]
    },
    {
      "stepTitle": "Design Assumptions and Mapping Layer",
      "actions": [
        "Centralize all editable parameters (tax rates, FX rates, growth assumptions) in a dedicated Inputs block with visual styling.",
        "Define named ranges for scalar assumptions so formulas read like plain English."
      ]
    },
    {
      "stepTitle": "Implement Dynamic Lookups and Aggregations",
      "actions": [
        "Replace VLOOKUP with XLOOKUP (explicit match_mode and if_not_found handling) or INDEX/MATCH for backward compatibility.",
        "Use SUMIFS, COUNTIFS, and AVERAGEIFS with full-column or table-column references for multi-criteria rollups."
      ]
    },
    {
      "stepTitle": "Apply Spilling Array Formulas",
      "actions": [
        "Use UNIQUE, SORT, and FILTER to generate dynamic summary lists that auto-expand when new categories appear.",
        "In Google Sheets, wrap array outputs in ARRAYFORMULA or MAP/LAMBDA cleanly without overlapping occupied cells."
      ]
    },
    {
      "stepTitle": "Add Error Guards and Reconciliation Checks",
      "actions": [
        "Wrap expected missing-lookup cases with explicit fallback labels via XLOOKUP's 4th argument rather than masking bugs with blanket IFERROR(..., 0).",
        "Add a top-of-sheet Check Row verifying that subtotal sums equal raw data totals within rounding tolerance."
      ]
    }
  ],
  "rules": [
    "XLOOKUP(lookup_val, lookup_arr, return_arr, \"MISSING\", 0) ensures exact match and surfaces unmapped keys explicitly.",
    "Avoid volatile functions (OFFSET, INDIRECT, NOW, RAND) in large workbooks to prevent sluggish recalculation.",
    "Reconciliation Check: ABS(SUM(summary_range) - SUM(raw_table_amount)) < 0.01."
  ],
  "pitfalls": [
    "Wrapping entire formulas in IFERROR(..., 0), which hides broken column references and unmapped lookup keys.",
    "Mixing text-formatted numbers ('1001') with numeric IDs (1001), causing XLOOKUP/SUMIFS mismatches.",
    "Hardcoding magic constants inside formulas instead of referencing the Assumptions block."
  ],
  "checklist": [
    "Cleanly separated Inputs, Calculations, and Summary tabs or sections.",
    "Formula-driven lookups and aggregations with zero hardcoded constants in calculation rows.",
    "Explicit reconciliation check row confirming zero variance against raw source totals.",
    "Documentation note listing any platform-specific syntax (Excel 365 vs Google Sheets)."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
