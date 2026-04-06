param($outputPath = "c:\Users\Knightz\Desktop\myUniapp\images\tabbar")

Add-Type -AssemblyName System.Drawing

function Create-Icon {
    param($filename, $color, $shape)
    
    $bmp = New-Object System.Drawing.Bitmap(81,81)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::Transparent)
    
    # Parse color
    $r = [System.Convert]::ToInt32($color.Substring(1,2),16)
    $gr = [System.Convert]::ToInt32($color.Substring(3,2),16)
    $b = [System.Convert]::ToInt32($color.Substring(5,2),16)
    $colorObj = [System.Drawing.Color]::FromArgb($r, $gr, $b)
    
    $pen = New-Object System.Drawing.Pen($colorObj, 3)
    $brush = New-Object System.Drawing.SolidBrush($colorObj)
    
    if($shape -eq "home") {
        # House icon
        $g.DrawRectangle($pen, 25, 40, 31, 25)
        $g.DrawLine($pen, 15, 40, 40, 20)
        $g.DrawLine($pen, 40, 20, 65, 40)
    }
    elseif($shape -eq "product") {
        # Box icon
        $g.DrawRectangle($pen, 15, 25, 51, 36)
        $g.DrawLine($pen, 15, 25, 40, 40)
        $g.DrawLine($pen, 40, 40, 66, 25)
    }
    elseif($shape -eq "case") {
        # Folder icon
        $g.DrawRectangle($pen, 15, 30, 51, 31)
        $g.DrawRectangle($pen, 20, 20, 25, 10)
    }
    elseif($shape -eq "about") {
        # User icon
        $g.DrawEllipse($pen, 25, 20, 31, 31)
        $g.DrawEllipse($pen, 15, 55, 51, 15)
    }
    
    $bmp.Save($filename, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    $g.Dispose()
    $pen.Dispose()
    $brush.Dispose()
    
    Write-Host "Created: $filename" -ForegroundColor Green
}

# Generate all icons
Create-Icon "$outputPath\home.png" "999999" "home"
Create-Icon "$outputPath\home-active.png" "1890ff" "home"
Create-Icon "$outputPath\product.png" "999999" "product"
Create-Icon "$outputPath\product-active.png" "1890ff" "product"
Create-Icon "$outputPath\case.png" "999999" "case"
Create-Icon "$outputPath\case-active.png" "1890ff" "case"
Create-Icon "$outputPath\about.png" "999999" "about"
Create-Icon "$outputPath\about-active.png" "1890ff" "about"

Write-Host "Done!" -ForegroundColor Cyan
