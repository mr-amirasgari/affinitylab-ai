@echo off
cd /d %~dp0
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting AffinityLab AI...
call npm run dev
