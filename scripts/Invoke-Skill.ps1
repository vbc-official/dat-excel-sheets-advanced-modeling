<#
.SYNOPSIS
PowerShell runner for standalone skill repository dat-excel-sheets-advanced-modeling.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/dat-excel-sheets-advanced-modeling'
)

$ErrorActionPreference = 'Stop'
$SkillId = '202'
$SkillSlug = 'dat-excel-sheets-advanced-modeling'
$RepoUrl = 'https://github.com/vbc-official/dat-excel-sheets-advanced-modeling.git'

$RequiredInputs = @(
    @{ Field = 'Workbook Structure'; Detail = 'Existing spreadsheet tabs or target model layout and destination platform (Excel 365 vs Google Sheets).' },
    @{ Field = 'Source Data Tables'; Detail = 'Raw transaction, budget, or lookup tables with column headers.' },
    @{ Field = 'Business Logic Rules'; Detail = 'Calculation formulas, tier thresholds, date rollups, and currency/unit rules.' },
    @{ Field = 'Output Views'; Detail = 'Required summary tables, sensitivity grids, or executive KPI blocks.' }
)
$Checklist = @(
    'Cleanly separated Inputs, Calculations, and Summary tabs or sections.',
    'Formula-driven lookups and aggregations with zero hardcoded constants in calculation rows.',
    'Explicit reconciliation check row confirming zero variance against raw source totals.',
    'Documentation note listing any platform-specific syntax (Excel 365 vs Google Sheets).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Dynamic Excel and Google Sheets Modeling with XLOOKUP and Array Formulas'
            Category = 'Data Analytics & Spreadsheets'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
