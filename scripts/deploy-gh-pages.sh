#!/usr/bin/env bash
set -euo pipefail

npm run build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -b gh-pages
git config user.email "claudemir@users.noreply.github.com"
git config user.name "Claudemir"
git add -A
git commit -m "deploy: update GitHub Pages build"
git push -f https://github.com/claudemirmendes/store-preview-app.git gh-pages:gh-pages
rm -rf .git
echo "Publicado em: https://claudemirmendes.github.io/store-preview-app/"
