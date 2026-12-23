# fancy-text-generator

## What we are building

Imported from jypal0030/fancy-text-generator

FancyFonty is a public Unicode text generator with live previews, style filters, copy buttons, and favorites.

## Stack

Static HTML, CSS, and vanilla JavaScript. The generator and its base styles live in the root `index.html`. Specialized tools share `text-tools.css` and `text-tools.js`. The homepage navigation is written in `index.html` and uses `site-nav.css` and `site-nav.js` for its responsive menu.

## Data model

Style definitions are bundled in the browser script. Favorites are stored on the device. The generator does not use a server-side data model.

## Pages and routes

- `/` — generator and reference content, including a featured Type Studio link in the intro, the `#generator` section and the `#text-tools` directory immediately after it.
- `/about/` — About page covering tools, privacy, accessibility standards, and contact details.
- `/logo.png` — user-provided FancyFonty logo used as the site favicon, navigation logo, and Open Graph image.
- `/bubble-text-generator/` — outlined and filled Unicode bubble letters.
- `/cursive-text-generator/` — regular and bold Unicode script previews, with a cursive generator vs cursive font comparison and a static cursive letters A–Z table.
- `/instagram-bio-fonts/` — Instagram font generator with bold, italic and fullwidth previews, editable bio examples, an Instagram bio fonts guide and an IG fonts style table.
- `/brackets-boxed-text-generator/` — live previews and copy controls for decorative brackets and outlined or filled square letters.
- `/case-converter/` — nine live case previews with individual copy buttons, plus a dropdown for extra conversions and text cleanup; uses `utility-tools.js`.
- `/cute-fancy-text/` — live previews and copy controls for hearts, stars, bows and floral cursive.
- `/kaomoji/` — searchable library of 229 kaomoji in 15 mood groups with per-face tags and names, jump chips, one-click copy with a single active "Copied" state, copy-paste steps, kaomoji vs emoji vs emoticon table, keyboard text-replacement tips, named faces and meanings, platform rules for Discord, Instagram, TikTok, Roblox, Reddit, X, WhatsApp and Telegram, troubleshooting, FAQ matched to FAQPage schema and WebApplication + BreadcrumbList schema; uses `kaomoji/search.js` and `utility-tools.js` and is linked from the homepage, Cool Symbols hub and Cute Fancy Text.
- `/gothic-font-generator/` — five live previews with copy controls: regular and bold Fraktur plus three decorative frames.
- `/bold-font-generator/` — editorial bold specimen page with seven live copy styles (bold serif, bold sans serif, bold italic serif, bold italic sans serif, underlined bold sans, bold script and bold Fraktur) that convert A–Z plus digits 0–9, single-active "Copied" button state, 14 ready-made examples, a 26-row × 7-style A–Z table, Unicode vs native bold and app tables, seven style notes, how-to, troubleshooting, a 12-question FAQ matched to FAQPage schema plus WebApplication + BreadcrumbList schema, six related collections and the 13-tool directory.
- `/type-studio/` — separate typography workspace with a live system Font Tester, linked from the homepage header, intro and Text Tools directory.
- `/type-studio/transparent-text-generator/` - "Proofing Desk" transparent PNG export: live canvas preview with checker/light/dark backdrops, eight system font stacks, six real presets, solid/gradient/hollow/photo fill, outline and shadow/glow, 1x or 2x PNG download and clipboard copy, a 1200x630 OG card, workbench screenshot, three real example PNGs, guide tables and troubleshooting, 10-question FAQ and the 13-tool directory.
- `/type-studio/fancy-letters/` — five copyable Unicode styles for each uppercase letter A–Z, a static A–Z table, name and bio examples, style guidance and lowercase guidance.
- `/symbols/` — copyable Unicode symbol hub with themed grids, combo guides, Alt codes, compatibility tips, Unicode details, FAQs, and links to the symbol collections.
- `/flower-symbols/` — copyable flower ornaments and emoji with ready-made combos, keyboard guidance, Unicode details, troubleshooting, FAQs, and related collection links.
- `/maths-symbols/` — copyable maths notation with subject-based guides, Alt-code and document instructions, expressions, Unicode details, troubleshooting, FAQs, and related symbol links.
- `/plus-minus-symbol/` — Copy and paste tile grid for ± ∓ and related maths signs, ± meaning and ± vs ∓ guide, Alt+0177 / Mac / Word / LaTeX / HTML table, Unicode details, copyable examples, usage, troubleshooting and eight-question FAQ with schema.
- `/star-symbols/` — grouped copy grids for classic stars, sparkles and star operators, star bursts and asterisks, star emoji and aesthetic combinations, star rating lines, keyboard and Unicode tables, usage, troubleshooting and eight-question FAQ with schema.
- `/infinity-symbol/` — copyable infinity sign, emoji and variants, typing and LaTeX guides, alternative names and six copyable example tiles.
- `/heart-symbols/` - 26-tile heart copy grid, keyboard and app guidance, every heart symbol and emoji table, heart emoji meanings, platform notes and eight copyable combos.
- `/cross-symbols/` — 42-tile heraldic field guide to Latin, Orthodox, Maltese, Greek, Celtic and ornamental crosses, daggers and X marks, with five copy groups, nine examples, typing and Unicode/CSS tables, platform guidance, six fixes, a 13-question FAQ matched to FAQPage schema, and WebApplication + BreadcrumbList schema.
- `/discord-symbols/` — 50-symbol Discord field guide (stars; hearts, moons and flowers; dividers; brackets; arrows, music and chess flair) with ten name examples, a CSS-only profile card preview, field rules, a 32-character budget table, rendering notes, paste steps, six fixes, a 50-row Unicode/HTML/CSS code table, and a 15-question FAQ matched to FAQPage schema; uses `discord.css` and `utility-tools.js`, and is linked from the Cool Symbols hub, Heart Symbols and Flower Symbols.
- `robots.txt`, `sitemap.xml`, and `og-image.svg` are static crawl and sharing assets.

