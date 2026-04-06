Add-Type -AssemblyName System.Drawing

$imagesPath = "c:\Users\Knightz\Desktop\myUniapp\images"
$pngFiles = @('李想.png', '李想1.png', '李想2.png', '李想3.png', '智能网关.png', 'erp管理系统.png')

foreach ($f in $pngFiles) {
    $pngPath = Join-Path $imagesPath $f
    if (Test-Path $pngPath) {
        $jpgPath = $pngPath -replace '\.png$', '.jpg'
        $img = [System.Drawing.Image]::FromFile($pngPath)
        $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 60)
        $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
        $img.Save($jpgPath, $codec, $ep)
        $img.Dispose()
        Write-Host "Converted: $f"
    }
}
