# Image Compression Script
Add-Type -AssemblyName System.Drawing

$imagesPath = "c:\Users\Knightz\Desktop\myUniapp\images"
$jpgQuality = 60

Write-Host "Starting image compression..." -ForegroundColor Green

# Compress JPG/JPEG/JFIF images
Get-ChildItem -Path $imagesPath -Include "*.jpg", "*.jpeg", "*.jfif" -File | ForEach-Object {
    try {
        $img = [System.Drawing.Image]::FromFile($_.FullName)
        $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
            [System.Drawing.Imaging.Encoder]::Quality, 
            $jpgQuality
        )
        $codecInfo = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | 
            Where-Object { $_.MimeType -eq "image/jpeg" }
        
        $tempPath = $_.FullName + ".tmp"
        $img.Save($tempPath, $codecInfo, $encoderParams)
        $img.Dispose()
        
        Remove-Item $_.FullName -Force
        Move-Item $tempPath $_.FullName -Force
        
        $newSize = [math]::Round((Get-Item $_.FullName).Length / 1KB, 2)
        Write-Host "Compressed: $($_.Name) -> ${newSize}KB" -ForegroundColor Cyan
    }
    catch {
        Write-Host "Failed: $($_.Name)" -ForegroundColor Red
    }
}

Write-Host "`nCompression complete!" -ForegroundColor Green

# Show total size
$totalSize = (Get-ChildItem -Path $imagesPath -File | Measure-Object -Property Length -Sum).Sum
$totalMB = [math]::Round($totalSize / 1MB, 2)
Write-Host "Total image size: ${totalMB}MB" -ForegroundColor Yellow