## Environment

The static page does not require runtime environment variables. The optional GitHub Actions Hostinger FTP deployment uses the `FTP_DEPLOY_ENABLED` repository variable and the `FTP_SERVER`, `FTP_USERNAME`, and `FTP_PASSWORD` repository secrets.

## Decisions

The homepage keeps its existing WebSite JSON-LD and declares FancyFonty as a separate Organization schema.

The results grid retains a 290px minimum per column when space permits and allows a narrower single column on small screens.

On phones and tablets, the homepage keeps a compact standalone Type Studio card, with the navbar link only inside the toggle menu. Type Studio pages inherit the homepage theme using browser storage, or the device preference if no homepage theme has been saved.

Type Studio keeps Back and the three tool tabs on one row from 40rem upward. Below that, Back has its own row and the three tool tabs form a separate row with 44px minimum targets.

Canonical URLs use `https://fancyfonty.com/`, matching the sitemap. The homepage covers broad fancy-text queries; separate pages target distinct tools, not keyword variants. Seasonal pages and additional utility pages are future candidates.

All 13 tool pages list the same 13 tools in static HTML, with descriptions and an `aria-current="page"` link for the current tool. The homepage lists 14 destinations (the same 13 tools plus the Cool Symbols hub) separately from its own current-page label.

`/tiny-text-generator/` targets "tiny text generator" and "small text generator" with small caps, superscript and subscript previews. The shared converter uses explicit lookup tables because Unicode has no complete tiny alphabet, and characters without a tiny form stay plain.

Standalone tool, symbol and Kaomoji pages follow `prefers-color-scheme: dark` with contrast-checked palettes; the homepage keeps its `ffg_theme` toggle. Accent buttons switch to dark ink in dark mode because the accent itself becomes light.

Footer navigation renders each related-tool label as one complete anchor, followed by a separate `About FancyFonty` sibling link. The About link must never be placed inside another anchor, because browsers drop the nesting and truncate the tool's anchor text.

Every page keeps `og:title` and `twitter:title` byte-identical to its `<title>`, and titles stay within 60 rendered characters so the SERP does not truncate them. `sitemap.xml` carries a `lastmod` date for every URL.

Each tool page owns one primary query in its title, H1 and lead. The `/cursive-text-generator/` URL targets "cursive generator" while keeping "cursive text generator" and "cursive letters" in the lead, and supports the query with a static cursive letters A–Z table and a generator-vs-font comparison. Guide tables on tool pages share the `.fv-guide table` styles in `text-tools.css`.

