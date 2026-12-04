Set-Location "c:\Users\Dell\OneDrive\Desktop\Weather gpt - Copy\weathergpt"

"=== git status ===" | Tee-Object _git_cors_out.txt
git status --short >> _git_cors_out.txt 2>&1

"`n=== git diff app/main.py ===" | Tee-Object -Append _git_cors_out.txt
git diff app/main.py >> _git_cors_out.txt 2>&1

"`n=== git add ===" | Tee-Object -Append _git_cors_out.txt
git add app/main.py >> _git_cors_out.txt 2>&1

"`n=== git commit ===" | Tee-Object -Append _git_cors_out.txt
git commit -m "Add Capacitor Android origin to CORS" >> _git_cors_out.txt 2>&1

"`n=== git push ===" | Tee-Object -Append _git_cors_out.txt
git push origin master >> _git_cors_out.txt 2>&1

"`n=== final log ===" | Tee-Object -Append _git_cors_out.txt
git log --oneline -3 >> _git_cors_out.txt 2>&1

"DONE" | Tee-Object -Append _git_cors_out.txt
