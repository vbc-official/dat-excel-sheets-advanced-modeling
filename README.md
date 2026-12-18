# Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas (Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng)

> **Category / Danh mục:** Data Analytics & Spreadsheets | **Repository:** `vbc-official/dat-excel-sheets-advanced-modeling` | **License:** MIT

- **EN:** Builds auditable, dynamic spreadsheet models in Excel and Google Sheets using XLOOKUP, INDEX/MATCH, SUMIFS, and spilling array formulas while eliminating fragile hardcoded cell references.
- **VI:** **Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng** - Xây dựng mô hình bảng tính động, dễ kiểm toán trên Excel và Google Sheets bằng XLOOKUP, INDEX/MATCH, SUMIFS và công thức mảng tràn, loại bỏ tham chiếu ô cố định dễ lỗi.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas** (**Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Constructing financial, operational, or KPI models in Excel or Google Sheets that must scale as rows are added.
- Replacing brittle nested VLOOKUP or manual copy-paste workflows with dynamic lookup and aggregation formulas.
- Auditing and refactoring legacy workbooks containing #REF!, #N/A, or inconsistent formula drag-downs.

**Sample Prompts (EN / VI):**
- *"Use `dat-excel-sheets-advanced-modeling` to execute Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas for my current project."*
- *"Áp dụng skill `dat-excel-sheets-advanced-modeling` (Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Separate inputs (assumptions), calculations, and presentation outputs onto distinct, clearly labeled tabs or blocks.
- Use structured table references or named ranges instead of arbitrary range coordinates.
- Prefer dynamic array formulas (FILTER, UNIQUE, SORT, XLOOKUP) and SUMIFS over volatile functions like INDIRECT or OFFSET.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Workbook Structure** | Existing spreadsheet tabs or target model layout and destination platform (Excel 365 vs Google Sheets). |
| **Source Data Tables** | Raw transaction, budget, or lookup tables with column headers. |
| **Business Logic Rules** | Calculation formulas, tier thresholds, date rollups, and currency/unit rules. |
| **Output Views** | Required summary tables, sensitivity grids, or executive KPI blocks. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Workbook Structure": "<Existing spreadsheet tabs or target model layout>",
  "Source Data Tables": "<Raw transaction, budget, or lookup tables with c>",
  "Business Logic Rules": "<Calculation formulas, tier thresholds, date roll>",
  "Output Views": "<Required summary tables, sensitivity grids, or e>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Normalize Source Tables and Headers
  - Convert raw data ranges into structured Excel Tables (or clean header-locked ranges in Sheets) with unique column names.
  - Standardize key columns (trim whitespace, consistent text/number types) so lookups never fail silently.

### Step 2: Design Assumptions and Mapping Layer
  - Centralize all editable parameters (tax rates, FX rates, growth assumptions) in a dedicated Inputs block with visual styling.
  - Define named ranges for scalar assumptions so formulas read like plain English.

### Step 3: Implement Dynamic Lookups and Aggregations
  - Replace VLOOKUP with XLOOKUP (explicit match_mode and if_not_found handling) or INDEX/MATCH for backward compatibility.
  - Use SUMIFS, COUNTIFS, and AVERAGEIFS with full-column or table-column references for multi-criteria rollups.

### Step 4: Apply Spilling Array Formulas
  - Use UNIQUE, SORT, and FILTER to generate dynamic summary lists that auto-expand when new categories appear.
  - In Google Sheets, wrap array outputs in ARRAYFORMULA or MAP/LAMBDA cleanly without overlapping occupied cells.

### Step 5: Add Error Guards and Reconciliation Checks
  - Wrap expected missing-lookup cases with explicit fallback labels via XLOOKUP's 4th argument rather than masking bugs with blanket IFERROR(..., 0).
  - Add a top-of-sheet Check Row verifying that subtotal sums equal raw data totals within rounding tolerance.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- XLOOKUP(lookup_val, lookup_arr, return_arr, "MISSING", 0) ensures exact match and surfaces unmapped keys explicitly.
- Avoid volatile functions (OFFSET, INDIRECT, NOW, RAND) in large workbooks to prevent sluggish recalculation.
- Reconciliation Check: ABS(SUM(summary_range) - SUM(raw_table_amount)) < 0.01.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Wrapping entire formulas in IFERROR(..., 0), which hides broken column references and unmapped lookup keys.
- [!] Mixing text-formatted numbers ('1001') with numeric IDs (1001), causing XLOOKUP/SUMIFS mismatches.
- [!] Hardcoding magic constants inside formulas instead of referencing the Assumptions block.

### Verification Checklist
- [ ] Cleanly separated Inputs, Calculations, and Summary tabs or sections.
- [ ] Formula-driven lookups and aggregations with zero hardcoded constants in calculation rows.
- [ ] Explicit reconciliation check row confirming zero variance against raw source totals.
- [ ] Documentation note listing any platform-specific syntax (Excel 365 vs Google Sheets).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/dat-excel-sheets-advanced-modeling.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\dat-excel-sheets-advanced-modeling` (Windows) or `~/.gemini/config/plugins/dat-excel-sheets-advanced-modeling` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/dat-excel-sheets-advanced-modeling/` into `.agents/skills/dat-excel-sheets-advanced-modeling` or `.claude/skills/dat-excel-sheets-advanced-modeling`.

### Repository Layout / Cấu trúc tệp
```text
dat-excel-sheets-advanced-modeling/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/dat-excel-sheets-advanced-modeling/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
