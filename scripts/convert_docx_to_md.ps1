param(
    [Parameter(Mandatory = $true)]
    [string]$InputPath,

    [string]$OutputPath
)

$resolvedInput = Resolve-Path -Path $InputPath -ErrorAction Stop

if (-not $OutputPath -or $OutputPath.Trim() -eq '') {
    $directory = Split-Path -Path $resolvedInput -Parent
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($resolvedInput)
    $OutputPath = Join-Path -Path $directory -ChildPath ($baseName + '.md')
}

$pandoc = Get-Command pandoc -ErrorAction SilentlyContinue

if (-not $pandoc) {
    Write-Error 'pandoc is required but was not found in PATH.'
    exit 1
}

& $pandoc.Source $resolvedInput -t gfm -o $OutputPath

if ($LASTEXITCODE -ne 0) {
    Write-Error 'Failed to convert DOCX to Markdown.'
    exit $LASTEXITCODE
}

Write-Output "Converted to $OutputPath"
