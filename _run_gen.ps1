Set-Location "c:\Users\Dell\OneDrive\Desktop\Weather gpt - Copy\weathergpt"
python _gen_icons.py > _icon_gen_out.txt 2>&1
Get-Content _icon_gen_out.txt
