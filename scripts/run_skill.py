#!/usr/bin/env python3
"""Python runner and input validator for dat-excel-sheets-advanced-modeling."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
