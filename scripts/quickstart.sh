#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="202"
SKILL_SLUG="dat-excel-sheets-advanced-modeling"
REPO_URL="https://github.com/vbc-official/dat-excel-sheets-advanced-modeling.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Workbook Structure" "Existing spreadsheet tabs or target model layout and destination platform (Excel 365 vs Google Sheets)."
  printf '  - %s: %s\n' "Source Data Tables" "Raw transaction, budget, or lookup tables with column headers."
  printf '  - %s: %s\n' "Business Logic Rules" "Calculation formulas, tier thresholds, date rollups, and currency/unit rules."
  printf '  - %s: %s\n' "Output Views" "Required summary tables, sensitivity grids, or executive KPI blocks."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Cleanly separated Inputs, Calculations, and Summary tabs or sections."
  printf '%s\n' "2. [ ] Formula-driven lookups and aggregations with zero hardcoded constants in calculation rows."
  printf '%s\n' "3. [ ] Explicit reconciliation check row confirming zero variance against raw source totals."
  printf '%s\n' "4. [ ] Documentation note listing any platform-specific syntax (Excel 365 vs Google Sheets)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
