# Stop on first error
$ErrorActionPreference = "Stop"

# Remove all files except .git
Get-ChildItem -Path . -Exclude .git | Remove-Item -Recurse -Force

# Reset git
git reset --hard
git rm -rf --cached .
git clean -fdx

# Reset LFS
git lfs uninstall
git lfs install

# Add back core files
git add .gitignore .gitattributes
git commit -m "Reset repository state"

# Force push
git push -f origin main

# Reinstall dependencies
cd frontend
npm cache clean --force
npm install --production
