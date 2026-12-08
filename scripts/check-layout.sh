#!/bin/sh
# Fails when a tracked or new file sits outside the layout in CLAUDE.md.
cd "$(dirname "$0")/.." || exit 1
# Tracked files already deleted on disk appear twice, so uniq -u drops them.
list() {
  { git -c core.quotePath=false ls-files --cached --others --exclude-standard
    git -c core.quotePath=false ls-files --deleted; } | sort | uniq -u
}
bad=$(
  list | grep -vE '^(assets|course|docs|learning|lessons|scripts|site|\.claude|\.github|\.obsidian)/|^(README\.md|CLAUDE\.md|\.gitignore)$'
  list | grep -E '^lessons/[^/]+/[^/]+' | grep -vE '^lessons/[0-9]{2}-[^/]+/(materials|assets|demo|slides|references)/'
  list | grep -E '(^|/)_archive/'
)
[ -z "$bad" ] || { echo "Sai chỗ, xem 'File mới để ở đâu' trong CLAUDE.md:"; echo "$bad"; exit 1; }
