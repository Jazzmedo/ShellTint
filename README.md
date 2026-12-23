<p align="center">
  <img src="docs/brand/banner.svg" alt="ShellTint: your desktop shell's colours on Firefox and 130+ websites" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Jazzmedo/ShellTint?style=flat-square&color=6a4fd8" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Firefox-140%2B-f2a68a?style=flat-square&logo=firefoxbrowser&logoColor=white" alt="Firefox 140 or newer">
  <img src="https://img.shields.io/badge/Chromium-120%2B-f2a68a?style=flat-square&logo=googlechrome&logoColor=white" alt="Chromium 120 or newer">
  <img src="https://img.shields.io/badge/Linux-GNOME%20%7C%20KDE%20%7C%20Dux%20%7C%20DMS%20%7C%20Caelestia%20%7C%20Noctalia%20%7C%20end--4%20%7C%20pywal%20%7C%20matugen-b8a4f4?style=flat-square&logo=linux&logoColor=white" alt="Linux: GNOME, KDE, Dux Shell, DankMaterialShell, Caelestia, Noctalia, end-4, pywal and matugen">
</p>

# ShellTint

Colours your browser with your desktop's palette and restyles 130+ websites to match. Follows your shell's theme changes in seconds. Runs entirely on your computer — no data collected.

## Install

**Requirements:** Linux, Python 3.8+, Node.js 18+ with npm, curl, util-linux (`flock`), and a supported shell (GNOME, KDE Plasma, Dux Shell, Caelestia, Noctalia, end-4, pywal, or matugen file). Firefox 140+ (or Zen, LibreWolf, Floorp, Waterfox) or Chromium 120+ (or Chrome, Brave, Vivaldi, Edge, Helium, Thorium).

```sh
# Fedora
sudo dnf install python3 nodejs npm curl util-linux
# Debian/Ubuntu
sudo apt install python3 nodejs npm curl util-linux
# Arch
sudo pacman -S python nodejs npm curl util-linux
```

**1. Run the installer.** It installs the helper and registers the browsers you pick.

```sh
curl -fsSL https://raw.githubusercontent.com/Jazzmedo/ShellTint/main/shelltint.sh | bash
```

Press Enter to accept the detected browsers, or list numbers like `1 3-5`. To review the script first:

```sh
git clone https://github.com/Jazzmedo/ShellTint && cd ShellTint && ./shelltint.sh
```

**2. Install the extension** in each browser you picked:

- **Firefox-based:** install from <https://addons.mozilla.org/firefox/addon/shelltint/>.
- **Chromium-based:** `chrome://extensions` → enable **Developer mode** → **Load unpacked** → pick `dist/chromium` from the repo (or the unzipped release zip). The ID must show `paiglabcdaphmocanlbnikkipilidmfk`.

**3. Restart the browser** and open ShellTint's settings. The Overview page should say the helper is connected. If Firefox asks for "Access your data for all websites", allow it.

## Uninstall

```sh
./shelltint.sh --uninstall          # checklist: pick what to remove
./shelltint.sh --uninstall --purge  # same, with cache and settings ticked too
```

Then remove the extension from `about:addons`.

## More

- **[Documentation](documentation.md)** — how it works, colour sources, matugen/Noctalia templates, settings, My styles, self-hosted sites, rebuilds, troubleshooting, privacy and permissions.
- **[Contributing](contribution.md)** — development setup, tests, packaging and adding a colour source.

## Credits

- ShellTint by Jazzmedo.
- Based on [MatugenFox](https://github.com/Ubaidullah-Web-Dev/MatugenFox) by Ubaid, MIT.
- Website styles from [Catppuccin userstyles](https://github.com/catppuccin/userstyles), MIT.
- Compiled with [less](https://lesscss.org/) and [postcss](https://postcss.org/).

## License

MIT. See [LICENSE](LICENSE).
