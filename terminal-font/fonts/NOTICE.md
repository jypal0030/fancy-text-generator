# Font notices for `/terminal-font/`

All font files in this folder are self-hosted open-licensed subsets built for the Terminal Type Lab page at
`https://fancyfonty.com/terminal-font/`. Full upstream releases, with wider character sets, are available from the
sources below. Licence texts are in `licenses/`.

## Original face

**FF Phosphor** (`ff-phosphor.woff2`, `ff-phosphor.ttf`) is an original 5x7 pixel monospace drawn on an 8x16 cell for
FancyFonty. It is released under the SIL Open Font License 1.1 (`licenses/FF-Phosphor-OFL.txt`). It covers basic Latin,
arrows, selected box-drawing glyphs and block elements. It is not a full Unicode font.

## Working faces (12)

| File | Family | Designer / source | Licence | Upstream |
| --- | --- | --- | --- | --- |
| `jetbrains-mono.woff2` | JetBrains Mono | JetBrains | OFL 1.1 | https://github.com/JetBrains/JetBrainsMono |
| `cascadia-code.woff2` | Cascadia Code | Microsoft | OFL 1.1 | https://github.com/microsoft/cascadia-code |
| `fira-code.woff2` | Fira Code | Nikita Prokopov / Fira Mono by Mozilla | OFL 1.1 | https://github.com/tonsky/FiraCode |
| `source-code-pro.woff2` | Source Code Pro | Adobe | OFL 1.1 | https://github.com/adobe-fonts/source-code-pro |
| `ibm-plex-mono.woff2` | IBM Plex Mono | IBM | OFL 1.1 | https://github.com/IBM/plex |
| `inconsolata.woff2` | Inconsolata | Raph Levien | OFL 1.1 | https://fonts.google.com/specimen/Inconsolata |
| `share-tech-mono.woff2` | Share Tech Mono | Carrois Type Design | OFL 1.1 | https://fonts.google.com/specimen/Share+Tech+Mono |
| `vt323.woff2` | VT323 | Peter Hull | OFL 1.1 | https://fonts.google.com/specimen/VT323 |
| `terminus.woff2` | Terminus | Dimitar Zhekov; TTF conversion by Tilman Blumenbach | OFL 1.1 | https://terminus-font.sourceforge.net/ |
| `bigblue-terminal.woff2` | BigBlue Terminal | VileR (The Ultimate Oldschool PC Font Pack) | CC BY-SA 4.0 | https://int10h.org/oldschool-pc-fonts/ |
| `atkinson-hyperlegible-mono.woff2` | Atkinson Hyperlegible Mono | Braille Institute / Applied Design Works | OFL 1.1 | https://fonts.google.com/specimen/Atkinson+Hyperlegible+Mono |
| `martian-mono.woff2` | Martian Mono | Evil Martians | OFL 1.1 | https://fonts.google.com/specimen/Martian+Mono |

### How the subsets were made

- The ten Google Fonts families (JetBrains Mono, Cascadia Code, Fira Code, Source Code Pro, IBM Plex Mono, Inconsolata,
  Share Tech Mono, VT323, Atkinson Hyperlegible Mono, Martian Mono) were requested from the Google Fonts CSS2 API with a
  text subset of 274 characters: printable ASCII, box-drawing and block ranges, arrows and selected punctuation.
- Terminus and BigBlue Terminal were converted to WOFF2 with fontTools and brotli from their official TTF releases.
- Every subset stays under its upstream licence. No Reserved Font Name is claimed by FancyFonty; the subsets are
  unmodified glyph selections, not renamed derivatives.

### BigBlue Terminal attribution (CC BY-SA 4.0)

BigBlue Terminal is by VileR, from The Ultimate Oldschool PC Font Pack (https://int10h.org/oldschool-pc-fonts/),
licensed under Creative Commons Attribution-ShareAlike 4.0 International. See `licenses/BigBlue-LICENSE.txt` and
`licenses/BigBlue-README.txt`. The WOFF2 here is a converted subset of the same glyphs and remains under CC BY-SA 4.0.

## Not hosted

Commercial faces such as Berkeley Mono, PragmataPro, MonoLisa and Termina are not included in this folder and are not
redistributed by this site. Microsoft's legacy `terminal.fon` is a 16-bit raster resource, not a webfont, and is not
included either.
