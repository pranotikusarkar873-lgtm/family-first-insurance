$f = "src\pages\Home.jsx"
$arr = [System.IO.File]::ReadAllLines($f, [System.Text.Encoding]::UTF8)
Write-Host ("Total lines: " + $arr.Count)

# Find the first </section> at or after line 645 (0-indexed: 644)
$heroEnd = -1
for ($i = 644; $i -lt 660; $i++) {
    if ($arr[$i].TrimEnd() -eq "      </section>") {
        $heroEnd = $i
        Write-Host "Hero ends at line $($i+1)"
        break
    }
}

# Find the REAL associates section: look for line that matches the real section
# which has the Heading comment (/* Heading */)
$assocReal = -1
for ($i = $heroEnd + 1; $i -lt $arr.Count; $i++) {
    if ($arr[$i] -match "\{\s*/\*\s*Heading\s*\*/\s*\}") {
        # Found the real heading comment, go back 2 lines to get <section>
        $assocReal = $i - 2
        Write-Host "Real associates content starts at line $($assocReal+1)"
        break
    }
}

if ($heroEnd -ge 0 -and $assocReal -gt 0) {
    $keep = New-Object System.Collections.Generic.List[string]
    for ($i = 0; $i -le $heroEnd; $i++) { $keep.Add($arr[$i]) }
    $keep.Add("")
    for ($i = $assocReal; $i -lt $arr.Count; $i++) { $keep.Add($arr[$i]) }
    [System.IO.File]::WriteAllLines($f, $keep.ToArray(), [System.Text.Encoding]::UTF8)
    Write-Host "Done! New line count: $($keep.Count)"
} else {
    Write-Host "ERROR: heroEnd=$heroEnd assocReal=$assocReal"
    # Debug: show lines around expected area
    for ($i = 644; $i -lt 670; $i++) {
        Write-Host "[$($i+1)]: $($arr[$i])"
    }
}