`/instagram-bio-fonts/` targets "instagram font" and "IG fonts" on the same URL instead of splitting them into a new page; its title, H1 and lead use the generator phrasing while the "Instagram bio fonts" section retains the existing query.

Symbol pages that add multiple copy grids put `data-symbol-picker` on `<main>` so every `[data-symbol-copy]` button on the page is wired by `utility-tools.js`; every copy tile keeps a `.symbol-glyph` and `.symbol-name` inside the button's `li` or `tr`.

`/heart-symbols/` keeps the title and H1 on "Heart Symbols to Copy and Paste", puts the exact phrase "heart symbol copy and paste" in the first paragraph, and carries two copy grids (26 hearts and 8 combos). When the visible FAQ changes, rebuild the FAQPage JSON-LD from the visible questions and answers so the schema answers stay identical to the on-page text.

`/type-studio/fancy-letters/` targets "fancy letters" with the title "Fancy Letters A–Z – Copy & Paste", keeps the interactive letter picker, and adds a static JavaScript-independent A–Z table (five styles per letter) inside a scrollable `.table-scroll` wrapper, plus name and bio examples and style guidance. The page keeps Instagram and TikTok usernames plain while noting that display names and bios accept Unicode, and states that boxed letters exist only as capitals.

The homepage Explore text tools section uses the FancyFonty violet palette in both themes, with decorative specimen glyphs beside each tool title and descriptions below.
The homepage hero pairs a typographic layout with interactive style samples on desktop and a compact centered layout on small screens.

`/tiny-text-generator/` presents 22 styles in two groups: eight tiny/small styles and 14 fancy styles. Result cards stay compact, standalone header secondary links use the `.fv-back` button style, tool directories use an underline-free icon-card layout with the root `tool-icons.svg` sprite, and footers use a shared brand-plus-pill-button layout across all 17 standalone pages.

`/plus-minus-symbol/` targets "plus minus symbol" and `/star-symbols/` targets "star symbols"; both follow the `flower-symbols` symbol-page template with grouped copy grids, keyboard and Unicode tables, troubleshooting, a single `role="status"` element, clean unique FAQs that match their FAQPage JSON-LD, and four- or six-item icon directories using the new `i-plus-minus` and `i-star` sprite symbols. Both are wired into the Cool Symbols hub, the sitemap, and contextual links from Maths Symbols.

`/kaomoji/` targets "kaomoji copy and paste" with a 229-face library in 15 mood sections, per-face `data-tags` and `data-name`, multi-term search with result count and polite live announcements, and one-click copy that keeps the face text intact while showing a CSS "Copied" overlay for 1.8 seconds. It follows the `symbol-page` template, keeps the full 13-tool directory with `i-kaomoji` current, pairs with six related collection links, and matches its 10-question FAQ to FAQPage JSON-LD. The Cool Symbols hub lists it as a ninth collection card and Cute Fancy Text links to it in context.

`/bold-font-generator/` targets "bold font generator" and "bold text copy and paste" with an editorial specimen sheet: an ink `𝐁𝐎𝐋𝐃` masthead, a framed workbench with seven numbered style cards (each with a "Best for" chip), seven copy buttons sharing one active `data-copied` overlay for 1.8 seconds, 14 selectable example lines, and three scrollable reference tables (26-row A–Z letters in all seven styles, Unicode vs native bold formatting, and app-by-app platform notes). `text-tools.js` maps digits to bold serif digits for `boldItalic`, `boldScript` and `boldFraktur`, and to bold sans digits for `boldItalicSans`, so all seven styles convert numbers as well as letters. `bold.css` owns the page-specific design on the shared plum and cream `.fv-tool` palette with `prefers-color-scheme` dark mode. The 12-question visible FAQ matches its FAQPage block word for word, WebApplication + BreadcrumbList sit in a `@graph`, six related collection cards use the shared `fv-tool-directory` icon-card pattern, and `text-tools.js` was cache-busted to `ux-3` on all eight pages that load it.

## Change log

