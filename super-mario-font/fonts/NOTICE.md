# Font notices for `/super-mario-font/`

All font files in this folder are self-hosted open-licensed subsets built for the Pixel Press page at
`https://fancyfonty.com/super-mario-font/`. Full upstream releases, with wider character sets and more weights, are
available from the sources below. Licence texts are in `licenses/`.

## Original face

**FF Brickstack** (`ff-brickstack.woff2`, `ff-brickstack.ttf`) is an original chunky pixel display face drawn for
FancyFonty from its own FF Slagworks 7x8 bitmap skeletons, with a solid one-cell drop shadow added to every glyph so
letters sit on an 8x9 grid (100-unit cells, 2-cell strokes, 900-unit advance). It is released under the SIL Open Font
License 1.1 (`licenses/FF-Brickstack-OFL.txt`). It covers basic Latin, digits and selected punctuation (74 glyphs, 103
character mappings); lowercase maps to uppercase. It is not a full Unicode font.

## Working faces (12 open-licensed families, one curated weight each)

| File | Family (weight) | Class | Designer / project | Licence | Upstream |
| --- | --- | --- | --- | --- | --- |
| `press-start-2p.woff2` | Press Start 2P (400) | Pixel | CodeMan38 (Press Start 2P Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Press+Start+2P |
| `silkscreen.woff2` | Silkscreen (700) | Pixel | Jason Kottke (Silkscreen Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Silkscreen |
| `pixelify-sans.woff2` | Pixelify Sans (600) | Pixel | Stefie Justprince (Pixelify Sans Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Pixelify+Sans |
| `vt323.woff2` | VT323 (400) | Pixel | Peter Hull (VT323 Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/VT323 |
| `dotgothic16.woff2` | DotGothic16 (400) | Pixel | Fontworks Inc. (DotGothic16 Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/DotGothic16 |
| `handjet.woff2` | Handjet (700) | Pixel | Rosetta (Handjet Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Handjet |
| `jersey-15.woff2` | Jersey 15 (400) | Pixel | Sarah Cadigan-Fried (Jersey Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Jersey+15 |
| `titan-one.woff2` | Titan One (400) | Cartoon | Rodrigo Fuenzalida (Titan One Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Titan+One |
| `luckiest-guy.woff2` | Luckiest Guy (400) | Cartoon | Astigmatic (Luckiest Guy) | **Apache 2.0** | https://fonts.google.com/specimen/Luckiest+Guy |
| `lilita-one.woff2` | Lilita One (400) | Cartoon | Juan Montoreano (Lilita One Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Lilita+One |
| `bangers.woff2` | Bangers (400) | Cartoon | Vernon Adams (Bangers Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Bangers |
| `baloo-2.woff2` | Baloo 2 (700) | Cartoon | Ek Type (Baloo 2 Project Authors) | OFL 1.1 | https://fonts.google.com/specimen/Baloo+2 |

Each working file is a printable-ASCII subset (characters 32-126) trimmed with fontTools from the Google Fonts CSS2
text-subset endpoint, with kerning kept. The 12 faces total 61,112 bytes. Silkscreen ships as the 700 bold cut,
Pixelify Sans as 600 SemiBold, Handjet as 700 and Baloo 2 as 700; the others are their 400 cut.

Body and UI text uses **Space Grotesk** (`space-grotesk.woff2`, 11,440 bytes, variable weight 300-700, ASCII subset),
released under the SIL OFL 1.1 (`licenses/space-grotesk-OFL.txt`), upstream https://fonts.google.com/specimen/Space+Grotesk.

Luckiest Guy is licensed under the Apache License, Version 2.0; its full licence text is
`licenses/luckiest-guy-LICENSE.txt`. The other 11 working families and Space Grotesk ship OFL 1.1 texts in `licenses/`.

## Not included

No Nintendo font file, logo, sprite, screenshot or character artwork is included in this folder or served from this
site. Fan fonts such as Super Mario 256, Super Mario Bros., Super Mario 64 and Super Mario 286 are not included and
were not used to build these files.

## Licence reminder

SIL OFL 1.1 and Apache 2.0 both allow commercial design work, embedding and modification of these fonts, but the font
files themselves may not be sold on their own and the licence text must travel with them. Keep the matching file from
`licenses/` with any copy you redistribute.
