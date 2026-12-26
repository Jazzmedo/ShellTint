# ShellTint documentation

ShellTint has two parts: the **extension** and a small local **helper** that reads your shell's colour files and builds the website styles.

## How it works

- **The script** (`shelltint.sh`) installs the helper into `~/.local/share/shelltint` and writes one manifest per selected browser so the extension can start it. `./shelltint.sh --uninstall` undoes all of it.
- **The helper** (Python) reads your shell's palette, expands it into a full Material palette, recolours [Catppuccin's](https://github.com/catppuccin/userstyles) userstyles, and keeps them updated. Domains you add for self-hosted sites are shared across browsers through the helper.
- **The extension** paints the toolbar and tabs with the palette (Firefox), inserts the recoloured website CSS into matching pages, runs your own CSS, and follows light/dark.

When your theme changes, the helper notices the palette file within a second, recolours styles for the sites you visit, and pushes the new palette to the extension. Open tabs recolour within a few seconds, no reload. Your own styles follow through `--shelltint-*` variables. If the browser was closed during the change, it catches up on next start.

```
 shell colour file                     ShellTint helper (native host, Python)
 (Dux Shell, Caelestia,     ──watch──▶  normalises roles, light/dark
  Noctalia, end-4, matugen file)              │
                                              ▼
                                ~/.cache/shelltint/palette.json
                                              │
                                              ▼
                              builder (Node): Catppuccin userstyles
                              recompiled with the palette
                                              │
                                              ▼
                              ~/.cache/shelltint/userstyles/current/
                                              │
        browser extension  ◀──native messaging──┘
          ├─ browser.theme      → toolbar colours
          └─ scripting.insertCSS → per-site CSS in matching tabs
```

## Features

- **Toolbar, tabs and menus** take your shell's colours; light and dark follow the shell.
- **130+ websites** restyled with Catppuccin's userstyles, recoloured with your palette.
- **Auto-detects** GNOME, KDE Plasma, Dux Shell, Caelestia, Noctalia, end-4, pywal, or any matugen file.
- **Your own CSS** per site (like Stylus), with syntax highlighting and colour suggestions.
- **Backup & restore** settings and styles to a zip.
- **Collects no data.** Everything runs on your computer.

## What works where

- **Everywhere:** website styles, My styles, backup & restore, per-site pause.
- **Firefox-based only:** toolbar colours (Chromium has no API for that). Closest alternative there: set **Settings → Appearance → GTK**, which follows your GTK theme.
- There is no DuckDuckGo browser for Linux yet. Any other fork just needs its data-folder name added to the registry at the top of `shelltint.sh`.

## Installer flags

| Flag | Effect |
| --- | --- |
| `--browsers LIST` | Skip the question: browser ids, `all`, `auto` (ones already in use) or `none`. |
| `--prefix DIR` | Install the helper to `DIR` instead of `~/.local/share/shelltint`. |
| `--no-build` | Skip the first style build; it runs when the browser connects. |
| `--dry-run` | Print what would be done and change nothing. |
| `--with-matugen-hook` | Print a matugen config snippet that rebuilds styles while the browser is closed. |

The installer writes one small `shelltint.json` per selected browser under its native-messaging folder (for example `~/.mozilla`, `~/.config/librewolf/librewolf`, `~/.config/BraveSoftware/Brave-Origin`, `~/.config/net.imput.helium`), plus a Flatpak copy under `~/.var/app/<app id>/` when that Flatpak is installed. Flatpak browsers may not be able to start the helper because of their sandbox. `./shelltint.sh --uninstall` removes the manifests of the browsers you tick.

### Uninstall checklist

The checklist lists only what is on your computer: one row per browser that has ShellTint's manifest, the helper (`~/.local/share/shelltint`), the styles cache (`~/.cache/shelltint`) and your settings (`~/.config/shelltint`). Firefox-based browsers (Firefox, Zen, Floorp, Waterfox) share one manifest, `~/.mozilla/native-messaging-hosts/shelltint.json`, so each installed one gets a row and the shared file is removed only when all of them are ticked; untick Zen and it stays, with a note saying why. Everything is ticked except the cache and settings, which `--purge` ticks for you. Use ↑↓ or j/k to move, space to tick, `a` for all or none, enter to remove, `q` to cancel. Without a terminal (a script, CI) there is no checklist and it removes the ticked-by-default set. `--dry-run` shows what would go.

## Supported colour sources

| Source | File | Light / dark |
| --- | --- | --- |
| Dux Shell | `~/.cache/DankMaterialShell/dms-colors.json` | `isLightMode` in `~/.local/state/DankMaterialShell/session.json` |
| Caelestia | `${XDG_STATE_HOME:-~/.local/state}/caelestia/scheme.json` | the file's `mode` field |
| Noctalia v4 | `${NOCTALIA_CONFIG_DIR:-~/.config/noctalia/}colors.json` | `colorSchemes.darkMode` in `settings.json` |
| Noctalia v5 | `~/.cache/shelltint/sources/noctalia.json`, written by a user template (below) | the template's `mode` |
| end-4 illogical-impulse | `${XDG_STATE_HOME:-~/.local/state}/quickshell/user/generated/colors.json` | inferred: dark when the background is dark |
| KDE Plasma | `~/.config/kdeglobals` (or `kdedefaults/`) | the scheme name's "Dark" / inferred |
| GNOME | read live from gsettings (accent colour, colour scheme) | `color-scheme` (`prefer-dark`) |
| pywal | `~/.cache/wal/colors.json` | inferred: dark when the background is dark |
| Matugen file | any JSON or CSS-variables file you choose | the file's `mode` / `is_dark`, else inferred |

Notes:

- Noctalia v4 only exports 16 roles. ShellTint derives the missing container and surface levels, and lists that as a warning on the Overview page.
- The matugen file source accepts flat JSON (`{"primary": "#..."}`), `{"mode": ..., "colors": {...}}`, matugen's nested `{"colors": {"primary": {"dark": ..., "light": ..., "default": ...}}}`, or CSS variables. Accepted names include `--primary`, `--mg-primary`, `--md-sys-color-primary`, `primary` and camelCase such as `surfaceContainerHigh`.

### Auto-detection

With the source set to Auto, ShellTint uses the first one whose file exists and parses, in this order:

```
dms → caelestia → noctalia → end4 → kde → gnome → pywal → matugen
```

To use a different one, open ShellTint → Colours and pick the source. For a matugen file, choose "Matugen file", enter the path and press Check.

### Matugen template

Writes every colour plus the mode in a format the matugen file source reads. Rendered with matugen 4.2.0 in both modes: valid JSON, `{{ mode }}` is lowercase `dark` / `light`, and the loop emits all 50 roles.

Save as `~/.config/matugen/templates/shelltint.json`:

```
{
  "mode": "{{ mode }}",
  "is_dark": <* if {{ is_dark_mode }} *>true<* else *>false<* endif *>,
  "colors": {<* for name, value in colors *>
    "{{ name }}": "{{ value.default.hex }}"<* if not {{ loop.last }} *>,<* endif *><* endfor *>
  }
}
```

Add to `~/.config/matugen/config.toml`:

```toml
[templates.shelltint]
input_path = '~/.config/matugen/templates/shelltint.json'
output_path = '~/.cache/shelltint/sources/matugen.json'
```

Then in ShellTint → Colours choose "Matugen file" with the path `~/.cache/shelltint/sources/matugen.json`.

### Noctalia v5 template

Noctalia v5 no longer writes a palette file. Add a user template that writes one. **Not tested on this machine**; Noctalia's template syntax is matugen-style, so the template above should work unchanged.

```toml
[theme.templates.user.shelltint]
input_path = "~/.config/noctalia/templates/shelltint.json"
output_path = "~/.cache/shelltint/sources/noctalia.json"
```

Copy the matugen template above to `~/.config/noctalia/templates/shelltint.json`. The Noctalia source picks it up automatically.

## Settings

| Setting | Values | Default | Where |
| --- | --- | --- | --- |
| `paletteSource` | `auto`, `dms`, `caelestia`, `noctalia`, `end4`, `kde`, `gnome`, `pywal`, `matugen` | `auto` | Colours |
| `customPalettePath` | path to a JSON or CSS file | empty | Colours (Matugen file) |
| `mode` | `follow`, `dark`, `light` | `follow` | Colours |
| `toolbarTheming` | on / off | on | Overview, popup |
| `toolbarStyle` | `tonal`, `vivid` | `tonal` | Colours |
| `websiteStyling` | on / off | on | Overview, Websites, popup |
| `disabledSites` | site list | empty | popup; Websites → Paused sites |
| `siteInstances` | site id → one hostname or URL per line | empty | Websites → Self-hosted sites |
| `autoCheckUpdates` | on / off | on | Maintenance |

A paused site covers its subdomains: pausing `youtube.com` also pauses `m.youtube.com`.

### Self-hosted sites

Five styles ship for software you host yourself. Each uses a placeholder address (`homepage.example.com`), so put your own address under **Websites → Self-hosted sites** and the style starts applying:

| Style | Notes |
| --- | --- |
| SearXNG | |
| Homepage | Already matches any host starting `homepage.`, e.g. `homepage.home.internal`. |
| Glance | Built into ShellTint, not from Catppuccin's bundle. Add your Glance address (e.g. `glance.home.internal`). |
| boringproxy | |
| OpenMediaVault | |

A line is a hostname (subdomains included) or a full URL to style only that path. To change how one looks, write your own CSS under **My styles**.

Homepage needs one extra piece: it paints with `html { background-color: rgb(var(--bg-color)) }` (an `r g b` triplet), but Catppuccin puts a hex colour there — an invalid `rgb()` the browser drops, leaving Homepage's slate behind the cards. Paste [`docs/styles/homepage.css`](docs/styles/homepage.css) into a new style under **My styles** to fix it.

## My styles

Write your own CSS for any site, like Stylus. Open ShellTint → My styles → New style, or click the toolbar button on a site and choose "New style for this site".

- **Sites:** one per line. A hostname such as `example.com` covers its subdomains, a URL such as `https://example.com/forum/` covers only pages under it, and `*` means every site. Lines starting with `#` are comments.
- **CSS:** plain CSS, applied after the Catppuccin style so your rules win ties. Use `!important` where a site's own CSS is more specific.
- **Replace the Catppuccin style:** turn on "Turn off the Catppuccin style on these sites" to use only your CSS there.
- **Shell colours:** every style can use the palette as variables, and pages update when the shell changes theme:

  ```css
  body {
    background: var(--shelltint-surface) !important;
    color: var(--shelltint-on-surface) !important;
  }
  a { color: var(--shelltint-primary) !important; }
  ```

  Material roles are `--shelltint-<role>` (`primary`, `on-primary`, `primary-container`, `secondary`, `tertiary`, `error`, `surface`, `on-surface`, `surface-container`, `surface-container-high`, `outline` and more). Once website styles are built, Catppuccin's recoloured slots are available too, as `--shelltint-ctp-<slot>` (`base`, `mantle`, `crust`, `text`, `mauve`, `blue` and so on). The editor lists them all with swatches.
- **Editor:** CSS is syntax-highlighted, and suggestions for properties, common values and `--shelltint-*` variables pop up as you type (Ctrl+Space opens them anywhere). ↑/↓ pick, Enter or Tab accepts, Esc closes.
- **Backup:** Maintenance → Back up to zip saves your settings and every style, each as its own `.css` file. Restore from zip adds the styles in the backup, replaces those you still have with the backed-up version, keeps the rest, and applies the backed-up settings.
- Styles are stored in the extension and work even when the helper isn't running. Pausing a site or turning off website styling also turns off your styles there.

## Rebuilds

- While the browser runs, the helper watches the active source's files. When they change and settle, it writes a new palette, recolours the toolbar and rebuilds the website styles in the background. Open tabs switch without a reload.
- When the browser connects, the helper checks Catppuccin for new userstyles, at most once every 10 minutes (turn off with `autoCheckUpdates`).
- To rebuild while the browser is closed, add ShellTint's hook to matugen (print the snippet with `./shelltint.sh --with-matugen-hook`):

  ```toml
  post_hook = '~/.local/share/shelltint/builder/scripts/matugen-hook.sh'
  ```

- Manual: ShellTint → Maintenance → Rebuild styles now, or Check Catppuccin for updates.

## Troubleshooting

**Helper not connected**

- Check that `~/.mozilla/native-messaging-hosts/shelltint.json` exists and its `path` points at an existing, executable `shelltint_host.py`.
- Check that `python3` is on your PATH.
- Restart the browser after installing the helper.
- Flatpak and Snap browsers run sandboxed. They need the manifest inside their sandbox and may not be able to start the helper at all; a native package is recommended.

**Zen opens with no data:** newer Zen keeps its profile in `~/.config/zen`, but uses `~/.zen` instead whenever that folder exists, so a stray `~/.zen` hides your profile (the data itself is untouched). The installer never creates `~/.zen` (or `~/.floorp`, `~/.waterfox`, `~/.librewolf`) any more and removes the leftover it used to make. If you still have one, check that it holds only `native-messaging-hosts/shelltint.json`, delete that folder, and restart Zen. Zen also reads native messaging manifests from `~/.mozilla/native-messaging-hosts`, which the installer writes.

**No source detected**

- Open ShellTint → Colours; the detected-sources list shows each file ShellTint looked for and why it was rejected.
- Make sure the shell has generated a palette at least once (change the wallpaper or theme).
- Otherwise use the Matugen file source.

**Some styles failed or a site looks wrong**

- Build output is in `~/.cache/shelltint/build.log`. Failed styles are also listed under Websites.
- Pause the site from the popup.

**Reset the website styles**

```sh
rm -rf ~/.cache/shelltint/userstyles
```

Then use Maintenance → Rebuild styles now.

## Privacy and permissions

ShellTint collects no data and sends nothing anywhere. The extension talks only to the local helper. The helper's only network access is downloading Catppuccin's public userstyles:

- <https://github.com/catppuccin/userstyles/releases/download/all-userstyles-export/import.json>
- <https://userstyles.catppuccin.com/lib/std/v1.less>

| Permission | Why |
| --- | --- |
| `nativeMessaging` | Talk to the local helper that reads the shell's colour files and serves the compiled CSS. |
| `theme` | Colour the toolbar, tabs and menus. |
| `scripting` + access to all websites | Insert the site CSS into pages that a style matches. |
| `webNavigation` | Notice navigations and frames, so styles apply early and follow in-page navigation. |
| `storage` | Keep your settings. |