- Memory file added to an existing project; pending reconstruction.
- Reconstructed project memory and made the results grid minimum responsive.
- Added Bubble Text, Cursive Text and Instagram Bio Fonts tools and aligned homepage metadata with the sitemap domain.
- Added the Brackets and Boxed Text Generator and linked it from the homepage and sitemap.
- Expanded the Case Converter with side-by-side copyable previews, updated its SEO title, and linked it from the homepage and sitemap.
- Added Cute Fancy Text, linked it from the homepage and sitemap, and positioned the homepage tool directory before the footer.
- Linked Kaomoji from the homepage and sitemap, updated its title, and added practical examples and contextual links to tool pages.
- Switched canonical URLs, homepage sharing metadata and structured data, robots.txt, and sitemap URLs to `fancyfonty.com`.
- Moved the homepage tool directory directly below the generator in HTML and removed its JavaScript relocation.
- Added Gothic and Bold Font Generators, linked them from the homepage directory and related tools, and added both to the sitemap.
- Expanded Gothic and Bold to five previews each and added a Back to Text Tools link to the homepage directory on both pages.
- Added the three-page Type Studio workspace and listed its canonical URLs in the sitemap.
- Linked Type Studio from the homepage Text Tools directory in static HTML.
- Linked Type Studio from the homepage Text Tools directory in static HTML.
- Linked Type Studio from the homepage Text Tools directory.
- Featured Type Studio directly below the homepage intro with a static link to the Font Tester.
- Featured Type Studio directly below the homepage intro with a static link to the Font Tester.
- Featured Type Studio in the homepage intro so it can be found without scrolling to the directory.
- Replaced the homepage navbar with a type-specimen wordmark, a prominent Type Studio link, an Explore disclosure, and a mobile menu while preserving the theme control.
- Kept a compact Type Studio shortcut visible outside the collapsed menu on phones and tablets.
- Kept the Type Studio shortcut visible outside the collapsed homepage menu on phones and tablets.
- Removed the pinned mobile header shortcut; Type Studio remains in the toggle menu and in the homepage intro as a compact card with a visible Font Tester action.
- Removed the pinned mobile header shortcut; Type Studio remains in the toggle menu and in the homepage intro as a compact card with a visible Font Tester action.
- Restored Type Studio to the mobile menu and kept the compact, labeled Type Studio card in the homepage intro.
- Refined the shared Type Studio navigation and responsive specimen layouts, and updated all three pages with distinct metadata and contextual links to related tools.
- Kept the homepage Type Studio card compact on phones and tablets without changing the navbar; all three Studio pages use the homepage's `ffg_theme` preference or fall back to the device theme.
- Kept the standalone homepage Type Studio card compact on phones and tablets without changing the navbar; all three Studio pages inherit the homepage's `ffg_theme` preference or use the device preference.
- Kept the homepage Type Studio card compact and tappable on small screens and shared the homepage theme across all three Studio pages.
- Made Studio navigation and specimen cards more compact on phones and removed duplicate dark-theme rules.
- Added page-specific WebApplication JSON-LD to all 11 tool pages using their sitemap canonical URLs.
- Added the static FancyFonty tool directory to all three Type Studio pages with responsive fern-green cards and a current-page label on Font Tester.
- Added the static homepage directory with 12 standalone tool links, descriptions, fern-green styling and a separate current-page label for the homepage.
- Completed the static 12-tool directories on all three Type Studio pages and marked each page’s own entry as current.
- Replaced the JavaScript-rendered directories on the nine standalone pages with static 12-tool lists and current-page markers, leaving SEO metadata unchanged.
- Added Flower, Maths, and Discord Symbols collections and linked the Cool Symbols hub from the homepage.
- Refined the Cool Symbols hub and six collections on their existing canonical URLs; the three cross copy-and-paste query variants share `/cross-symbols/`.
- Added matching breadcrumb JSON-LD across the symbol library, grouped flower and maths characters, and added copyable Discord and flower examples without changing URLs.
- Added copyable Instagram, Discord, and WhatsApp examples and a visible FAQ to the existing Cross Symbols page.
- Updated the Flower Symbols search metadata and added copyable Instagram, Discord, and WhatsApp examples and a visible FAQ at the existing URL.
- Added a scoped minimal homepage directory stylesheet with compact icon-and-title rows.
- Added contextual links from Cute Fancy Text, Kaomoji, and Instagram Bio Fonts to the symbol library; removed duplicate Discord examples and stray CSS markers without changing canonical URLs.
- Refined the homepage hero and generator presentation with responsive style samples, balanced mobile feature chips, and preserved light/dark themes.
- Redesigned the homepage Text Tools directory with inline specimen icons, responsive cards, and the shared FancyFonty theme while preserving its link and text content.
- Added page-specific Open Graph and Twitter cards across the sitemap, refined nine titles and three descriptions, and corrected the homepage footer heading outline.
- Added the homepage Organization JSON-LD schema and retained its existing WebSite schema without duplication.
- Added the About page, listed its canonical URL in the sitemap, and linked it from every page footer.
- Added the FancyFonty logo to all page headers, PNG favicons, Open Graph metadata, and the homepage Organization schema.
- Expanded the transparent text generator page with creation steps, PNG use cases and tips, FAQs, and WebApplication/FAQPage structured data.
- Expanded the Cross Symbols page with keyboard and Alt-code guidance, Unicode details, and three FAQ/schema entries.
- Expanded the Discord Symbols page with Discord field rules, symbol examples, compatibility guidance, FAQs, and FAQPage/BreadcrumbList structured data.
- Versioned shared symbol-page styles to refresh cached responsive table and long-text wrapping rules.
- Expanded the Cool Symbols hub with copyable themed grids, guides, combos, troubleshooting, FAQs and schema; fixed the homepage title and diversified child-page links.
- Expanded Flower Symbols with copyable florettes, emoji, bio combos, keyboard and Unicode guides, troubleshooting, eight FAQs with schema, and freshness content.
- Expanded Maths Symbols with copyable topic groups, student-focused guides, Alt-code and document instructions, ready-made expressions, Unicode details, troubleshooting, and an eight-question FAQ schema.
- Fixed invalid nested anchors in 11 page footers where the About link had been injected inside a related-tool link, restoring truncated labels such as "Gothic Font Generator" and rendering About as a separate sibling link.
- Repaired 21 mis-encoded title strings across seven pages, shortened three overlong titles, added the missing space in the homepage H1, removed the duplicate WebSite and Organization JSON-LD blocks, and added a `lastmod` date to every sitemap URL.
- Retargeted `/cursive-text-generator/` toward "cursive generator" with a new title, H1, lead, a generator-vs-font comparison and a static cursive letters A–Z table, and added shared guide-table styles to `text-tools.css`.
- Retargeted `/instagram-bio-fonts/` toward "instagram font" and "IG fonts" with a new title, H1, lead, an Instagram bio fonts section, an IG fonts style table and contextual links to the cursive, bold and cute text tools.
- Expanded `/infinity-symbol/` with alternative names (lemniscate, lazy eight, sideways eight, figure eight on its side, infinite sign), six copyable example tiles, a last-updated line and a link to the homepage generator.
- Rebuilt `/heart-symbols/` around "heart symbol copy and paste": expanded the copy grid from 6 to 26 heart symbols and emoji, added a heart symbol combos grid, heart emoji meanings table, platform notes for Instagram, TikTok, Discord and WhatsApp, expanded the FAQ from 6 to 8 questions with matching FAQPage schema, and crossed 2,000 words with contextual links to the cute text, Instagram font, infinity and flower pages.
- Retargeted `/type-studio/fancy-letters/` toward "fancy letters" with a Copy & Paste title, updated meta description and schema, a static 26-row A–Z table (bold serif, bold script, blackletter, circled, boxed) in a `.table-scroll` wrapper, Fancy letters copy and paste and Fancy letters for names and bios sections with examples, lowercase and platform guidance, and grew the page from ~405 to ~1,300 words.
- Added `/tiny-text-generator/` with small caps, superscript and subscript previews, comparison and example tables, Instagram/Discord/TikTok/gaming guidance, box troubleshooting, a six-question FAQ with matching FAQPage schema, and contextual links from the cursive, bold, gothic, Instagram bio and symbols pages.
- Grew the shared tool directory to 13 tools and the homepage catalog to 14 links including the Cool Symbols hub, and added the Tiny Text Generator to the sitemap with a 2026-12-16 lastmod.
- Added prefers-color-scheme dark palettes for standalone tool, symbol and Kaomoji pages, replaced hardcoded light control colors with shared variables, and cleaned the malformed tail of `text-tools.css`.
- Extended `text-tools.js` with small caps, superscript and subscript lookup tables, left q plain in superscript on both the new page and homepage Tiny Caps, and made result labels accept `h2` or `h3`.
- Added the missing Twitter card metadata to `/about/` so its `twitter:title` matches its title like the rest of the site.
- Upgraded `/tiny-text-generator/` to 22 copyable styles in two groups, compact result cards, updated descriptions/metadata, expanded WebApplication featureList, seven-question FAQ with matching FAQPage schema, two style tables, examples, usage and troubleshooting sections, and contextual internal links.
- Added the root `tool-icons.svg` sprite, underline-free icon-card tool directories on all 10 tool pages and four symbol related-lists, button-style `.fv-back` header links on all 17 standalone pages, shared brand-plus-pill-button footers, and cache-busted `text-tools.css`/`text-tools.js` as `ux-2`.
- Added `/plus-minus-symbol/` and `/star-symbols/` with copy grids, keyboard and Unicode tables, troubleshooting, clean unique FAQs matched to FAQPage schema, and WebApplication + BreadcrumbList schema; linked both from the Cool Symbols hub cards, added a contextual ± link on Maths Symbols, added `i-star` and `i-plus-minus` to `tool-icons.svg`, and listed both URLs in `sitemap.xml` (24 URLs).
- Rebuilt `/kaomoji/` as a 229-face, 15-mood searchable library on the `symbol-page` template: per-face tags/names, multi-term filtering with count and live announcements, jump chips, single-active "Copied" overlay driven by `utility-tools.js`, copy-paste and keyboard guides, comparison table, platform rules, troubleshooting, eight bio ideas, a 10-question FAQ matched to FAQPage schema plus WebApplication + BreadcrumbList schema; added a ninth Cool Symbols hub card, linked from Cute Fancy Text, bumped the kaomoji sitemap lastmod to 2026-12-18, and versioned `kaomoji.css?v=kaomoji-2`, `search.js?v=kaomoji-2` and `utility-tools.js?v=kaomoji-1`.
- Rebuilt `/bold-font-generator/` as a seven-style editorial bold specimen page: added bold script and bold Fraktur cards, digit mapping in `text-tools.js` for the four styles that lacked it plus a single active "Copied" overlay state, bumped `text-tools.js` to `ux-3` on all eight pages that load it, wrote `bold.css` (ink masthead, framed workbench, numbered cards with "Best for" chips, A–Z and comparison tables with sticky first columns, dark mode), and published 14 examples, 26-row A–Z table, three guides tables, troubleshooting, 12-question FAQ matched to FAQPage + WebApplication + BreadcrumbList schema, six related collection cards, the 13-tool directory, a contextual inbound link from Gothic Font Generator, and a 2026-12-18 sitemap lastmod.
- Rebuilt `/cross-symbols/` as a 42-tile heraldic field-guide page with five numbered copy groups, nine ready-to-paste examples, a specimen plate, type/meaning/platform tables, Windows, Word, Mac, mobile and ASCII typing guidance, a 42-row Unicode/HTML/CSS code table with sticky headers and first column, six troubleshooting fixes, a 13-question FAQ matched to FAQPage schema, six related collection cards, a new `cross.css`, and a 2026-12-19 sitemap lastmod; updated the Cool Symbols hub card and added a Cross card to Plus Minus Symbol.
- Rebuilt `/discord-symbols/` as a 50-symbol Discord field guide with five numbered copy groups, ten ready-to-paste name examples, a CSS-only Discord profile card preview, field-rule, 32-character budget, text-vs-emoji rendering, paste-step and six-fix tables, a 50-row Unicode/HTML/CSS code table with sticky headers and first column, a 15-question FAQ matched to FAQPage schema, six related collection cards, a new `discord.css`, and a 2026-12-19 sitemap lastmod; updated the hub card and added Discord cards to Heart Symbols and Flower Symbols.
- Rebuilt `/type-studio/transparent-text-generator/` as a "Proofing Desk" transparent PNG generator: live canvas workbench with checker/light/dark preview backdrops, eight system font stacks, six style presets (Bold thumbnail, Clean caption, Sticker, Hollow, Photo cutout, Stream glow), solid/gradient/hollow/local-photo fills, outline, shadow/glow, 1x/2x export, PNG download, clipboard copy, validation and Reset; added a 1200x630 `og-transparent-text.png`, `workbench-screenshot.png`, three real example PNGs in `examples/`, six guide articles with tables and troubleshooting, Canva/CapCut/Photoshop/PowerPoint steps, 10 GSC-driven FAQs, WebApplication + BreadcrumbList + HowTo + FAQPage schema, and scoped Proofing Desk styles in `studio.css`; bumped `studio.css`/`studio.js` to `?v=png-desk-1` on all three Type Studio pages and set a 2026-12-19 sitemap lastmod for all three.
- Added contextual in-body links to `/type-studio/transparent-text-generator/` from `/type-studio/fancy-letters/`, `/bold-font-generator/`, `/tiny-text-generator/` and `/gothic-font-generator/` (the `/type-studio/` hub already linked it from its guide), varied anchors, bumped those three sitemap lastmods to 2026-12-19.
- Completed Phase 1 of the keyword-cluster roadmap: published `/cursive-tattoo-font-generator/` (live canvas lettering preview in six system-font styles with size, letter spacing, paper/skin-tone/checker backdrops, 1x/2x transparent PNG download and bold script/serif Unicode copy cards), `/vertical-text-generator/` (stack words, stack letters or rotate 90 degrees, seven styles, size, backdrops, stacked-text copy, transparent PNG), `/tattoo-font-styles/` (answer-first style guide with live phrase preview box, six-style comparison table, 1200x700 specimen sheet, placement/stencil/licensing sections and 8 FAQs), `/type-studio/fancy-letters/a/` (24 verified Unicode A variants) and `/type-studio/fancy-letters/i/` (25 verified Unicode I variants) with per-glyph copy buttons, examples, tables and FAQs; added shared `lettering-tools.css` and `lettering-tools.js`, 1200x630 OG images for all five pages, WebApplication + HowTo + FAQPage + BreadcrumbList schema on tools, Article + FAQPage + BreadcrumbList on the guide, WebPage + FAQPage + BreadcrumbList on letter pages, FancyFonty Editorial bylines, six authoritative sources per page, 16-link tool directory nav and related-link blocks.
- Upgraded `/type-studio/fancy-letters/` with a "By letter" section linking the new A and I pages, linked A and I rows in the A-Z table, added scoped berry letter-page styles and hub cards to `studio.css` plus a `letter-page` copy handler in `studio.js` (both bumped to `?v=letter-1`), added contextual links from the homepage, `/cursive-text-generator/` and `/gothic-font-generator/`, and added the five new URLs to `sitemap.xml` with a 2026-12-21 lastmod.
- Completed Phase 2A of the keyword-cluster roadmap: published three bridge pillar guides — `/fonts-for-signs/` (six sign lettering families, ADA Chapter 703 raised and visual character table, ten OFL Google Fonts, banner and vinyl notes, 8 FAQs, 6 sources), `/fonts-for-headstones-and-engraving/` (sandblasting, laser, hand and bronze methods, serif/sans/script table with free stand-ins, supplier size minimums, VA marker inscription fields, 8 FAQs, 8 sources) and `/fonts-for-number-plates/` (UK 79/50/14 mm measurements from regulation 14 and Table B, Charles Wright legal typeface, GOV.UK 3D and supplier rules, US state DMV and California VC 4463.5, 33 CFR 173.27 vessel numbers, 8 FAQs, 8 sources). Each guide has a live phrase preview box with new system-font `.lt-s-*` stacks, a themed hero, specimen card, inline SVG anatomy diagram, comparison tables, 1200x630 OG card and 1200x700 specimen sheet, `data-lt-theme="signs|stone|plate"` scoped light/dark tokens in `lettering-tools.css?v=2`, Article + BreadcrumbList + FAQPage schema, 16-link tool directory and related links; added three homepage directory entries, a contextual link from `/type-studio/transparent-text-generator/`, fixed the mojibake dashes in the three Phase 1 lettering pages, and grew `sitemap.xml` from 29 to 32 URLs with a 2026-12-21 lastmod.
- Completed Phase 2B of the keyword-cluster roadmap: published four bridge guides with 30-style Type Lab previews - /fonts-for-business-cards/ (serif, sans, script and foil styles, MOO/Fprint/Jukebox/DIN print sizes, hot-foil minimums, 8 FAQs, 8 sources), /fonts-for-jerseys-and-tshirts/ (athletic, collegiate and script styles, FIFA Equipment Regulations 2025 and FIBA 2026 number sizes, Printify print areas, DesignFix method minimums, 8 FAQs, 8 sources), /album-cover-fonts/ (six sleeve directions, 12/10/7-inch jacket and label dimensions from Pixanami, Slappcard and Hellbender, Spotify, Apple Music and Apple Music for Artists artwork specs, 8 FAQs, 8 sources) and /streetwear-fonts/ (heavy block, tech, marker, treatment and graphic directions, T-shirt print placements, method minimums, USPTO ornamental refusal and trademark search basics, OFL licensing, 8 FAQs, 7 sources). Each guide has a themed hero specimen, Type Lab with 5 style groups, 3 preview surfaces, pin-up-to-3 shortlist, live meta (font, free stand-in, best-for, pairing), shuffle, copy recipe, 1200x630 mockup PNG export, transparent-PNG and Unicode CTAs, 6 sections, 3 tables and an inline SVG diagram, FAQ HTML matched to FAQPage schema, Article + BreadcrumbList + FAQPage JSON-LD, 1200x630 OG card and 1200x700 specimen sheet, scoped data-lt-theme light/dark tokens (cards, jersey, vinyl, street) in lettering-tools.css?v=3, and a draft/recipe controller in lettering-tools.js?v=2. Upgraded the preview selects on /fonts-for-signs/, /fonts-for-headstones-and-engraving/, /fonts-for-number-plates/ and /tattoo-font-styles/ from 6 to 24 optgroup styles and bumped the font preview copy to 24 styles; added i-card, i-jersey, i-vinyl and i-street symbols to tool-icons.svg, four homepage directory entries, links from /type-studio/transparent-text-generator/, the signs related list and the tattoo style guide related list, and grew sitemap.xml from 32 to 36 URLs with a 2026-12-22 lastmod.

