$ErrorActionPreference = 'Continue'
$git = 'C:\PROGRA~1\Git\bin\git.exe'
Set-Location 'C:\Users\DOUGLAS QUAYSON\Desktop\project'
& $git remote set-url origin 'https://github.com/Douglas-Quayson/brainsystem.git'
& $git push --verbose --set-upstream origin main 2>&1 | Out-String | Set-Content 'C:\Users\DOUGLAS QUAYSON\Desktop\project\push-output.txt'
$code = $LASTEXITCODE
Set-Content 'C:\Users\DOUGLAS QUAYSON\Desktop\project\push-exit.txt' $code
