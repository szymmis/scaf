#!/bin/sh
set -eu

case "$#:${1-}" in
  1:patch|1:minor|1:major) ;;
  *)
    echo "Usage: npm run bump-version -- <patch|minor|major>" >&2
    exit 1
    ;;
esac

npm version "$1" --message "Bump version to %s" --tag-version-prefix=v
git push --atomic --follow-tags
