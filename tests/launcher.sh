#!/usr/bin/env bash
# Run from the repo root. Keep profile configuration and the fake Flatpak in a test home.
set -euo pipefail
test_home=$(mktemp -d)
export HOME="$test_home" XDG_CONFIG_HOME="$test_home/config" PATH="$test_home:$PATH"
printf '%s\n' '#!/usr/bin/env bash' 'printf "<%s>\\n" "$@"' > "$test_home/flatpak"
chmod +x "$test_home/flatpak"
launcher=deck/game-guides.sh
bash "$launcher" --configure 'Profile 1'
if bash "$launcher" 2>/dev/null; then echo 'Missing profile accepted' >&2; exit 1; fi
profile="$HOME/.var/app/com.google.Chrome/config/google-chrome/Profile 1"
mkdir -p "$profile"
touch "$profile/Preferences"
expected=$'<run>\n<com.google.Chrome>\n<--profile-directory=Profile 1>\n'
[[ $(bash "$launcher") == "$expected<--app=https://duncanlevings.github.io/steam-deck-game-guides/>" ]]
id=abcdefghijklmnopabcdefghijklmnop
bash "$launcher" --configure 'Profile 1' "$id"
[[ $(bash "$launcher") == "$expected<--app-id=$id>" ]]
[[ $(SteamGamepadUI=1 bash "$launcher") == "$expected<--app-id=$id>"$'\n<--start-fullscreen>' ]]
if bash "$launcher" --configure '../wrong' 2>/dev/null; then exit 1; fi
if bash "$launcher" --configure Default invalid 2>/dev/null; then exit 1; fi
echo 'Launcher argument tests passed'
