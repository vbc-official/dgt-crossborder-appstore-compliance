<#
.SYNOPSIS
PowerShell runner for standalone skill repository dgt-crossborder-appstore-compliance.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/dgt-crossborder-appstore-compliance'
)

$ErrorActionPreference = 'Stop'
$SkillId = '097'
$SkillSlug = 'dgt-crossborder-appstore-compliance'
$RepoUrl = 'https://github.com/vbc-official/dgt-crossborder-appstore-compliance.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin ứng dụng & Bundle ID'; Detail = 'Tên app, Bundle ID / Package Name, danh mục (Category) trên App Store Connect và Google Play Console.' },
    @{ Field = 'Tính năng cốt lõi của App'; Detail = 'Có giỏ hàng/thanh toán, cho vay/tài chính, trò chơi điện tử, mạng xã hội, đặt khám y tế hay AI tạo sinh không.' },
    @{ Field = 'Giấy phép pháp lý hiện có'; Detail = 'Mã hồ sơ online.gov.vn (nếu TMĐT), Quyết định game G1/G2-G4, giấy phép mạng xã hội hoặc giấy phép hoạt động ngành nghề.' },
    @{ Field = 'Danh sách SDK tích hợp'; Detail = 'Các SDK phân tích, quảng cáo, thanh toán, đăng nhập bên thứ ba nhúng trong mã nguồn app.' }
)
$Checklist = @(
    'Ma trận kiểm tra giấy phép pháp lý Việt Nam tương ứng với từng nhóm tính năng của App.',
    'Bảng đối chiếu khai báo App Privacy / Data Safety khớp 100% với SDK trong mã nguồn.',
    'Checklist tính năng bắt buộc trong App (Xóa tài khoản, Consent tách bạch, Thông tin chân trang pháp nhân).',
    'Mẫu thư giải trình kèm tài liệu pháp lý gửi đội ngũ App Review của Apple/Google.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tuân thủ pháp lý khi phát hành ứng dụng trên App Store và Google Play tại VN'
            Category = 'TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân'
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
