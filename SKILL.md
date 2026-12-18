---
name: dat-excel-sheets-advanced-modeling
description: >-
  Use when: Constructing financial, operational, or KPI models in Excel or Google Sheets that must scale as rows are added. Builds auditable, dynamic spreadsheet models in Excel and Google Sheets using XLOOKUP, INDEX/MATCH, SUMIFS, and spilling array formulas while eliminating fragile hardcoded cell references. Produces: Cleanly separated Inputs, Calculations, and Summary tabs or sections. | Kích hoạt khi cần: Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng - Xây dựng mô hình bảng tính động, dễ kiểm toán trên Excel và Google Sheets bằng XLOOKUP, INDEX/MATCH, SUMIFS và công thức mảng tràn, loại bỏ tham chiếu ô cố định dễ lỗi..
---

# Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas (Mô hình hóa Excel và Google Sheets động với XLOOKUP và hàm mảng)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Data Analytics & Spreadsheets | **Repository:** `vbc-official/dat-excel-sheets-advanced-modeling`
> **VI Summary:** Xây dựng mô hình bảng tính động, dễ kiểm toán trên Excel và Google Sheets bằng XLOOKUP, INDEX/MATCH, SUMIFS và công thức mảng tràn, loại bỏ tham chiếu ô cố định dễ lỗi.

## 1. When to Use / Khi nào kích hoạt
- Constructing financial, operational, or KPI models in Excel or Google Sheets that must scale as rows are added.
- Replacing brittle nested VLOOKUP or manual copy-paste workflows with dynamic lookup and aggregation formulas.
- Auditing and refactoring legacy workbooks containing #REF!, #N/A, or inconsistent formula drag-downs.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Separate inputs (assumptions), calculations, and presentation outputs onto distinct, clearly labeled tabs or blocks.
- Use structured table references or named ranges instead of arbitrary range coordinates.
- Prefer dynamic array formulas (FILTER, UNIQUE, SORT, XLOOKUP) and SUMIFS over volatile functions like INDIRECT or OFFSET.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Workbook Structure** | Existing spreadsheet tabs or target model layout and destination platform (Excel 365 vs Google Sheets). |
| **Source Data Tables** | Raw transaction, budget, or lookup tables with column headers. |
| **Business Logic Rules** | Calculation formulas, tier thresholds, date rollups, and currency/unit rules. |
| **Output Views** | Required summary tables, sensitivity grids, or executive KPI blocks. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- XLOOKUP(lookup_val, lookup_arr, return_arr, "MISSING", 0) ensures exact match and surfaces unmapped keys explicitly.
- Avoid volatile functions (OFFSET, INDIRECT, NOW, RAND) in large workbooks to prevent sluggish recalculation.
- Reconciliation Check: ABS(SUM(summary_range) - SUM(raw_table_amount)) < 0.01.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Wrapping entire formulas in IFERROR(..., 0), which hides broken column references and unmapped lookup keys.
- [!] Mixing text-formatted numbers ('1001') with numeric IDs (1001), causing XLOOKUP/SUMIFS mismatches.
- [!] Hardcoding magic constants inside formulas instead of referencing the Assumptions block.

### Verification Checklist
- [ ] Cleanly separated Inputs, Calculations, and Summary tabs or sections.
- [ ] Formula-driven lookups and aggregations with zero hardcoded constants in calculation rows.
- [ ] Explicit reconciliation check row confirming zero variance against raw source totals.
- [ ] Documentation note listing any platform-specific syntax (Excel 365 vs Google Sheets).
