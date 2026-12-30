/* Pixel Press controller - page-scoped to /super-mario-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"press-start-2p","name":"Press Start 2P","css":"\"Press Start 2P\"","stack":"\"Press Start 2P\", \"Courier New\", monospace","kind":"pixel","weight":400},{"id":"silkscreen","name":"Silkscreen","css":"\"Silkscreen\"","stack":"\"Silkscreen\", \"Courier New\", monospace","kind":"pixel","weight":700},{"id":"pixelify-sans","name":"Pixelify Sans","css":"\"Pixelify Sans\"","stack":"\"Pixelify Sans\", \"Courier New\", monospace","kind":"pixel","weight":600},{"id":"vt323","name":"VT323","css":"\"VT323\"","stack":"\"VT323\", \"Courier New\", monospace","kind":"pixel","weight":400},{"id":"dotgothic16","name":"DotGothic16","css":"\"DotGothic16\"","stack":"\"DotGothic16\", \"Courier New\", monospace","kind":"pixel","weight":400},{"id":"handjet","name":"Handjet","css":"\"Handjet\"","stack":"\"Handjet\", \"Courier New\", monospace","kind":"pixel","weight":700},{"id":"jersey-15","name":"Jersey 15","css":"\"Jersey 15\"","stack":"\"Jersey 15\", \"Arial Narrow\", sans-serif","kind":"pixel","weight":400},{"id":"titan-one","name":"Titan One","css":"\"Titan One\"","stack":"\"Titan One\", \"Arial Black\", \"Segoe UI\", sans-serif","kind":"cartoon","weight":400},{"id":"luckiest-guy","name":"Luckiest Guy","css":"\"Luckiest Guy\"","stack":"\"Luckiest Guy\", \"Arial Black\", \"Segoe UI\", sans-serif","kind":"cartoon","weight":400},{"id":"lilita-one","name":"Lilita One","css":"\"Lilita One\"","stack":"\"Lilita One\", \"Arial Black\", \"Segoe UI\", sans-serif","kind":"cartoon","weight":400},{"id":"bangers","name":"Bangers","css":"\"Bangers\"","stack":"\"Bangers\", Impact, \"Arial Narrow\", sans-serif","kind":"cartoon","weight":400},{"id":"baloo-2","name":"Baloo 2","css":"\"Baloo 2\"","stack":"\"Baloo 2\", \"Trebuchet MS\", \"Segoe UI\", sans-serif","kind":"cartoon","weight":700}],"LOOKS":[{"id":"manual-paper","name":"Manual Paper","group":"manual-paper","theme":"light","face":"luckiest-guy","bg":"#F2EFE4","panel":"#FBF9F2","bar":"#E7E2D2","ink":"#15171C","dim":"#454A53","accent":"#0E6B6B","accent2":"#B83E14","fill":"#B83E14","outline":"#15171C","shadow":"#0E6B6B"},{"id":"label-cream","name":"Label Cream","group":"manual-paper","theme":"light","face":"luckiest-guy","bg":"#F6EFDD","panel":"#FDF9EF","bar":"#EBE1C8","ink":"#1D1710","dim":"#52463A","accent":"#8A4B12","accent2":"#A23A12","fill":"#A23A12","outline":"#1D1710","shadow":"#8A4B12"},{"id":"cartridge-grey","name":"Cartridge Grey","group":"manual-paper","theme":"light","face":"titan-one","bg":"#E9E8E4","panel":"#F7F6F3","bar":"#DAD8D2","ink":"#17191C","dim":"#4A4E55","accent":"#1F5A8A","accent2":"#B23A1C","fill":"#B23A1C","outline":"#17191C","shadow":"#1F5A8A"},{"id":"dust-sleeve","name":"Dust Sleeve","group":"manual-paper","theme":"light","face":"bangers","bg":"#EDEAE0","panel":"#FAF8F1","bar":"#E0DCD0","ink":"#1A1813","dim":"#4F4B42","accent":"#3F6B2E","accent2":"#9C3B12","fill":"#9C3B12","outline":"#1A1813","shadow":"#3F6B2E"},{"id":"box-card","name":"Box Card","group":"manual-paper","theme":"light","face":"titan-one","bg":"#F4F0E2","panel":"#FCFAF1","bar":"#E8E2CF","ink":"#16171A","dim":"#484B50","accent":"#1D4E9E","accent2":"#B03A14","fill":"#B03A14","outline":"#16171A","shadow":"#1D4E9E"},{"id":"rental-tag","name":"Rental Tag","group":"manual-paper","theme":"light","face":"lilita-one","bg":"#F6E7C6","panel":"#FCF3DD","bar":"#EAD6A8","ink":"#211A0C","dim":"#5A4A2E","accent":"#7A3A12","accent2":"#1E4D3A","fill":"#9A4A16","outline":"#211A0C","shadow":"#1E4D3A"},{"id":"lcd-olive","name":"LCD Olive","group":"handheld","theme":"light","face":"pixelify-sans","bg":"#D6D8B8","panel":"#E6E8CE","bar":"#C3C6A0","ink":"#1B2016","dim":"#454C37","accent":"#2F5A2E","accent2":"#7A3B12","fill":"#8E4A1A","outline":"#1B2016","shadow":"#7A3B12"},{"id":"pocket-grey","name":"Pocket Grey","group":"handheld","theme":"light","face":"press-start-2p","bg":"#D9DAD6","panel":"#E9EAE6","bar":"#C6C8C2","ink":"#191B1D","dim":"#44494D","accent":"#2C4C6E","accent2":"#933A18","fill":"#933A18","outline":"#191B1D","shadow":"#2C4C6E"},{"id":"dot-matrix","name":"Dot Matrix","group":"handheld","theme":"light","face":"dotgothic16","bg":"#CDD3C6","panel":"#DEE3D7","bar":"#B8C0AF","ink":"#151A13","dim":"#3F483B","accent":"#1F5A44","accent2":"#8A3A12","fill":"#93411A","outline":"#151A13","shadow":"#1F5A44"},{"id":"sunlight-lcd","name":"Sunlight LCD","group":"handheld","theme":"light","face":"silkscreen","bg":"#E4E2C4","panel":"#F1EFD8","bar":"#D2CFA8","ink":"#1D1C0F","dim":"#4A4833","accent":"#2E5A4A","accent2":"#8F3D12","fill":"#A04812","outline":"#1D1C0F","shadow":"#2E5A4A"},{"id":"contrast-dial","name":"Contrast Dial","group":"handheld","theme":"light","face":"pixelify-sans","bg":"#E8E9E4","panel":"#F5F6F2","bar":"#D6D8D0","ink":"#16181A","dim":"#43474C","accent":"#1E4E79","accent2":"#9E3A14","fill":"#9E3A14","outline":"#16181A","shadow":"#1E4E79"},{"id":"battery-low","name":"Battery Low","group":"handheld","theme":"light","face":"jersey-15","bg":"#EFE9C9","panel":"#F9F4DC","bar":"#E0D7A8","ink":"#1E1B08","dim":"#4E4826","accent":"#7A4B00","accent2":"#A03A12","fill":"#A03A12","outline":"#1E1B08","shadow":"#7A4B00"},{"id":"ticket-yellow","name":"Ticket Yellow","group":"arcade-tokens","theme":"light","face":"lilita-one","bg":"#FBF1C9","panel":"#FFF9E3","bar":"#F2E1A2","ink":"#221B08","dim":"#5A4C25","accent":"#1D5A8A","accent2":"#B23A14","fill":"#B23A14","outline":"#221B08","shadow":"#1D5A8A"},{"id":"token-brass","name":"Token Brass","group":"arcade-tokens","theme":"light","face":"bangers","bg":"#F3E6C8","panel":"#FBF3DF","bar":"#E6D2A4","ink":"#20180B","dim":"#57472D","accent":"#1E4E79","accent2":"#8F3A12","fill":"#A04512","outline":"#20180B","shadow":"#1E4E79"},{"id":"marquee-white","name":"Marquee White","group":"arcade-tokens","theme":"light","face":"titan-one","bg":"#F8F8F5","panel":"#FFFFFF","bar":"#E8E9E5","ink":"#14161A","dim":"#474C54","accent":"#B02E1B","accent2":"#1D46C8","fill":"#B02E1B","outline":"#14161A","shadow":"#1D46C8"},{"id":"combo-orange","name":"Combo Orange","group":"arcade-tokens","theme":"light","face":"bangers","bg":"#FCEEDF","panel":"#FFF8EF","bar":"#F3DCC4","ink":"#241509","dim":"#5C4630","accent":"#A63A0C","accent2":"#1F4E79","fill":"#A63A0C","outline":"#241509","shadow":"#1F4E79"},{"id":"credit-green","name":"Credit Green","group":"arcade-tokens","theme":"light","face":"lilita-one","bg":"#E8F4E6","panel":"#F6FBF4","bar":"#D3E8D0","ink":"#10200F","dim":"#3D543B","accent":"#1F6A3C","accent2":"#A3361A","fill":"#1F6A3C","outline":"#10200F","shadow":"#A3361A"},{"id":"attract-blue","name":"Attract Blue","group":"arcade-tokens","theme":"light","face":"baloo-2","bg":"#E6F0FB","panel":"#F5FAFF","bar":"#CFE1F5","ink":"#0E1A2B","dim":"#3A4E66","accent":"#1D4E9E","accent2":"#A63A14","fill":"#1D4E9E","outline":"#070F1A","shadow":"#A63A14"},{"id":"sky-plate","name":"Sky Plate","group":"box-art","theme":"light","face":"bangers","bg":"#E9F3F8","panel":"#F6FBFD","bar":"#D2E5EF","ink":"#101B22","dim":"#3D4F5A","accent":"#0E5C86","accent2":"#B03A14","fill":"#B03A14","outline":"#101B22","shadow":"#0E5C86"},{"id":"mint-card","name":"Mint Card","group":"box-art","theme":"light","face":"lilita-one","bg":"#E7F4EC","panel":"#F5FBF7","bar":"#D0E7D9","ink":"#0F1F17","dim":"#3C5447","accent":"#15614A","accent2":"#A83A14","fill":"#A83A14","outline":"#0F1F17","shadow":"#15614A"},{"id":"apricot-label","name":"Apricot Label","group":"box-art","theme":"light","face":"baloo-2","bg":"#FBEEE2","panel":"#FFF8F1","bar":"#F2DAC5","ink":"#24160C","dim":"#5C4635","accent":"#8F4312","accent2":"#1E4D6E","fill":"#8F4312","outline":"#24160C","shadow":"#1E4D6E"},{"id":"slate-cover","name":"Slate Cover","group":"box-art","theme":"light","face":"luckiest-guy","bg":"#E8EAEE","panel":"#F6F7F9","bar":"#D3D7DD","ink":"#14171D","dim":"#434952","accent":"#2C4C8C","accent2":"#A63A14","fill":"#35599E","outline":"#14171D","shadow":"#A63A14"},{"id":"icy-manual","name":"Icy Manual","group":"box-art","theme":"light","face":"baloo-2","bg":"#EEF5F6","panel":"#F9FCFC","bar":"#DBE8E9","ink":"#111C1E","dim":"#3F5154","accent":"#0C5C66","accent2":"#A63A16","fill":"#A63A16","outline":"#111C1E","shadow":"#0C5C66"},{"id":"lemon-insert","name":"Lemon Insert","group":"box-art","theme":"light","face":"titan-one","bg":"#FAF4D6","panel":"#FFFBE9","bar":"#F0E4B8","ink":"#211C08","dim":"#584D27","accent":"#1F5A44","accent2":"#9A3E12","fill":"#9A3E12","outline":"#211C08","shadow":"#1F5A44"},{"id":"crt-night","name":"CRT Night","group":"crt-night","theme":"dark","face":"press-start-2p","bg":"#0B0E16","panel":"#131826","bar":"#1B2233","ink":"#F4F1E7","dim":"#B6BCCB","accent":"#7CC4FF","accent2":"#FFB454","fill":"#F4F1E7","outline":"#06080D","shadow":"#7CC4FF"},{"id":"amber-tube","name":"Amber Tube","group":"crt-night","theme":"dark","face":"press-start-2p","bg":"#140F08","panel":"#20180D","bar":"#2C2113","ink":"#FCEFD8","dim":"#D3BC98","accent":"#FFB454","accent2":"#7CC4FF","fill":"#FFB454","outline":"#0A0703","shadow":"#FF8A4C"},{"id":"scanline-blue","name":"Scanline Blue","group":"crt-night","theme":"dark","face":"silkscreen","bg":"#08111F","panel":"#101D33","bar":"#172947","ink":"#EAF3FF","dim":"#A6B9D9","accent":"#6FB4FF","accent2":"#FFC266","fill":"#EAF3FF","outline":"#050A13","shadow":"#6FB4FF"},{"id":"violet-tube","name":"Violet Tube","group":"crt-night","theme":"dark","face":"jersey-15","bg":"#120B1E","panel":"#1C1230","bar":"#281A44","ink":"#F3ECFF","dim":"#B9ABD9","accent":"#B48CFF","accent2":"#FFB454","fill":"#F3ECFF","outline":"#090512","shadow":"#B48CFF"},{"id":"terminal-grey","name":"Terminal Grey","group":"crt-night","theme":"dark","face":"vt323","bg":"#111316","panel":"#1A1D21","bar":"#25292E","ink":"#F0F2F4","dim":"#AEB5BC","accent":"#8FD1C4","accent2":"#FFB454","fill":"#F0F2F4","outline":"#070809","shadow":"#8FD1C4"},{"id":"warm-tube","name":"Warm Tube","group":"crt-night","theme":"dark","face":"dotgothic16","bg":"#16100E","panel":"#221916","bar":"#2F221D","ink":"#FBEEE6","dim":"#CFB3A6","accent":"#FFA37A","accent2":"#8FD1C4","fill":"#FBEEE6","outline":"#0A0605","shadow":"#FFA37A"},{"id":"cabinet-black","name":"Cabinet Black","group":"arcade-dark","theme":"dark","face":"titan-one","bg":"#0C0C0F","panel":"#16161B","bar":"#222229","ink":"#F4F4F6","dim":"#B4B5BE","accent":"#FF6B5A","accent2":"#FFC857","fill":"#FFC857","outline":"#050506","shadow":"#FF6B5A"},{"id":"neon-marquee","name":"Neon Marquee","group":"arcade-dark","theme":"dark","face":"titan-one","bg":"#0C0A18","panel":"#171233","bar":"#221B49","ink":"#F5F1FF","dim":"#B9B0DC","accent":"#FF5FA2","accent2":"#5BE7FF","fill":"#5BE7FF","outline":"#05040C","shadow":"#FF5FA2"},{"id":"coin-slot","name":"Coin Slot","group":"arcade-dark","theme":"dark","face":"silkscreen","bg":"#141008","panel":"#1F180D","bar":"#2C2314","ink":"#FBF1DC","dim":"#CDB991","accent":"#E8B33A","accent2":"#8FD1C4","fill":"#E8B33A","outline":"#090703","shadow":"#B07A14"},{"id":"joystick-red","name":"Joystick Red","group":"arcade-dark","theme":"dark","face":"lilita-one","bg":"#170B0B","panel":"#241110","bar":"#311917","ink":"#FDECEA","dim":"#D4A9A4","accent":"#FF7A6B","accent2":"#FFC266","fill":"#FF7A6B","outline":"#0B0505","shadow":"#B83A2A"},{"id":"high-score-gold","name":"High Score Gold","group":"arcade-dark","theme":"dark","face":"luckiest-guy","bg":"#101007","panel":"#1B1A0D","bar":"#282614","ink":"#FBF7DE","dim":"#C9BF95","accent":"#FFD24A","accent2":"#7CC4FF","fill":"#FFD24A","outline":"#070703","shadow":"#B8861A"},{"id":"night-token","name":"Night Token","group":"arcade-dark","theme":"dark","face":"baloo-2","bg":"#0A1114","panel":"#111C21","bar":"#182A31","ink":"#EAF6F8","dim":"#A4BDC4","accent":"#5FE0C2","accent2":"#FFB454","fill":"#EAF6F8","outline":"#050809","shadow":"#5FE0C2"}],"FINISHES":[{"id":"flat","name":"Clean Fill","note":"Solid fill, no stroke or shadow."},{"id":"outline","name":"Ink Outline","note":"2px ink stroke around the fill."},{"id":"drop","name":"Hard Drop","note":"Solid offset drop shadow in the palette shadow colour."},{"id":"block","name":"3D Block","note":"Ink outline plus a stepped 8px block shadow."}],"MODES":[{"id":"logo","name":"Logo","note":"Centered display text, wrapped to the card."},{"id":"stack","name":"Stack","note":"Each word on its own centered line."},{"id":"hud","name":"HUD","note":"Left aligned uppercase text under a rule."}],"FRAMES":[{"id":"bare","name":"Bare Sheet","note":"No frame marks: text on the palette."},{"id":"cartridge","name":"Cartridge Label","note":"Rounded label border with a top notch."},{"id":"marquee","name":"Arcade Marquee","note":"Bulb strip along the top edge."},{"id":"block","name":"Block Border","note":"Stepped tile corners on the card."}],"SIZES":[40,64,96],"SAMPLES":["SUPER PIXEL","PRESS START","HIGH SCORE","PLAYER ONE"],"PRESET_GROUPS":[{"id":"logo-classics","name":"Logo Classics","blurb":"Eight cartoon display looks for a game-logo title: outline, hard drop and 3D block on paper stocks."},{"id":"hud-8bit","name":"8-Bit HUD","blurb":"Eight pixel HUD looks with score-row spacing, dark tubes and handheld LCD screens."},{"id":"quest-16","name":"16-Bit Quest","blurb":"Eight pixel logos from dot-matrix grey to amber tubes and tall terminal type."},{"id":"arcade-marquee","name":"Arcade Marquee","blurb":"Eight big marquee titles on dark cabinet palettes with block shadows and bulb frames."},{"id":"crt-night","name":"CRT Night","blurb":"Eight dark tube titles in amber, blue, violet, grey and warm phosphor-style palettes."},{"id":"sticker-print","name":"Sticker & Print","blurb":"Eight light sticker and print looks with clean fills, ink outlines and tile borders."}],"PRESETS":[{"id":"manual-logo","group":"logo-classics","name":"Manual Logo","face":"luckiest-guy","look":"manual-paper","finish":"outline","frame":"cartridge","mode":"logo","size":64},{"id":"stage-banner","group":"logo-classics","name":"Stage Banner","face":"titan-one","look":"manual-paper","finish":"block","frame":"bare","mode":"logo","size":64},{"id":"badge-bounce","group":"logo-classics","name":"Badge Bounce","face":"luckiest-guy","look":"label-cream","finish":"drop","frame":"block","mode":"logo","size":64},{"id":"comic-pop","group":"logo-classics","name":"Comic Pop","face":"bangers","look":"box-card","finish":"outline","frame":"cartridge","mode":"logo","size":64},{"id":"round-label","group":"logo-classics","name":"Round Label","face":"baloo-2","look":"apricot-label","finish":"outline","frame":"cartridge","mode":"logo","size":64},{"id":"heavy-arcade","group":"logo-classics","name":"Heavy Arcade","face":"lilita-one","look":"ticket-yellow","finish":"block","frame":"cartridge","mode":"logo","size":64},{"id":"retro-print","group":"logo-classics","name":"Retro Print","face":"luckiest-guy","look":"label-cream","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"sticker-cut","group":"logo-classics","name":"Sticker Cut","face":"titan-one","look":"manual-paper","finish":"drop","frame":"block","mode":"logo","size":96},{"id":"crt-hud","group":"hud-8bit","name":"CRT HUD","face":"press-start-2p","look":"crt-night","finish":"outline","frame":"bare","mode":"hud","size":40},{"id":"amber-score","group":"hud-8bit","name":"Amber Score","face":"press-start-2p","look":"amber-tube","finish":"drop","frame":"marquee","mode":"hud","size":40},{"id":"neon-hud","group":"hud-8bit","name":"Neon HUD","face":"silkscreen","look":"neon-marquee","finish":"outline","frame":"bare","mode":"hud","size":40},{"id":"cabinet-hud","group":"hud-8bit","name":"Cabinet HUD","face":"pixelify-sans","look":"cabinet-black","finish":"flat","frame":"bare","mode":"hud","size":40},{"id":"handheld-hud","group":"hud-8bit","name":"Handheld HUD","face":"press-start-2p","look":"lcd-olive","finish":"flat","frame":"cartridge","mode":"hud","size":40},{"id":"coin-hud","group":"hud-8bit","name":"Coin HUD","face":"silkscreen","look":"coin-slot","finish":"block","frame":"marquee","mode":"hud","size":40},{"id":"terminal-hud","group":"hud-8bit","name":"Terminal HUD","face":"vt323","look":"terminal-grey","finish":"outline","frame":"bare","mode":"hud","size":64},{"id":"joystick-hud","group":"hud-8bit","name":"Joystick HUD","face":"pixelify-sans","look":"joystick-red","finish":"outline","frame":"bare","mode":"hud","size":64},{"id":"quest-logo","group":"quest-16","name":"Quest Logo","face":"press-start-2p","look":"crt-night","finish":"block","frame":"block","mode":"logo","size":64},{"id":"lcd-logo","group":"quest-16","name":"LCD Logo","face":"pixelify-sans","look":"lcd-olive","finish":"outline","frame":"cartridge","mode":"logo","size":64},{"id":"dot-matrix-quest","group":"quest-16","name":"Dot Matrix","face":"dotgothic16","look":"dot-matrix","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"jersey-score","group":"quest-16","name":"Jersey Score","face":"jersey-15","look":"crt-night","finish":"outline","frame":"marquee","mode":"logo","size":64},{"id":"handjet-pop","group":"quest-16","name":"Handjet Pop","face":"handjet","look":"combo-orange","finish":"block","frame":"block","mode":"logo","size":64},{"id":"terminal-tall","group":"quest-16","name":"Terminal Tall","face":"vt323","look":"terminal-grey","finish":"flat","frame":"bare","mode":"logo","size":96},{"id":"pixel-sunset","group":"quest-16","name":"Pixel Sunset","face":"pixelify-sans","look":"warm-tube","finish":"drop","frame":"bare","mode":"logo","size":64},{"id":"silkscreen-clean","group":"quest-16","name":"Silkscreen Clean","face":"silkscreen","look":"scanline-blue","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"midnight-marquee","group":"arcade-marquee","name":"Midnight Marquee","face":"titan-one","look":"neon-marquee","finish":"block","frame":"marquee","mode":"logo","size":96},{"id":"high-score","group":"arcade-marquee","name":"High Score","face":"luckiest-guy","look":"high-score-gold","finish":"outline","frame":"marquee","mode":"logo","size":64},{"id":"cabinet-king","group":"arcade-marquee","name":"Cabinet King","face":"bangers","look":"cabinet-black","finish":"drop","frame":"marquee","mode":"logo","size":64},{"id":"joystick-jam","group":"arcade-marquee","name":"Joystick Jam","face":"lilita-one","look":"joystick-red","finish":"block","frame":"marquee","mode":"logo","size":64},{"id":"token-title","group":"arcade-marquee","name":"Token Title","face":"baloo-2","look":"night-token","finish":"outline","frame":"marquee","mode":"logo","size":64},{"id":"amber-arcade","group":"arcade-marquee","name":"Amber Arcade","face":"titan-one","look":"amber-tube","finish":"drop","frame":"marquee","mode":"logo","size":64},{"id":"violet-marquee","group":"arcade-marquee","name":"Violet Marquee","face":"luckiest-guy","look":"violet-tube","finish":"outline","frame":"marquee","mode":"logo","size":64},{"id":"steel-marquee","group":"arcade-marquee","name":"Steel Marquee","face":"bangers","look":"terminal-grey","finish":"block","frame":"marquee","mode":"logo","size":64},{"id":"crt-title","group":"crt-night","name":"CRT Title","face":"press-start-2p","look":"crt-night","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"scan-title","group":"crt-night","name":"Scan Title","face":"silkscreen","look":"scanline-blue","finish":"drop","frame":"bare","mode":"logo","size":64},{"id":"amber-title","group":"crt-night","name":"Amber Title","face":"pixelify-sans","look":"amber-tube","finish":"outline","frame":"bare","mode":"logo","size":64},{"id":"violet-title","group":"crt-night","name":"Violet Title","face":"jersey-15","look":"violet-tube","finish":"block","frame":"bare","mode":"logo","size":64},{"id":"warm-title","group":"crt-night","name":"Warm Title","face":"dotgothic16","look":"warm-tube","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"terminal-title","group":"crt-night","name":"Terminal Title","face":"vt323","look":"terminal-grey","finish":"block","frame":"bare","mode":"logo","size":96},{"id":"cabinet-title","group":"crt-night","name":"Cabinet Title","face":"handjet","look":"cabinet-black","finish":"outline","frame":"bare","mode":"logo","size":64},{"id":"neon-title","group":"crt-night","name":"Neon Title","face":"pixelify-sans","look":"neon-marquee","finish":"drop","frame":"bare","mode":"logo","size":64},{"id":"paper-flat","group":"sticker-print","name":"Paper Flat","face":"titan-one","look":"manual-paper","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"label-sticker","group":"sticker-print","name":"Label Sticker","face":"luckiest-guy","look":"label-cream","finish":"outline","frame":"block","mode":"logo","size":64},{"id":"sky-sticker","group":"sticker-print","name":"Sky Sticker","face":"bangers","look":"sky-plate","finish":"drop","frame":"block","mode":"logo","size":64},{"id":"mint-card","group":"sticker-print","name":"Mint Card","face":"lilita-one","look":"mint-card","finish":"outline","frame":"cartridge","mode":"logo","size":64},{"id":"icy-type","group":"sticker-print","name":"Icy Type","face":"baloo-2","look":"icy-manual","finish":"flat","frame":"bare","mode":"logo","size":64},{"id":"lemon-drop","group":"sticker-print","name":"Lemon Drop","face":"titan-one","look":"lemon-insert","finish":"drop","frame":"block","mode":"logo","size":64},{"id":"slate-stamp","group":"sticker-print","name":"Slate Stamp","face":"luckiest-guy","look":"slate-cover","finish":"block","frame":"block","mode":"logo","size":64},{"id":"apricot-stack","group":"sticker-print","name":"Apricot Stack","face":"pixelify-sans","look":"apricot-label","finish":"outline","frame":"cartridge","mode":"stack","size":64}],"DEFAULT_STATE":{"text":"SUPER PIXEL","face":"luckiest-guy","look":"manual-paper","finish":"outline","frame":"bare","mode":"logo","size":64}};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FINISHES = DATA.FINISHES, MODES = DATA.MODES, FRAMES = DATA.FRAMES;
  var SIZES = DATA.SIZES, SAMPLES = DATA.SAMPLES, PRESET_GROUPS = DATA.PRESET_GROUPS, PRESETS = DATA.PRESETS;
  var KEY_STATE = 'ff-mario-state', KEY_PINS = 'ff-mario-pins', KEY_THEME = 'ff-mario-theme';
  var MAX_TEXT = 200, MAX_PINS = 3;
  var DEFAULT_STATE = { text: 'SUPER PIXEL', face: 'luckiest-guy', look: 'manual-paper', finish: 'outline', frame: 'bare', mode: 'logo', size: 64 };
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function has(obj, key) { return typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key); }
  function mapById(list) { var m = {}; list.forEach(function (x) { m[x.id] = x; }); return m; }
  var FACE_MAP = mapById(FACES), LOOK_MAP = mapById(LOOKS), FINISH_MAP = mapById(FINISHES), MODE_MAP = mapById(MODES), FRAME_MAP = mapById(FRAMES), PRESET_MAP = mapById(PRESETS);

  function safeGet(key) {
    try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }
  function cleanText(value) { return String(value).replace(/\r\n?/g, '\n').slice(0, MAX_TEXT); }

  function sanitizeState(raw) {
    var s = { text: DEFAULT_STATE.text, face: DEFAULT_STATE.face, look: DEFAULT_STATE.look, finish: DEFAULT_STATE.finish, frame: DEFAULT_STATE.frame, mode: DEFAULT_STATE.mode, size: DEFAULT_STATE.size };
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      if (typeof raw.text === 'string') s.text = cleanText(raw.text);
      if (has(FACE_MAP, raw.face)) s.face = raw.face;
      if (has(LOOK_MAP, raw.look)) s.look = raw.look;
      if (has(FINISH_MAP, raw.finish)) s.finish = raw.finish;
      if (has(FRAME_MAP, raw.frame)) s.frame = raw.frame;
      if (has(MODE_MAP, raw.mode)) s.mode = raw.mode;
      if (SIZES.indexOf(Number(raw.size)) >= 0) s.size = Number(raw.size);
    }
    return s;
  }
  function sanitizePins(raw) {
    if (!Array.isArray(raw)) return [];
    var out = [];
    for (var i = 0; i < raw.length && out.length < MAX_PINS; i++) {
      var p = raw[i];
      if (!p || typeof p !== 'object' || Array.isArray(p)) continue;
      var s = sanitizeState(p);
      out.push({ text: s.text, face: s.face, look: s.look, finish: s.finish, frame: s.frame, mode: s.mode, size: s.size });
    }
    return out;
  }
  function stackText(text) {
    var words = String(text).trim().split(/\s+/).filter(Boolean);
    return words.length ? words.join('\n') : String(text);
  }

  var state = sanitizeState(safeGet(KEY_STATE));
  var pins = sanitizePins(safeGet(KEY_PINS));
  var toastTimer = 0;

  function toast(message) {
    var el = $('[data-px-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme: light Cartridge Manual is the default, dark CRT Night is the toggle. */
  var themeBtn = $('[data-px-theme]');
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? 'Switch to Cartridge Manual light theme' : 'Switch to CRT Night dark theme');
      var label = $('[data-px-theme-label]', themeBtn);
      if (label) label.textContent = dark ? 'Cartridge light' : 'CRT Night';
    }
    var meta = document.getElementById('px-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#0B0E16' : '#F2EFE4');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#px-stage'), logoEl = $('#px-logo'), stackEl = $('#px-stack'), hudEl = $('#px-hud');
  var stageMeta = $('#px-stage-meta'), chromeTitle = $('#px-chrome-title'), chromeTag = $('#px-chrome-tag');
  var textArea = $('#px-text'), countEl = $('#px-count');
  var faceSel = $('#px-face'), lookSel = $('#px-look');
  var pinGrid = $('#px-pin-grid'), pinCount = $('#px-pin-count');
  var transparentBox = $('#px-transparent');
  var presetRoot = $('#px-presets');

  function currentFace() { return FACE_MAP[state.face]; }
  function currentLook() { return LOOK_MAP[state.look]; }
  function currentFinish() { return FINISH_MAP[state.finish]; }
  function currentFrame() { return FRAME_MAP[state.frame]; }
  function currentMode() { return MODE_MAP[state.mode]; }
  function saveState() { safeSet(KEY_STATE, JSON.stringify(state)); }
  function savePins() { safeSet(KEY_PINS, JSON.stringify(pins)); }

  function render() {
    var face = currentFace(), look = currentLook(), finish = currentFinish(), frame = currentFrame(), mode = currentMode();
    if (!stage) return;
    stage.dataset.look = look.id;
    stage.dataset.finish = finish.id;
    stage.dataset.frame = frame.id;
    stage.dataset.mode = mode.id;
    stage.dataset.face = face.id;
    stage.style.setProperty('--px-face', face.stack);
    stage.style.setProperty('--px-face-weight', String(face.weight));
    stage.style.setProperty('--px-face-size', state.size + 'px');
    if (logoEl) logoEl.textContent = state.text;
    if (hudEl) hudEl.textContent = state.text;
    if (stackEl) stackEl.textContent = stackText(state.text);
    if (chromeTitle) chromeTitle.textContent = face.name + ' / ' + look.name;
    if (chromeTag) chromeTag.textContent = state.size + 'px · ' + finish.name;
    if (stageMeta) {
      var metaText = face.name + ' · ' + finish.name + ' · ' + state.size + 'px · ' + look.name + ' · ' + frame.name + ' · ' + mode.name;
      if (stageMeta.textContent !== metaText) stageMeta.textContent = metaText;
    }
    if (countEl) countEl.textContent = state.text.length + ' / ' + MAX_TEXT;
    if (textArea && textArea.value !== state.text) textArea.value = state.text;
    if (faceSel && faceSel.value !== state.face) faceSel.value = state.face;
    if (lookSel && lookSel.value !== state.look) lookSel.value = state.look;
    $$('[data-finish-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.finishOpt === state.finish)); });
    $$('[data-mode-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.modeOpt === state.mode)); });
    $$('[data-frame-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.frameOpt === state.frame)); });
    $$('[data-size-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.sizeOpt) === state.size)); });
  }

  function setState(patch, opts) {
    state = sanitizeState(Object.assign({}, state, patch));
    saveState();
    render();
    if (opts && opts.toast) toast(opts.toast);
  }

  function scrollToStage() {
    if (!stage) return;
    stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  /* Compare tray */
  function renderPins() {
    if (!pinGrid) return;
    if (pinCount) pinCount.textContent = pins.length + ' / ' + MAX_PINS;
    pinGrid.textContent = '';
    if (!pins.length) {
      var empty = document.createElement('p');
      empty.className = 'px-pin-empty';
      empty.textContent = 'No pins yet. Set up the Pixel Press above and choose "Pin current". Up to three proofs sit side by side here so you can compare faces, finishes, palettes, layouts and sizes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], finish = FINISH_MAP[pin.finish], frame = FRAME_MAP[pin.frame], mode = MODE_MAP[pin.mode];
      var card = document.createElement('article');
      card.className = 'px-pin';
      card.dataset.look = look.id;
      card.dataset.finish = finish.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'px-pin-screen';
      pinScreen.style.setProperty('--px-pin-face', face.stack);
      pinScreen.style.setProperty('--px-pin-weight', String(face.weight));
      pinScreen.style.setProperty('--px-pin-size', Math.min(pin.size, 48) + 'px');
      var text = document.createElement('p');
      text.className = 'px-pin-text px-art' + (pin.mode === 'hud' ? ' is-hud' : '');
      text.textContent = pin.mode === 'stack' ? stackText(pin.text || '(empty text)') : (pin.text || '(empty text)');
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'px-pin-body';
      var title = document.createElement('p');
      title.className = 'px-pin-title';
      title.textContent = face.name + ' · ' + finish.name;
      var sub = document.createElement('p');
      sub.className = 'px-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + mode.name + ' · ' + pin.size + 'px';
      var actions = document.createElement('div');
      actions.className = 'px-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'px-pin-btn';
      loadBtn.textContent = 'Load';
      loadBtn.setAttribute('aria-label', 'Load pin ' + (index + 1) + ' into the Pixel Press');
      loadBtn.addEventListener('click', function () {
        state = sanitizeState({ text: pin.text, face: pin.face, look: pin.look, finish: pin.finish, frame: pin.frame, mode: pin.mode, size: pin.size });
        saveState();
        render();
        toast('Pin ' + (index + 1) + ' loaded into the Pixel Press.');
        scrollToStage();
      });
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'px-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        var btns = pinGrid ? pinGrid.querySelectorAll('.px-pin-btn') : [];
        var next = btns.length ? btns[Math.min(index * 2, btns.length - 1)] : $('[data-pin-current]');
        if (next && next.focus) next.focus({ preventScroll: true });
      });
      actions.appendChild(loadBtn);
      actions.appendChild(removeBtn);
      body.appendChild(title);
      body.appendChild(sub);
      body.appendChild(actions);
      card.appendChild(pinScreen);
      card.appendChild(body);
      pinGrid.appendChild(card);
    });
  }

  function pinCurrent() {
    if (pins.length >= MAX_PINS) { toast('Compare tray is full (3 / 3). Remove one pin first.'); return; }
    var snapshot = { text: state.text, face: state.face, look: state.look, finish: state.finish, frame: state.frame, mode: state.mode, size: state.size };
    for (var i = 0; i < pins.length; i++) {
      var p = pins[i];
      if (p.text === snapshot.text && p.face === snapshot.face && p.look === snapshot.look && p.finish === snapshot.finish && p.frame === snapshot.frame && p.mode === snapshot.mode && p.size === snapshot.size) {
        toast('That exact setup is already pinned.'); return;
      }
    }
    pins.push(snapshot);
    savePins();
    renderPins();
    toast('Pinned. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
  }

  /* 48 one-click styles (JS-rendered so the raw HTML stays lean) */
  function renderPresets() {
    if (!presetRoot) return;
    presetRoot.textContent = '';
    var sampleText = 'SUPER PIXEL';
    PRESET_GROUPS.forEach(function (group, gi) {
      var wrap = document.createElement('div');
      wrap.className = 'px-preset-group';
      wrap.dataset.presetGroup = group.id;
      var head = document.createElement('div');
      head.className = 'px-preset-group-head';
      var h3 = document.createElement('h3');
      var num = document.createElement('span');
      num.textContent = String(gi + 1).padStart(2, '0');
      h3.appendChild(num);
      h3.appendChild(document.createTextNode(group.name));
      var gp = document.createElement('p');
      gp.textContent = group.blurb;
      head.appendChild(h3);
      head.appendChild(gp);
      wrap.appendChild(head);
      var grid = document.createElement('div');
      grid.className = 'px-preset-grid';
      PRESETS.filter(function (p) { return p.group === group.id; }).forEach(function (p) {
        var face = FACE_MAP[p.face], look = LOOK_MAP[p.look], finish = FINISH_MAP[p.finish], mode = MODE_MAP[p.mode], frame = FRAME_MAP[p.frame];
        var card = document.createElement('article');
        card.className = 'px-preset';
        card.dataset.look = look.id;
        card.dataset.finish = finish.id;
        var screen = document.createElement('div');
        screen.className = 'px-preset-screen';
        screen.style.setProperty('--px-preset-face', face.stack);
        screen.style.setProperty('--px-preset-weight', String(face.weight));
        var sample = document.createElement('p');
        sample.className = 'px-preset-sample px-art' + (p.mode === 'stack' ? ' is-stack' : p.mode === 'hud' ? ' is-hud' : '');
        sample.textContent = p.mode === 'stack' ? stackText(sampleText) : sampleText;
        screen.appendChild(sample);
        var body = document.createElement('div');
        body.className = 'px-preset-body';
        var name = document.createElement('p');
        name.className = 'px-preset-name';
        name.textContent = p.name;
        var meta = document.createElement('p');
        meta.className = 'px-preset-meta';
        meta.textContent = face.name + ' · ' + look.name + ' · ' + finish.name + ' · ' + mode.name + ' · ' + p.size + 'px';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'px-btn';
        btn.dataset.presetApply = p.id;
        btn.textContent = 'Try this style';
        btn.setAttribute('aria-label', 'Try the ' + p.name + ' style in the Pixel Press');
        body.appendChild(name);
        body.appendChild(meta);
        body.appendChild(btn);
        card.appendChild(screen);
        card.appendChild(body);
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      presetRoot.appendChild(wrap);
    });
  }

  /* ---------- Clipboard ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, okMessage) {
    var fallback = function () {
      if (legacyCopy(text)) toast(okMessage);
      else toast('Copy was blocked by the browser. Select the text in the box and copy it manually.');
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMessage); }, fallback);
    } else {
      fallback();
    }
  }

  function cssFor(face, look, finish) {
    var out = 'font-family: ' + face.stack + ';\nfont-weight: ' + face.weight + ';\ncolor: ' + look.fill + ';';
    if (finish.id === 'outline') {
      out += '\n-webkit-text-stroke: 2px ' + look.outline + ';\npaint-order: stroke fill;';
    } else if (finish.id === 'drop') {
      out += '\ntext-shadow: 0.07em 0.07em 0 ' + look.shadow + ';';
    } else if (finish.id === 'block') {
      out += '\n-webkit-text-stroke: 2px ' + look.outline + ';\npaint-order: stroke fill;';
      var sh = [];
      for (var i = 1; i <= 8; i++) sh.push(i + 'px ' + i + 'px 0 ' + look.shadow);
      out += '\ntext-shadow: ' + sh.join(', ') + ';';
    }
    return out;
  }

  /* ---------- PNG export (2x, palette background or transparent) ---------- */
  var exporting = false;
  var FOOTER = 'fancyfonty.com/super-mario-font/';
  var UI_FONT = '"Space Grotesk", "Segoe UI", Arial, sans-serif';

  function setArtFont(ctx, face, px) {
    ctx.font = face.weight + ' ' + px + 'px ' + face.css + ', sans-serif';
  }
  function setUiFont(ctx, weight, px) {
    ctx.font = weight + ' ' + px + 'px ' + UI_FONT;
  }
  function paintArt(ctx, face, look, finishId, px, text, x, y, o) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    function pass(color, dx, dy, stroke) {
      if (stroke) { ctx.lineWidth = o.strokeW; ctx.strokeStyle = look.outline; ctx.strokeText(text, x + dx, y + dy); }
      ctx.fillStyle = color;
      ctx.fillText(text, x + dx, y + dy);
    }
    setArtFont(ctx, face, px);
    if (finishId === 'flat') {
      pass(look.fill, 0, 0, false);
    } else if (finishId === 'outline') {
      pass(look.fill, 0, 0, true);
    } else if (finishId === 'drop') {
      var off = Math.round(px * 0.07);
      pass(look.shadow, off, off, true);
      pass(look.fill, 0, 0, true);
    } else if (finishId === 'block') {
      for (var i = 8; i >= 1; i--) pass(look.shadow, i * o.step, i * o.step, true);
      pass(look.fill, 0, 0, true);
    }
    ctx.restore();
  }
  function wrapWords(ctx, line, maxWidth) {
    if (!line) return [''];
    if (ctx.measureText(line).width <= maxWidth) return [line];
    var out = [], current = '';
    line.split(' ').forEach(function (word) {
      if (!word) return;
      var candidate = current ? current + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxWidth) { current = candidate; return; }
      if (current) { out.push(current); current = ''; }
      if (ctx.measureText(word).width <= maxWidth) { current = word; return; }
      var piece = '';
      Array.from(word).forEach(function (ch) {
        if (piece && ctx.measureText(piece + ch).width > maxWidth) { out.push(piece); piece = ch; }
        else piece += ch;
      });
      current = piece;
    });
    if (current || !out.length) out.push(current);
    return out;
  }

  function exportPng() {
    if (exporting) return;
    var face = currentFace(), look = currentLook(), finish = currentFinish(), mode = currentMode();
    var btn = $('[data-download-png]');
    var rawText = state.text.replace(/[ \t]+$/gm, '') || 'SUPER PIXEL';
    var transparent = !!(transparentBox && transparentBox.checked);
    var scale = 2, basePx = state.size * scale;
    var pad = Math.max(36, Math.round(basePx * 0.4));
    var captionPx = Math.max(16, Math.round(basePx * 0.22));
    var footerPx = Math.max(15, Math.round(basePx * 0.2));
    var step = Math.max(1, Math.round(basePx / 64));
    var blockOff = finish.id === 'block' ? step * 8 : 0;
    var dropOff = finish.id === 'drop' ? Math.round(basePx * 0.07) : 0;
    var bleed = Math.round(basePx * 0.04) + blockOff + dropOff;
    var measure = document.createElement('canvas').getContext('2d');
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      try {
        var px = mode.id === 'hud' ? Math.min(basePx, 108) : basePx;
        var maxW = Math.round(basePx * 8.5);
        setArtFont(measure, face, px);
        var lines = [];
        if (mode.id === 'stack') {
          rawText.split(/\s+/).filter(Boolean).forEach(function (word) { lines = lines.concat(wrapWords(measure, word, maxW)); });
          if (!lines.length) lines = ['SUPER PIXEL'];
        } else {
          rawText.split('\n').forEach(function (line) { lines = lines.concat(wrapWords(measure, line, maxW)); });
        }
        var truncated = lines.length > 18;
        if (truncated) lines = lines.slice(0, 18);
        var lineH = mode.id === 'stack' ? Math.round(px * 1.02) : Math.round(px * 1.12);
        var extra = mode.id === 'hud' ? 0 : (finish.id === 'block' ? blockOff : dropOff);
        var rowH = lineH + extra;
        var lineW = lines.map(function (l) { return measure.measureText(l).width; });
        var contentW = Math.ceil(Math.max.apply(null, lineW.concat([px * 2])));
        var ruleW = mode.id === 'hud' ? Math.round(basePx * 0.55) : 0;
        var ruleH = mode.id === 'hud' ? 6 : 0;
        var hudGap = mode.id === 'hud' ? Math.round(px * 0.35) : 0;
        var contentH = Math.ceil(lines.length * rowH + ruleH + hudGap);
        var metaText = ('PIXEL PRESS / ' + mode.name + ' / ' + face.name + ' / ' + finish.name + ' / ' + look.name).toUpperCase();
        var tag = face.name + ' / ' + finish.name + ' / ' + look.name + ' / ' + mode.name;
        setUiFont(measure, 600, captionPx); var metaW = measure.measureText(metaText).width;
        setUiFont(measure, 500, footerPx); var footW = measure.measureText(FOOTER).width; var tagW = measure.measureText(tag).width;
        var w, h, contentTop, footTop, ruleTop;
        if (transparent) {
          w = Math.ceil(pad * 2 + contentW + bleed);
          h = Math.ceil(pad * 2 + contentH + bleed);
          contentTop = pad;
        } else {
          w = Math.ceil(pad * 2 + Math.max(contentW + bleed, metaW, footW + 28 + tagW, ruleW));
          var metaRowH = Math.round(captionPx * 1.9);
          ruleTop = pad + metaRowH;
          contentTop = ruleTop + 30;
          var afterContent = contentTop + contentH + 28 + bleed;
          footTop = afterContent;
          h = Math.ceil(afterContent + Math.round(footerPx * 1.6) + Math.round(pad * 0.8));
        }
        if (w % 2) w += 1;
        if (h % 2) h += 1;
        var canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        var ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas is not available in this browser.');
        ctx.textBaseline = 'top';
        if (!transparent) {
          ctx.fillStyle = look.bg;
          ctx.fillRect(0, 0, w, h);
          setUiFont(ctx, 600, captionPx);
          ctx.fillStyle = look.accent;
          ctx.fillText(metaText, pad, pad);
          ctx.fillRect(pad, ruleTop, w - pad * 2, Math.max(2, Math.round(captionPx * 0.12)));
        }
        var y = contentTop;
        if (mode.id === 'hud') {
          var seg = Math.max(8, Math.round(basePx * 0.09)), gap = Math.max(4, Math.round(basePx * 0.05));
          ctx.fillStyle = look.accent;
          for (var rx = pad; rx < pad + ruleW; rx += seg + gap) ctx.fillRect(rx, y, Math.min(seg, pad + ruleW - rx), ruleH);
          y += ruleH + hudGap;
        }
        var o = { strokeW: Math.max(4, Math.round(px * 0.06)), step: step };
        lines.forEach(function (line, i) {
          var tx = mode.id === 'hud' ? pad : pad + Math.round((contentW - lineW[i]) / 2);
          paintArt(ctx, face, look, finish.id, px, line, tx, y, o);
          y += rowH;
        });
        if (!transparent) {
          var lineY = footTop - 14;
          ctx.fillStyle = look.dim;
          ctx.fillRect(pad, lineY, w - pad * 2, 1);
          setUiFont(ctx, 500, footerPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(FOOTER, pad, footTop);
          ctx.fillText(tag, w - pad - tagW, footTop);
        }
        var name = 'super-mario-font-' + look.id + '-' + face.id + '-' + mode.id + '.png';
        function done(blob, saved) {
          exporting = false;
          if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
          if (!blob && !saved) { toast('PNG export failed in this browser. Try a Chromium browser or take a screenshot instead.'); return; }
          if (blob) {
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url; a.download = name;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          }
          toast('PNG saved at 2x: ' + w + ' x ' + h + ' px' + (transparent ? ' (transparent background)' : '') + (truncated ? '; only the first 18 lines were exported' : '') + '.');
        }
        if (canvas.toBlob) canvas.toBlob(done, 'image/png');
        else {
          try {
            var a2 = document.createElement('a'); a2.href = canvas.toDataURL('image/png'); a2.download = name;
            document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
            done(null, true);
          } catch (e) { done(null); }
        }
      } catch (e) {
        exporting = false;
        if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
        toast('PNG export failed: ' + e.message);
      }
    }

    var loaded = false;
    function run() { if (loaded) return; loaded = true; draw(); }
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load(face.weight + ' ' + basePx + 'px ' + face.css).catch(function () {}),
        document.fonts.load('600 ' + captionPx + 'px "Space Grotesk"').catch(function () {}),
        document.fonts.load('500 ' + footerPx + 'px "Space Grotesk"').catch(function () {})
      ]).then(run, run);
      window.setTimeout(run, 1800);
    } else run();
  }

  /* ---------- Lab wiring ---------- */
  function bindLab() {
    if (textArea) {
      textArea.addEventListener('input', function () {
        state = sanitizeState(Object.assign({}, state, { text: cleanText(textArea.value) }));
        saveState();
        render();
      });
    }
    if (faceSel) faceSel.addEventListener('change', function () {
      setState({ face: faceSel.value }, { toast: 'Face: ' + (FACE_MAP[faceSel.value] ? FACE_MAP[faceSel.value].name : faceSel.value) + '.' });
    });
    if (lookSel) lookSel.addEventListener('change', function () {
      setState({ look: lookSel.value }, { toast: 'Palette: ' + (LOOK_MAP[lookSel.value] ? LOOK_MAP[lookSel.value].name : lookSel.value) + '.' });
    });
    $$('[data-finish-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = FINISH_MAP[b.dataset.finishOpt];
        setState({ finish: b.dataset.finishOpt }, { toast: 'Finish: ' + (f ? f.name : b.dataset.finishOpt) + '.' });
      });
    });
    $$('[data-mode-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = MODE_MAP[b.dataset.modeOpt];
        setState({ mode: b.dataset.modeOpt }, { toast: 'Layout: ' + (m ? m.name : b.dataset.modeOpt) + '.' });
      });
    });
    $$('[data-frame-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ frame: b.dataset.frameOpt }); }); });
    $$('[data-size-opt]').forEach(function (b) { b.addEventListener('click', function () { setState({ size: Number(b.dataset.sizeOpt) }); }); });
    $$('[data-sample]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.sample);
        if (!SAMPLES[idx]) return;
        setState({ text: SAMPLES[idx] }, { toast: 'Sample loaded into the Pixel Press.' });
        if (textArea) textArea.focus({ preventScroll: true });
      });
    });
    $$('[data-look-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var look = LOOK_MAP[b.dataset.lookApply];
        if (!look) return;
        var f = FACE_MAP[look.face];
        setState({ look: look.id, face: look.face, finish: 'outline', frame: 'bare', mode: 'logo' }, { toast: 'Press set to ' + look.name + ' with ' + f.name + '.' });
        scrollToStage();
      });
    });
    if (presetRoot) {
      presetRoot.addEventListener('click', function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest('[data-preset-apply]') : null;
        if (!b) return;
        var p = PRESET_MAP[b.dataset.presetApply];
        if (!p) return;
        setState({ face: p.face, look: p.look, finish: p.finish, frame: p.frame, mode: p.mode, size: p.size }, { toast: 'Style: ' + p.name + '.' });
        scrollToStage();
      });
    }
    var pinBtn = $('[data-pin-current]');
    if (pinBtn) pinBtn.addEventListener('click', pinCurrent);
    var clearBtn = $('[data-clear-pins]');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (!pins.length) { toast('Compare tray is already empty.'); return; }
      pins = [];
      savePins();
      renderPins();
      toast('Compare tray cleared.');
    });
    var shuffleBtn = $('[data-px-shuffle]');
    if (shuffleBtn) shuffleBtn.addEventListener('click', function () {
      var setup = null;
      for (var tries = 0; tries < 16; tries++) {
        var cand = {
          face: FACES[Math.floor(Math.random() * FACES.length)].id,
          look: LOOKS[Math.floor(Math.random() * LOOKS.length)].id,
          finish: FINISHES[Math.floor(Math.random() * FINISHES.length)].id,
          frame: FRAMES[Math.floor(Math.random() * FRAMES.length)].id,
          mode: MODES[Math.floor(Math.random() * MODES.length)].id,
          size: SIZES[Math.floor(Math.random() * SIZES.length)]
        };
        if (!setup || cand.face !== state.face || cand.look !== state.look) setup = cand;
        if (cand.face !== state.face && cand.look !== state.look) { setup = cand; break; }
      }
      if (setup) {
        setState(setup, { toast: 'Shuffled: ' + FACE_MAP[setup.face].name + ' / ' + LOOK_MAP[setup.look].name + '.' });
        scrollToStage();
      }
    });
    var cssBtn = $('[data-copy-css]');
    if (cssBtn) cssBtn.addEventListener('click', function () {
      var face = currentFace(), look = currentLook(), finish = currentFinish();
      copyText(cssFor(face, look, finish), 'CSS copied: ' + face.name + ', ' + finish.name + '.');
    });
    var pngBtn = $('[data-download-png]');
    if (pngBtn) pngBtn.addEventListener('click', exportPng);
  }

  function init() {
    try { document.documentElement.classList.add('js'); } catch (e) {}
    var savedTheme = safeGet(KEY_THEME);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
    render();
    renderPins();
    renderPresets();
    bindLab();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