### Phase 3A — 2026-12-22 (brand/logo + resume/ATS bridges)
- Added `/fonts-for-logos-and-brands/` (Aubergine Atelier theme): 36 typographic logo styles in 6 groups × 6 (wordmark serifs, modern sans, signature scripts, heritage & display, tech & future, character & niche) on 3 identity surfaces (lockup, badge, tag), live Type Lab style branch with clear-space guide toggle, badge monogram swap, 3-pin shortlist, shuffle, copy recipe and 1200×630 mockup PNG; 8 sections, 7 tables, inline SVG diagram, 8 FAQs matched to FAQPage schema, 8 sources, 7 related links, Article + BreadcrumbList + FAQPage JSON-LD, 1200×630 OG card and 1200×700 specimen sheet (`brand-logo-lettering-specimens.png`).
- Added `/best-fonts-for-resume-ats/` (Graphite Proof theme): 30 plain-font presets (10 common fonts × 3 size profiles) in 5 groups, 3 document surfaces (resume, cover letter, email), dedicated `#ats` lab with name/role inputs, copy plain text, copy recipe, ATS font-name check (install heuristic), decorative Unicode scanner with fancy sample, and an 8-point parsing checklist (self-check, not a score); 8 sections, 6 tables, inline SVG diagram, 8 FAQs matched to FAQPage schema, 8 sources, 6 related links, Article + BreadcrumbList + FAQPage JSON-LD, 1200×630 OG card and 1200×700 specimen sheet (`resume-font-specimens.png`).
- Extended `lettering-tools.css?v=4` with scoped data-lt-theme brand/resume light + dark tokens, 36 brand preview stacks, lockup/badge/tag surfaces, identity-board and proof-sheet hero specimens, ATS tool cards/checklist, clear-space guide frame, pointer-fine hover polish with cursor-follow lab spotlight, pointer cursors, mobile width guards and reduced-motion rules; extended `lettering-tools.js?v=3` with logo word span, guides toggle, surface re-render and monogram, plus the separate `#ats` controller and spotlight (existing `#lab` pages unchanged in behaviour). Bumped both asset versions on all 12 lettering pages.
- Added `i-logo` and `i-resume` symbols to tool-icons.svg, two homepage directory entries, links from `/type-studio/transparent-text-generator/` to both guides, related links from the signs, business cards and streetwear guides to the logo guide, and grew sitemap.xml from 36 to 38 URLs (lastmod 2026-12-22).
