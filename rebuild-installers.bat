@echo off
setlocal
title Rebuild Santipur Timetable Installers (APK + EXE)
cd /d "%~dp0"

echo ================================================================
echo  Rebuilding Android APK ^& Windows EXE into installers\
echo  Santipur Public School | Created by Sarkar Industries
echo ================================================================
echo.

set "JAVA_HOME=%USERPROFILE%\.jdks\jdk-17"
set "PATH=%JAVA_HOME%\bin;%PATH%"
set "SDK=%LOCALAPPDATA%\Android\Sdk"
set "BT=%SDK%\build-tools\35.0.0"
set "ANDROID_JAR=%SDK%\platforms\android-35\android.jar"
set "CSC=C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
set "KEYSTORE=%USERPROFILE%\.android\debug.keystore"

if not exist "%JAVA_HOME%\bin\javac.exe" (
  echo [!] JDK 17 not found at %JAVA_HOME%
  pause
  exit /b 1
)
if not exist "%ANDROID_JAR%" (
  echo [!] Android SDK platform 35 not found at %ANDROID_JAR%
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$root = (Get-Location).Path;" ^
  "$inst = Join-Path $root 'installers'; New-Item -ItemType Directory -Force -Path $inst | Out-Null;" ^
  "$andMain = Join-Path $root 'native\android\app\src\main';" ^
  "$www = Join-Path $andMain 'assets\www'; if(Test-Path $www){Remove-Item -Recurse -Force $www}; New-Item -ItemType Directory -Force -Path $www | Out-Null;" ^
  "Copy-Item \"$root\index.html\",\"$root\manifest.json\",\"$root\sw.js\" $www -Force;" ^
  "Copy-Item \"$root\src\" \"$www\src\" -Recurse -Force; Copy-Item \"$root\assets\" \"$www\assets\" -Recurse -Force;" ^
  "$work = Join-Path $root 'native\android\build\apk_work'; if(Test-Path $work){Remove-Item -Recurse -Force $work}; New-Item -ItemType Directory -Force -Path \"$work\gen\",\"$work\classes\",\"$work\dex\" | Out-Null;" ^
  "& \"$env:BT\aapt2.exe\" compile --dir \"$andMain\res\" -o \"$work\res.zip\"; if($LASTEXITCODE){throw 'aapt2 compile failed'};" ^
  "& \"$env:BT\aapt2.exe\" link --manifest \"$andMain\AndroidManifest.xml\" -I \"$env:ANDROID_JAR\" -o \"$work\unsigned.apk\" --java \"$work\gen\" -A \"$andMain\assets\" \"$work\res.zip\" --auto-add-overlay; if($LASTEXITCODE){throw 'aapt2 link failed'};" ^
  "$jf = @(Get-ChildItem \"$work\gen\",\"$andMain\java\" -Recurse -Filter '*.java' | Select-Object -ExpandProperty FullName);" ^
  "& \"$env:JAVA_HOME\bin\javac.exe\" -source 8 -target 8 -bootclasspath \"$env:ANDROID_JAR\" -classpath \"$env:ANDROID_JAR\" -d \"$work\classes\" @jf; if($LASTEXITCODE){throw 'javac failed'};" ^
  "$cf = @(Get-ChildItem \"$work\classes\" -Recurse -Filter '*.class' | Select-Object -ExpandProperty FullName);" ^
  "& \"$env:BT\d8.bat\" --release --min-api 23 --lib \"$env:ANDROID_JAR\" --output \"$work\dex\" @cf; if($LASTEXITCODE){throw 'd8 failed'};" ^
  "Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem;" ^
  "$z = [System.IO.Compression.ZipFile]::Open(\"$work\unsigned.apk\", [System.IO.Compression.ZipArchiveMode]::Update);" ^
  "$e = $z.GetEntry('classes.dex'); if($e){$e.Delete()};" ^
  "[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z, \"$work\dex\classes.dex\", 'classes.dex', [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null; $z.Dispose();" ^
  "& \"$env:BT\zipalign.exe\" -p -f 4 \"$work\unsigned.apk\" \"$work\aligned.apk\"; if($LASTEXITCODE){throw 'zipalign failed'};" ^
  "$ks = \"$env:KEYSTORE\"; if(-not (Test-Path $ks)){ & \"$env:JAVA_HOME\bin\keytool.exe\" -genkeypair -keystore $ks -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname 'CN=Sarkar Industries, O=Santipur Public School, C=IN' | Out-Null };" ^
  "& \"$env:BT\apksigner.bat\" sign --ks $ks --ks-pass pass:android --key-pass pass:android --out \"$inst\Santipur-Timetable-Android.apk\" \"$work\aligned.apk\"; if($LASTEXITCODE){throw 'apksigner failed'};" ^
  "Write-Host 'OK -> installers\Santipur-Timetable-Android.apk' -ForegroundColor Green;" ^
  "$ww = Join-Path $root 'native\windows\build'; if(Test-Path $ww){Remove-Item -Recurse -Force $ww}; New-Item -ItemType Directory -Force -Path \"$ww\bundle\" | Out-Null;" ^
  "Copy-Item \"$root\index.html\",\"$root\manifest.json\",\"$root\sw.js\" \"$ww\bundle\" -Force;" ^
  "Copy-Item \"$root\src\" \"$ww\bundle\src\" -Recurse -Force; Copy-Item \"$root\assets\" \"$ww\bundle\assets\" -Recurse -Force;" ^
  "[System.IO.Compression.ZipFile]::CreateFromDirectory(\"$ww\bundle\", \"$ww\app_bundle.zip\", [System.IO.Compression.CompressionLevel]::Optimal, $false);" ^
  "& \"$env:CSC\" /nologo /target:winexe /optimize+ /platform:anycpu \"/win32icon:$root\native\windows\icons\icon.ico\" \"/resource:$ww\app_bundle.zip,app_bundle.zip\" /r:System.Windows.Forms.dll /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll \"/out:$inst\Santipur-Timetable-Windows.exe\" \"$root\native\windows\launcher\SantipurTimetable.cs\"; if($LASTEXITCODE){throw 'csc failed'};" ^
  "Write-Host 'OK -> installers\Santipur-Timetable-Windows.exe' -ForegroundColor Green;"

echo.
pause
