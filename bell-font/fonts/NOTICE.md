# Font notices for `/bell-font/`

All font files in this folder are self-hosted open-licensed subsets built for the Bell Type Exchange page at
`https://fancyfonty.com/bell-font/`. Full upstream releases, with wider character sets and more weights, are
available from the sources below. Licence texts are in `licenses/`.

## Original face

**FF Directory** (`ff-directory.woff2`, `ff-directory.ttf`) is an original stencil display face drawn for FancyFonty
from its own FF Slagworks 7x8 bitmap skeletons, with a one-cell stencil bridge cut through horizontal strokes so letters
sit on a 7x8 grid with 2-cell strokes and an 800-unit advance. It is released under the SIL Open Font License 1.1
(`licenses/FF-Directory-OFL.txt`). It covers basic Latin, digits and selected punctuation (74 glyphs, 103 character
mappings); lowercase maps to uppercase. It is not a full Unicode font. WOFF2 2,204 bytes, TTF 9,208 bytes.

## Working faces (12 open-licensed families, one curated weight each, all OFL 1.1)

| File | Family (weight) | Class | Bytes | Designer / project | Upstream |
| --- | --- | --- | --- | --- | --- |
| `baskervville.woff2` | Baskervville (400) | Serif | 9,052 | ANRT (Baskervville Project Authors) | https://fonts.google.com/specimen/Baskervville |
| `libre-caslon-display.woff2` | Libre Caslon Display (400) | Serif | 10,108 | Impallari Type (Libre Caslon Display Authors) | https://fonts.google.com/specimen/Libre+Caslon+Display |
| `playfair-display.woff2` | Playfair Display (700) | Serif | 11,908 | Claus Eggers Sorensen (Playfair Display Project Authors) | https://fonts.google.com/specimen/Playfair+Display |
| `old-standard-tt.woff2` | Old Standard TT (400) | Serif | 7,100 | Alexey Kryukov (Old Standard Project Authors) | https://fonts.google.com/specimen/Old+Standard+TT |
| `prata.woff2` | Prata (400) | Serif | 6,620 | Cyreal (Prata Project Authors) | https://fonts.google.com/specimen/Prata |
| `archivo.woff2` | Archivo (700) | Grotesque | 6,544 | Omnibus-Type (Archivo Project Authors) | https://fonts.google.com/specimen/Archivo |
| `public-sans.woff2` | Public Sans (700) | Grotesque | 7,276 | USWDS (Public Sans Project Authors) | https://fonts.google.com/specimen/Public+Sans |
| `ibm-plex-sans.woff2` | IBM Plex Sans (700) | Grotesque | 7,376 | IBM Corp. (IBM Plex Project Authors) | https://fonts.google.com/specimen/IBM+Plex+Sans |
| `work-sans.woff2` | Work Sans (700) | Grotesque | 8,544 | Wei Huang (Work Sans Project Authors) | https://fonts.google.com/specimen/Work+Sans |
| `montserrat.woff2` | Montserrat (800) | Geometric | 7,408 | Julieta Ulanovsky (Montserrat Project Authors) | https://fonts.google.com/specimen/Montserrat |
| `la-belle-aurore.woff2` | La Belle Aurore (400) | Script | 12,184 | Kimberly Geswein | https://fonts.google.com/specimen/La+Belle+Aurore |
| `parisienne.woff2` | Parisienne (400) | Script | 15,752 | Astigmatic (Brian J. Bonislawsky) | https://fonts.google.com/specimen/Parisienne |

Each working file is a printable-ASCII subset (characters 32-126) trimmed with fontTools from the Google Fonts CSS2
text-subset endpoint, with kerning kept. The 12 faces total 109,872 bytes. Playfair Display ships as the 700 cut,
Archivo, Public Sans, IBM Plex Sans and Work Sans as 700, Montserrat as 800; the others are their 400 cut.

Body and UI text uses **Libre Franklin** (`libre-franklin.woff2`, 16,212 bytes, variable weight 300-800, ASCII subset),
released under the SIL OFL 1.1 (`licenses/libre-franklin-OFL.txt`), upstream
https://fonts.google.com/specimen/Libre+Franklin.

All 12 working families and Libre Franklin ship OFL 1.1 texts in `licenses/`.

## Not included

No Monotype, Linotype or TypeType font file is included in this folder or served from this site: Bell MT, Bell Gothic,
Bell Centennial, Griffith Gothic, Gotham and TT Bells are commercial families described for reference only. No Taco
Bell, Bell Canada, Saved by the Bell, Tinker Bell or Disney artwork, logos or fan font files are included. Fan fonts
such as Saved by the Bell recreations, TinkerBell by Kustren, BellBottom and the various Jingle Bells fonts are not
included and were not used to build these files.

## Licence reminder

SIL OFL 1.1 allows commercial design work, embedding and modification of these fonts, but the font files themselves
may not be sold on their own and the licence text must travel with them. Keep the matching file from `licenses/` with
any copy you redistribute.
