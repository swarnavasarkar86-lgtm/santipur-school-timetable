@echo off
setlocal
title Deploy Santipur Timetable to GitHub Pages
cd /d "%~dp0"

echo ================================================================
echo  Santipur Public School Timetable - GitHub Pages Deploy
echo  Created by Sarkar Industries
echo ================================================================
echo.

set "GIT=git"
where git >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\Git\cmd\git.exe" (
    set "GIT=C:\Program Files\Git\cmd\git.exe"
  ) else (
    echo [!] Git is not installed on this PC yet.
    echo     Install via: winget install --id Git.Git -e --source winget
    pause
    exit /b 1
  )
)

if not exist ".git" (
  echo [1/4] Initializing Git repository...
  "%GIT%" init -b main
  echo.
  echo Enter your GitHub repository URL for "santipur-school-timetable"
  set /p REPO_URL="GitHub URL: "
  if "%REPO_URL%"=="" (
    echo [!] No URL entered. Run this script again when ready.
    pause
    exit /b 1
  )
  "%GIT%" remote add origin "%REPO_URL%"
)

echo [2/4] Staging project files...
"%GIT%" add .

echo [3/4] Creating commit...
"%GIT%" commit -m "Update Santipur Public School Timetable (%date% %time%)"

echo [4/4] Pushing to GitHub Pages (branch: main)...
"%GIT%" push -u origin main

echo.
echo Done! GitHub Pages updates automatically in about 1 minute.
pause
