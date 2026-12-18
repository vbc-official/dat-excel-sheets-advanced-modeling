import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
