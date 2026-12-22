#!/usr/bin/env bash
# Lauscher • Audio-Samples zwischen dem privaten Repo jbkstr/lauscher-samples und samples/ abgleichen.
#
# Die Samples (samples/<instrument>/*.m4a und samples/<instrument>-bundle.js) liegen bewusst NICHT im
# öffentlichen Repo (.gitignore). Die Maskottchen-Grafiken (samples/mascot*-bundle.js) bleiben öffentlich.
#
#   scripts/samples.sh pull               Samples aus dem privaten Repo nach samples/ holen (holt vorher git pull)
#   scripts/samples.sh pull --if-missing  nur, falls Sample-Bundles fehlen (z. B. frischer Worktree)
#   scripts/samples.sh push ["Nachricht"] geänderte Samples ins private Repo übertragen, committen und pushen
#
# Ort der lokalen Kopie: $LAUSCHER_SAMPLES_DIR, sonst ein Checkout „lauscher-samples“ direkt neben diesem Repo
# (z. B. Claude-Code-Cloud-Sitzung mit beiden Repos), sonst ~/Documents/GitHub/lauscher-samples (wird bei Bedarf geklont).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SAMPLES_REPO="${LAUSCHER_SAMPLES_DIR:-}"
if [ -z "$SAMPLES_REPO" ]; then
  SAMPLES_REPO="$(dirname "$REPO_ROOT")/lauscher-samples"
  [ -d "$SAMPLES_REPO/.git" ] || SAMPLES_REPO="$HOME/Documents/GitHub/lauscher-samples"
fi
INSTRUMENTS=(bass brass guitar percussion piano strings voice)

ensure_clone() {
  if [ ! -d "$SAMPLES_REPO/.git" ]; then
    echo "→ Klone jbkstr/lauscher-samples nach $SAMPLES_REPO"
    mkdir -p "$(dirname "$SAMPLES_REPO")"
    # gh braucht die GraphQL-API; wo sie gesperrt ist (Cloud-Sitzung), klont git direkt.
    if ! gh repo clone jbkstr/lauscher-samples "$SAMPLES_REPO" -- -q 2>/dev/null &&
       ! GIT_TERMINAL_PROMPT=0 git clone -q https://github.com/jbkstr/lauscher-samples.git "$SAMPLES_REPO"; then
      echo "✗ Kein Zugriff auf das private Repo jbkstr/lauscher-samples." >&2
      echo "  Lokal: gh auth login. Cloud-Sitzung: Repo lauscher-samples beim Start zusätzlich auswählen." >&2
      exit 1
    fi
  fi
}

# Ein neuer Arbeitsbranch hat noch kein Gegenstück auf GitHub, dann gibt es nichts zu holen.
update_clone() {
  if git -C "$SAMPLES_REPO" rev-parse -q --verify '@{upstream}' >/dev/null 2>&1; then
    git -C "$SAMPLES_REPO" pull -q --ff-only
  fi
}

# Ordner spiegeln; ohne rsync (schlanke Linux-Umgebungen) per Löschen + Kopieren.
mirror_dir() {
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete "$1/" "$2/"
  else
    [ -d "$1" ] || { echo "✗ Ordner fehlt: $1" >&2; exit 1; }
    rm -rf "$2"
    cp -Rp "$1" "$2"
  fi
}

bundles_missing() {
  for i in "${INSTRUMENTS[@]}"; do
    [ -f "$REPO_ROOT/samples/$i-bundle.js" ] || return 0
  done
  return 1
}

cmd="${1:-}"
case "$cmd" in
  pull)
    if [ "${2:-}" = "--if-missing" ] && ! bundles_missing; then
      exit 0
    fi
    ensure_clone
    update_clone || echo "⚠️  git pull im Sample-Repo fehlgeschlagen, nutze lokalen Stand"
    mkdir -p "$REPO_ROOT/samples"
    for i in "${INSTRUMENTS[@]}"; do
      mirror_dir "$SAMPLES_REPO/$i" "$REPO_ROOT/samples/$i"
      cp -p "$SAMPLES_REPO/$i-bundle.js" "$REPO_ROOT/samples/"
    done
    echo "✓ Samples geholt aus $SAMPLES_REPO ($(git -C "$SAMPLES_REPO" log -1 --format='%h %s'))"
    ;;
  push)
    ensure_clone
    update_clone
    for i in "${INSTRUMENTS[@]}"; do
      mirror_dir "$REPO_ROOT/samples/$i" "$SAMPLES_REPO/$i"
      cp -p "$REPO_ROOT/samples/$i-bundle.js" "$SAMPLES_REPO/"
    done
    if [ -z "$(git -C "$SAMPLES_REPO" status --porcelain)" ]; then
      echo "✓ Keine Änderungen an den Samples"
      exit 0
    fi
    git -C "$SAMPLES_REPO" add -A
    git -C "$SAMPLES_REPO" commit -q -m "${2:-Update samples from lauscher $(git -C "$REPO_ROOT" rev-parse --short HEAD)}"
    git -C "$SAMPLES_REPO" push -q -u origin HEAD
    echo "✓ Samples übertragen und auf $(git -C "$SAMPLES_REPO" branch --show-current) gepusht ($(git -C "$SAMPLES_REPO" log -1 --format='%h %s'))"
    ;;
  *)
    sed -n 2,12p "$0" | sed 's/^# \{0,1\}//'
    exit 1
    ;;
esac
