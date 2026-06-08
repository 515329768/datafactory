# Check if files with template usage of getImageUrl have it in methods
$srcPath = 'E:\devproject\datafactory\governance-3.8.0-vue3\src'
$files = Get-ChildItem -Path $srcPath -Filter '*.vue' -Recurse
$issues = @()

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    # Check if getImageUrl is used in template (v-bind or : binding)
    $hasTemplateUsage = $content -match ':image="getImageUrl\(' -or $content -match ':src="getImageUrl\(' -or $content -match '\bsrc="getImageUrl\('

    if ($hasTemplateUsage) {
        # Check if getImageUrl is in methods
        $hasInMethods = $content -match 'methods:[\s\S]*?getImageUrl'
        if (-not $hasInMethods) {
            $issues += "Missing getImageUrl in methods: $($file.FullName)"
        }
    }
}

if ($issues.Count -eq 0) {
    Write-Output 'All files with template usage have getImageUrl in methods'
} else {
    $issues | ForEach-Object { Write-Output $_ }
}
