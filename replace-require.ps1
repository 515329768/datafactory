# Batch replace require(`@/assets/...) with getImageUrl(`@/assets/...) in Vue files
$srcPath = 'E:\devproject\datafactory\governance-3.8.0-vue3\src'
$files = Get-ChildItem -Path $srcPath -Filter '*.vue' -Recurse

$changedCount = 0

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    $originalContent = $content

    # Check if file has image require calls (backtick template literal)
    $hasImageRequire = $content -match 'require\(`@/assets/'

    if (-not $hasImageRequire) {
        continue
    }

    # Replace all require(`@/assets/...) with getImageUrl(`@/assets/...)
    $content = $content -creplace 'require\(\x60@/assets/', 'getImageUrl(\x60@/assets/'

    # Check if import already exists
    $hasImport = $content -match "import\s*\{\s*getImageUrl\s*\}\s*from\s*'@/utils/images'"

    if (-not $hasImport) {
        # Add import after <script> tag
        if ($content -match '<script>\r?\n') {
            $content = $content -replace '(<script>\r?\n)', "`$1import { getImageUrl } from '@/utils/images'`n"
        }
    }

    # Check if getImageUrl is used in template (needs to be in methods)
    $hasTemplateUsage = $content -match ':image="getImageUrl\(' -or $content -match ':src="getImageUrl\(' -or $content -match '\bsrc="getImageUrl\('

    if ($hasTemplateUsage) {
        # Check if getImageUrl already in methods
        $hasMethod = $content -match 'methods:\s*\{[\s\S]*?getImageUrl'

        if (-not $hasMethod) {
            # Check if methods object exists
            if ($content -match 'methods:\s*\{') {
                $content = $content -replace '(methods:\s*\{)', "`$1`n    getImageUrl,"
            }
        }
    }

    if ($content -ne $originalContent) {
        [System.IO.File]::WriteAllText($file.FullName, $content)
        $changedCount++
        Write-Output "Updated: $($file.FullName)"
    }
}

Write-Output ""
Write-Output "Total files changed: $changedCount"
