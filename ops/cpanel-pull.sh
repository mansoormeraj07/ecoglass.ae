#!/bin/bash
# Runs on the cPanel server from cron. Pulls the built site from the `deploy`
# branch and syncs it into public_html. Safe to run often: it only copies when
# the deploy branch has changed.
set -e
REPO=https://github.com/mansoormeraj07/ecoglass.ae.git
SRC="$HOME/ecoglass-deploy"
DEST="$HOME/public_html"
if [ ! -d "$SRC/.git" ]; then
  git clone -q --depth 1 -b deploy "$REPO" "$SRC"
  CHANGED=1
else
  cd "$SRC"
  OLD=$(git rev-parse HEAD)
  git fetch -q --depth 1 origin deploy
  git reset -q --hard origin/deploy
  [ "$OLD" != "$(git rev-parse HEAD)" ] && CHANGED=1
fi
if [ -n "$CHANGED" ]; then
  rsync -a --delete --exclude .git --exclude .well-known --exclude cgi-bin "$SRC"/ "$DEST"/
  echo "$(date -u +%FT%TZ) deployed $(git -C "$SRC" log -1 --format=%s)"
fi
