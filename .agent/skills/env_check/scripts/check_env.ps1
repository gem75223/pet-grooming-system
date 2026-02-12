$backend = Get-NetTCPConnection -LocalPort 8081 -ErrorAction SilentlyContinue
$frontend = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue

if ($backend) { Write-Host "✅ Backend (8081) is RUNNING" } else { Write-Host "❌ Backend (8081) is STOPPED" }
if ($frontend) { Write-Host "✅ Frontend (5173) is RUNNING" } else { Write-Host "❌ Frontend (5173) is STOPPED" }
