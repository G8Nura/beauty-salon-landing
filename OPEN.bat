@echo off
cd /d "%~dp0"
echo.
echo  ========================================
echo   Lumiere Beauty Studio
echo  ========================================
echo.
if exist "%USERPROFILE%\Desktop\Lumiere Beauty Studio.html" (
  echo Opening from Desktop...
  start chrome "%USERPROFILE%\Desktop\Lumiere Beauty Studio.html" 2>nul
  if errorlevel 1 start "" "%USERPROFILE%\Desktop\Lumiere Beauty Studio.html"
) else if exist "%~dp0site.html" (
  echo Opening site.html...
  start chrome "%~dp0site.html" 2>nul
  if errorlevel 1 explorer "%~dp0site.html"
) else (
  echo Opening index.html...
  start chrome "%~dp0index.html" 2>nul
  if errorlevel 1 explorer "%~dp0index.html"
)
echo.
echo Done. If browser did not open, double-click:
echo   Desktop\Lumiere Beauty Studio.html
echo.
pause
