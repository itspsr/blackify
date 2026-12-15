#!/bin/bash
set -eu
cd "$(dirname "$0")"
xcrun safari-web-extension-packager "$PWD/safari" --project-location "$PWD/build" --app-name Blackify --bundle-identifier io.github.itspsr.Blackify --macos-only --copy-resources --no-open --no-prompt
project=$(find build -name '*.xcodeproj' -print -quit)
test -n "$project"
if [ -z "${CI:-}" ]; then open "$project"; fi
