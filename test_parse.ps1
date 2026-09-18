# Parse questions from Markdown file
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$content = Get-Content -Raw -Encoding UTF8 "bo_cau_hoi_phong_van_itba_junior.md"

# Split content into parts: Section 1, Section 2, Section 3
$sec1 = $content.Substring($content.IndexOf("# PHẦN 1:"), $content.IndexOf("# PHẦN 2:") - $content.IndexOf("# PHẦN 1:"))
$sec2 = $content.Substring($content.IndexOf("# PHẦN 2:"), $content.IndexOf("# PHẦN 3:") - $content.IndexOf("# PHẦN 2:"))
$sec3 = $content.Substring($content.IndexOf("# PHẦN 3:"), $content.IndexOf("# PHẦN 4:") - $content.IndexOf("# PHẦN 3:"))

Write-Host "Sec 1 length: $($sec1.Length), Sec 2 length: $($sec2.Length), Sec 3 length: $($sec3.Length)"
