#!/usr/bin/env bash
# Desktop and Steam use the same Flatpak profile. Configure once in Desktop Mode.
set -euo pipefail
config="${XDG_CONFIG_HOME:-$HOME/.config}/game-guides"
if [[ ${1:-} == --configure ]]; then
  profile=${2:?Supply the profile folder name from chrome://version}
  app=${3:-}
  if [[ $profile == */* || $profile == .* || $profile == *$'\n'* || ( -n $app && ! $app =~ ^[a-p]{32}$ ) ]]; then
    echo "Expected a Chrome profile folder name and optional Chrome web app ID." >&2
    exit 2
  fi
  mkdir -p "$config"
  printf '%s\n%s\n' "$profile" "$app" > "$config/launcher"
  exit 0
fi

# Do not silently open a different profile when the selected one is unavailable.
if [[ ! -f "$config/launcher" ]]; then
  echo 'Configure Game Guides first. See README.md.' >&2
  exit 1
fi
mapfile -t settings < "$config/launcher"
profile=${settings[0]:?Missing profile name}
app=${settings[1]:-}
if [[ ! -f "$HOME/.var/app/com.google.Chrome/config/google-chrome/$profile/Preferences" ]]; then
  echo "Chrome profile unavailable. Check Profile Path in chrome://version." >&2
  exit 1
fi
target='--app=https://duncanlevings.github.io/steam-deck-game-guides/'
if [[ -n $app ]]; then target="--app-id=$app"; fi
# Gaming Mode sets SteamGamepadUI. Without full screen Chrome opens a smaller window that Steam scales up.
extra=()
if [[ -n ${SteamGamepadUI:-} ]]; then extra=(--start-fullscreen); fi
exec flatpak run com.google.Chrome "--profile-directory=$profile" "$target" "${extra[@]}"
