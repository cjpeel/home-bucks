#!/bin/sh
# Copies the app's files into server/public, which the Worker serves at its own address.
set -e
cd "$(dirname "$0")/.."
rm -rf server/public && mkdir -p server/public/subjects
cp index.html fold.js questions.js sw.js manifest.json icon-180.png icon-512.png server/public/
cp subjects/*.js server/public/subjects/
