# Font notices for `/terminator-font/`

All font files in this folder are self-hosted open-licensed subsets built for the Steel Foundry Lab page at
`https://fancyfonty.com/terminator-font/`. Full upstream releases, with wider character sets, are available from the
sources below. Licence texts are in `licenses/`.

## Original face

**FF Slagworks** (`ff-slagworks.woff2`, `ff-slagworks.ttf`) is an original heavy display face drawn on a 7x8 grid with
100-unit cells and 2-cell strokes for FancyFonty. It is released under the SIL Open Font License 1.1
(`licenses/FF-Slagworks-OFL.txt`). It covers basic Latin, digits and selected punctuation (74 glyphs, 103 character
mappings); lowercase maps to uppercase. It is not a full Unicode font.

## Working faces (12 display faces + 2 UI weights)

| File | Family | Designer / source | Licence | Upstream |
| --- | --- | --- | --- | --- |
| `anton.woff2` | Anton (400) | Vernon Adams | OFL 1.1 | https://fonts.google.com/specimen/Anton |
| `bebas-neue.woff2` | Bebas Neue (400) | Ryoichi Tsunekawa / Dharma Type | OFL 1.1 | https://fonts.google.com/specimen/Bebas+Neue |
| `russo-one.woff2` | Russo One (400) | Jovanny Lemonad | OFL 1.1 | https://fonts.google.com/specimen/Russo+One |
| `black-ops-one.woff2` | Black Ops One (400) | James Grieshaber | OFL 1.1 | https://fonts.google.com/specimen/Black+Ops+One |
| `saira-stencil-one.woff2` | Saira Stencil One (400) | Omnibus-Type | OFL 1.1 | https://fonts.google.com/specimen/Saira+Stencil+One |
| `wallpoet.woff2` | Wallpoet (400) | Lars Bergstrom | OFL 1.1 | https://fonts.google.com/specimen/Wallpoet |
| `teko.woff2` | Teko (700) | Indian Type Foundry | OFL 1.1 | https://fonts.google.com/specimen/Teko |
| `chakra-petch.woff2` | Chakra Petch (700 subset) | Cadson Demak | OFL 1.1 | https://fonts.google.com/specimen/Chakra+Petch |
| `rajdhani.woff2` | Rajdhani (700) | Indian Type Foundry | OFL 1.1 | https://fonts.google.com/specimen/Rajdhani |
| `orbitron.woff2` | Orbitron (800) | Matt McInerney | OFL 1.1 | https://fonts.google.com/specimen/Orbitron |
| `michroma.woff2` | Michroma (400) | Vernon Adams | OFL 1.1 | https://fonts.google.com/specimen/Michroma |
| `oxanium.woff2` | Oxanium (700) | Severin Meyer | OFL 1.1 | https://fonts.google.com/specimen/Oxanium |
| `chakra-petch-400.woff2` | Chakra Petch (400, body copy) | Cadson Demak | OFL 1.1 | https://fonts.google.com/specimen/Chakra+Petch |
| `chakra-petch-500.woff2` | Chakra Petch (500, UI labels) | Cadson Demak | OFL 1.1 | https://fonts.google.com/specimen/Chakra+Petch |

### How the subsets were made

- The display faces and the two extra Chakra Petch weights were requested from the Google Fonts CSS2 API with a text
  subset covering printable ASCII plus common punctuation. Each subset stays under its upstream licence; they are
  unmodified glyph selections, not renamed derivatives, and no Reserved Font Name is claimed by FancyFonty.
- The 12 display subsets total 119,776 bytes; the Chakra Petch 400 and 500 UI subsets add 12,936 bytes. The ~130 KB
  figure quoted on the page covers those files. The Chakra Petch 700 subset is counted once among the 12.
- `chakra-petch-OFL.txt` covers all three Chakra Petch files (`chakra-petch.woff2`, `chakra-petch-400.woff2`,
  `chakra-petch-500.woff2`), each of which declares its own weight in `@font-face`.
- For non-English titles, extended symbols or full character sets, install the complete upstream release from Google
  Fonts instead of these subsets.

## Not hosted

The Earth font sold by Elfring Fonts is not included and is not redistributed here. Fan fonts such as Terminator by
Allen R. Walden, Terminator Real NFI by Norfok, and other logo-derived Terminator files are not included either. No
film artwork, logo or trademark-suggesting typeface is hosted in this folder.
