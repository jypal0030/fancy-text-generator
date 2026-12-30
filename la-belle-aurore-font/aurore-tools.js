/* Aurore Atelier controller - page-scoped to /la-belle-aurore-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"la-belle-aurore","name":"La Belle Aurore","css":"\"La Belle Aurore\"","stack":"\"La Belle Aurore\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"great-vibes","name":"Great Vibes","css":"\"Great Vibes\"","stack":"\"Great Vibes\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"allura","name":"Allura","css":"\"Allura\"","stack":"\"Allura\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"pinyon-script","name":"Pinyon Script","css":"\"Pinyon Script\"","stack":"\"Pinyon Script\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"sacramento","name":"Sacramento","css":"\"Sacramento\"","stack":"\"Sacramento\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"tangerine","name":"Tangerine","css":"\"Tangerine\"","stack":"\"Tangerine\", \"Segoe Script\", cursive","kind":"script","weight":700},{"id":"cormorant-garamond","name":"Cormorant Garamond","css":"\"Cormorant Garamond\"","stack":"\"Cormorant Garamond\", Garamond, Georgia, serif","kind":"serif","weight":600},{"id":"eb-garamond","name":"EB Garamond","css":"\"EB Garamond\"","stack":"\"EB Garamond\", Garamond, Georgia, serif","kind":"serif","weight":600},{"id":"italiana","name":"Italiana","css":"\"Italiana\"","stack":"\"Italiana\", \"Times New Roman\", serif","kind":"caps","weight":400},{"id":"cinzel","name":"Cinzel","css":"\"Cinzel\"","stack":"\"Cinzel\", \"Times New Roman\", serif","kind":"caps","weight":600},{"id":"josefin-sans","name":"Josefin Sans","css":"\"Josefin Sans\"","stack":"\"Josefin Sans\", \"Segoe UI\", Arial, sans-serif","kind":"label","weight":600},{"id":"tenor-sans","name":"Tenor Sans","css":"\"Tenor Sans\"","stack":"\"Tenor Sans\", \"Segoe UI\", Arial, sans-serif","kind":"label","weight":400}],"LOOKS":[{"id":"aurore-dawn","name":"Aurore Dawn","group":"aurore-dawn","theme":"light","face":"la-belle-aurore","bg":"#FDF3EC","panel":"#FFFBF7","bar":"#F7E4DA","ink":"#2A1A2E","dim":"#5C4757","accent":"#A63D5A","accent2":"#8A5F1A","fill":"#A63D5A","hi":"#FEFAF8","lo":"#938D89","glow":"rgba(166, 61, 90, 0.55)","drop":"rgba(42, 26, 46, 0.36)"},{"id":"rose-paper","name":"Rose Paper","group":"aurore-dawn","theme":"light","face":"great-vibes","bg":"#FCEBF0","panel":"#FEF6F8","bar":"#F5D6DF","ink":"#2B1622","dim":"#5E3F4E","accent":"#A32E56","accent2":"#1F5A66","fill":"#A32E56","hi":"#FEF7F9","lo":"#92888B","glow":"rgba(163, 46, 86, 0.55)","drop":"rgba(43, 22, 34, 0.36)"},{"id":"peach-linen","name":"Peach Linen","group":"aurore-dawn","theme":"light","face":"la-belle-aurore","bg":"#FBEEE2","panel":"#FEF8F1","bar":"#F1DAC7","ink":"#2B1B12","dim":"#5D4636","accent":"#A84A22","accent2":"#1D4E79","fill":"#A84A22","hi":"#FDF9F4","lo":"#928A83","glow":"rgba(168, 74, 34, 0.55)","drop":"rgba(43, 27, 18, 0.36)"},{"id":"candle-cream","name":"Candle Cream","group":"aurore-dawn","theme":"light","face":"sacramento","bg":"#FBF3DE","panel":"#FFF9EA","bar":"#F0E2BE","ink":"#281F0E","dim":"#5A4C2C","accent":"#8A5A12","accent2":"#A63D5A","fill":"#8A5A12","hi":"#FDFAF2","lo":"#928D81","glow":"rgba(138, 90, 18, 0.55)","drop":"rgba(40, 31, 14, 0.36)"},{"id":"lilac-mist","name":"Lilac Mist","group":"aurore-dawn","theme":"light","face":"allura","bg":"#F1ECF9","panel":"#FAF8FE","bar":"#DFD5F0","ink":"#221833","dim":"#4F4266","accent":"#6A3FA0","accent2":"#A63D5A","fill":"#6A3FA0","hi":"#FAF8FD","lo":"#8C8990","glow":"rgba(106, 63, 160, 0.55)","drop":"rgba(34, 24, 51, 0.36)"},{"id":"pearl-vellum","name":"Pearl Vellum","group":"aurore-dawn","theme":"light","face":"pinyon-script","bg":"#F7F4EF","panel":"#FEFCF9","bar":"#E8E2D9","ink":"#231E26","dim":"#514A55","accent":"#2F5A66","accent2":"#9A3E52","fill":"#2F5A66","hi":"#FCFBF9","lo":"#8F8E8B","glow":"rgba(47, 90, 102, 0.55)","drop":"rgba(35, 30, 38, 0.36)"},{"id":"mint-tile","name":"Mint Tile","group":"cafe-casablanca","theme":"light","face":"la-belle-aurore","bg":"#E6F2E9","panel":"#F4FAF5","bar":"#CCE4D3","ink":"#10241A","dim":"#375544","accent":"#14614A","accent2":"#8F5A12","fill":"#14614A","hi":"#F6FAF7","lo":"#858C87","glow":"rgba(20, 97, 74, 0.55)","drop":"rgba(16, 36, 26, 0.36)"},{"id":"zellige-blue","name":"Zellige Blue","group":"cafe-casablanca","theme":"light","face":"great-vibes","bg":"#E4EFF7","panel":"#F3F9FD","bar":"#C9DFEF","ink":"#0F2131","dim":"#365168","accent":"#1D4E86","accent2":"#9A3E1A","fill":"#1D4E86","hi":"#F5F9FC","lo":"#848B8F","glow":"rgba(29, 78, 134, 0.55)","drop":"rgba(15, 33, 49, 0.36)"},{"id":"palm-shade","name":"Palm Shade","group":"cafe-casablanca","theme":"light","face":"allura","bg":"#EDF0DA","panel":"#F8FAEC","bar":"#D9DFB8","ink":"#1D220F","dim":"#4A522F","accent":"#3F5A12","accent2":"#9A3E12","fill":"#3F5A12","hi":"#F8F9F1","lo":"#898B7E","glow":"rgba(63, 90, 18, 0.55)","drop":"rgba(29, 34, 15, 0.36)"},{"id":"terracotta-wall","name":"Terracotta Wall","group":"cafe-casablanca","theme":"light","face":"la-belle-aurore","bg":"#F8E3D5","panel":"#FDF3EC","bar":"#EFCDB8","ink":"#2A150C","dim":"#5D3E2F","accent":"#A63A12","accent2":"#1E4E79","fill":"#A63A12","hi":"#FCF4EF","lo":"#90847C","glow":"rgba(166, 58, 18, 0.55)","drop":"rgba(42, 21, 12, 0.36)"},{"id":"brass-lamp","name":"Brass Lamp","group":"cafe-casablanca","theme":"light","face":"tangerine","bg":"#F8EDCF","panel":"#FDF7E4","bar":"#ECD9A4","ink":"#271E08","dim":"#584A22","accent":"#7A5410","accent2":"#1D4E79","fill":"#7A5410","hi":"#FCF8ED","lo":"#908978","glow":"rgba(122, 84, 16, 0.55)","drop":"rgba(39, 30, 8, 0.36)"},{"id":"sugar-cube","name":"Sugar Cube","group":"cafe-casablanca","theme":"light","face":"sacramento","bg":"#FAF7F2","panel":"#FFFFFF","bar":"#ECE6DC","ink":"#201B20","dim":"#4F474F","accent":"#8A3E52","accent2":"#2F5A66","fill":"#8A3E52","hi":"#FDFCFA","lo":"#918F8C","glow":"rgba(138, 62, 82, 0.55)","drop":"rgba(32, 27, 32, 0.36)"},{"id":"epoque-ivory","name":"Epoque Ivory","group":"belle-epoque","theme":"light","face":"la-belle-aurore","bg":"#F8F1E3","panel":"#FEFAF0","bar":"#EBDFC8","ink":"#241C10","dim":"#564A36","accent":"#9A3B2A","accent2":"#1F4E6E","fill":"#9A3B2A","hi":"#FCFAF4","lo":"#908C84","glow":"rgba(154, 59, 42, 0.55)","drop":"rgba(36, 28, 16, 0.36)"},{"id":"absinthe-green","name":"Absinthe Green","group":"belle-epoque","theme":"light","face":"great-vibes","bg":"#EBF0DC","panel":"#F8FAEE","bar":"#D6DEBB","ink":"#1C220F","dim":"#495233","accent":"#4F6A12","accent2":"#8A3A52","fill":"#4F6A12","hi":"#F7F9F2","lo":"#888B80","glow":"rgba(79, 106, 18, 0.55)","drop":"rgba(28, 34, 15, 0.36)"},{"id":"garnet-ribbon","name":"Garnet Ribbon","group":"belle-epoque","theme":"light","face":"pinyon-script","bg":"#F7E3E2","panel":"#FDF3F2","bar":"#EDCFCD","ink":"#2A1214","dim":"#5E3D40","accent":"#8A1F32","accent2":"#1F4E6E","fill":"#8A1F32","hi":"#FCF4F4","lo":"#8F8483","glow":"rgba(138, 31, 50, 0.55)","drop":"rgba(42, 18, 20, 0.36)"},{"id":"powder-blue","name":"Powder Blue","group":"belle-epoque","theme":"light","face":"allura","bg":"#E8F0F5","panel":"#F5F9FC","bar":"#D0E0EA","ink":"#13212B","dim":"#3D5261","accent":"#2F5A7A","accent2":"#9A3E52","fill":"#2F5A7A","hi":"#F6F9FB","lo":"#878B8E","glow":"rgba(47, 90, 122, 0.55)","drop":"rgba(19, 33, 43, 0.36)"},{"id":"gilt-frame","name":"Gilt Frame","group":"belle-epoque","theme":"light","face":"cormorant-garamond","bg":"#F7EEDC","panel":"#FDF8EC","bar":"#EADBBE","ink":"#261D0E","dim":"#584A30","accent":"#7A5410","accent2":"#8A1F32","fill":"#7A5410","hi":"#FCF9F2","lo":"#8F8A80","glow":"rgba(122, 84, 16, 0.55)","drop":"rgba(38, 29, 14, 0.36)"},{"id":"old-rose","name":"Old Rose","group":"belle-epoque","theme":"light","face":"la-belle-aurore","bg":"#F7E7E4","panel":"#FDF5F3","bar":"#EDD2CD","ink":"#281619","dim":"#5B3F42","accent":"#9A3E52","accent2":"#1F5A66","fill":"#9A3E52","hi":"#FCF6F5","lo":"#8F8684","glow":"rgba(154, 62, 82, 0.55)","drop":"rgba(40, 22, 25, 0.36)"},{"id":"letter-cream","name":"Letter Cream","group":"love-letter","theme":"light","face":"la-belle-aurore","bg":"#FAF4E4","panel":"#FFFCF2","bar":"#EEE3C9","ink":"#241E12","dim":"#564B38","accent":"#2F5A66","accent2":"#A63D5A","fill":"#2F5A66","hi":"#FDFBF5","lo":"#918E84","glow":"rgba(47, 90, 102, 0.55)","drop":"rgba(36, 30, 18, 0.36)"},{"id":"wax-seal-red","name":"Wax Seal Red","group":"love-letter","theme":"light","face":"la-belle-aurore","bg":"#F8E8E3","panel":"#FDF5F2","bar":"#EED2CA","ink":"#2A1512","dim":"#5C3D37","accent":"#A3271F","accent2":"#7A5410","fill":"#A3271F","hi":"#FCF6F4","lo":"#908784","glow":"rgba(163, 39, 31, 0.55)","drop":"rgba(42, 21, 18, 0.36)"},{"id":"ink-plum","name":"Ink Plum","group":"love-letter","theme":"light","face":"great-vibes","bg":"#F1E8F1","panel":"#FAF5FA","bar":"#DFD0DF","ink":"#241528","dim":"#534058","accent":"#6A2E7A","accent2":"#8A5F1A","fill":"#6A2E7A","hi":"#FAF6FA","lo":"#8C878C","glow":"rgba(106, 46, 122, 0.55)","drop":"rgba(36, 21, 40, 0.36)"},{"id":"air-mail-blue","name":"Air Mail Blue","group":"love-letter","theme":"light","face":"sacramento","bg":"#E8EFF8","panel":"#F5F9FD","bar":"#CFDFF0","ink":"#101F31","dim":"#384E67","accent":"#1D4E86","accent2":"#A3271F","fill":"#1D4E86","hi":"#F6F9FC","lo":"#878B90","glow":"rgba(29, 78, 134, 0.55)","drop":"rgba(16, 31, 49, 0.36)"},{"id":"rose-quartz","name":"Rose Quartz","group":"love-letter","theme":"light","face":"allura","bg":"#FBEDF2","panel":"#FEF7FA","bar":"#F4D8E2","ink":"#2B1823","dim":"#5E414F","accent":"#9A3E62","accent2":"#2F5A66","fill":"#9A3E62","hi":"#FDF8FA","lo":"#92898C","glow":"rgba(154, 62, 98, 0.55)","drop":"rgba(43, 24, 35, 0.36)"},{"id":"tea-stain","name":"Tea Stain","group":"love-letter","theme":"light","face":"tangerine","bg":"#F3EADB","panel":"#FBF5EA","bar":"#E4D4BC","ink":"#251C10","dim":"#574934","accent":"#7A4A1A","accent2":"#1F4E6E","fill":"#7A4A1A","hi":"#FAF7F1","lo":"#8D887F","glow":"rgba(122, 74, 26, 0.55)","drop":"rgba(37, 28, 16, 0.36)"},{"id":"casablanca-night","name":"Casablanca Night","group":"casablanca-night","theme":"dark","face":"la-belle-aurore","bg":"#141022","panel":"#1D1730","bar":"#271F3E","ink":"#F8ECE4","dim":"#CBBBD0","accent":"#F0B06A","accent2":"#E889A4","fill":"#F0B06A","hi":"#A6A4AB","lo":"#0C0914","glow":"rgba(240, 176, 106, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"candle-gold","name":"Candle Gold","group":"casablanca-night","theme":"dark","face":"great-vibes","bg":"#17130C","panel":"#221C11","bar":"#2E2617","ink":"#FBF2DE","dim":"#D2C19D","accent":"#F0B85C","accent2":"#E88AA0","fill":"#F0B85C","hi":"#A7A5A3","lo":"#0D0B07","glow":"rgba(240, 184, 92, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"velvet-plum","name":"Velvet Plum","group":"casablanca-night","theme":"dark","face":"la-belle-aurore","bg":"#190F1C","panel":"#251728","bar":"#322036","ink":"#F8ECF4","dim":"#D0B8CE","accent":"#E8A0C4","accent2":"#F0B86A","fill":"#E8A0C4","hi":"#A8A4A9","lo":"#0F0910","glow":"rgba(232, 160, 196, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"deep-navy","name":"Deep Navy","group":"casablanca-night","theme":"dark","face":"pinyon-script","bg":"#0B1322","panel":"#121D33","bar":"#182847","ink":"#EAF2FF","dim":"#A9BCD9","accent":"#F0B86A","accent2":"#E889A4","fill":"#F0B86A","hi":"#A2A5AB","lo":"#060B14","glow":"rgba(240, 184, 106, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"moonlit-teal","name":"Moonlit Teal","group":"casablanca-night","theme":"dark","face":"allura","bg":"#0A1718","panel":"#112426","bar":"#173237","ink":"#E8F6F4","dim":"#A4C5C1","accent":"#F0B86A","accent2":"#E889A4","fill":"#F0B86A","hi":"#A2A7A7","lo":"#060D0E","glow":"rgba(240, 184, 106, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"smoked-rose","name":"Smoked Rose","group":"casablanca-night","theme":"dark","face":"sacramento","bg":"#1A1014","panel":"#261820","bar":"#33222C","ink":"#FAEEF0","dim":"#D2B8BF","accent":"#E8A0B4","accent2":"#F0B86A","fill":"#E8A0B4","hi":"#A8A4A6","lo":"#0F090C","glow":"rgba(232, 160, 180, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"starlit-indigo","name":"Starlit Indigo","group":"starlight","theme":"dark","face":"la-belle-aurore","bg":"#0E0D24","panel":"#171534","bar":"#211E47","ink":"#F0EDFF","dim":"#B8B2DC","accent":"#F0B86A","accent2":"#E889A4","fill":"#F0B86A","hi":"#A3A3AC","lo":"#080815","glow":"rgba(240, 184, 106, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"champagne-noir","name":"Champagne Noir","group":"starlight","theme":"dark","face":"great-vibes","bg":"#12100C","panel":"#1D1914","bar":"#2A241C","ink":"#F8F0E0","dim":"#CDC0A8","accent":"#E8C27A","accent2":"#E8A0B4","fill":"#E8C27A","hi":"#A5A4A3","lo":"#0A0907","glow":"rgba(232, 194, 122, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"midnight-rose","name":"Midnight Rose","group":"starlight","theme":"dark","face":"la-belle-aurore","bg":"#180D16","panel":"#24141F","bar":"#311D2C","ink":"#FBEFF4","dim":"#D2B5C4","accent":"#F09AB8","accent2":"#E8C27A","fill":"#F09AB8","hi":"#A7A3A6","lo":"#0E080D","glow":"rgba(240, 154, 184, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"paris-blue","name":"Paris Blue","group":"starlight","theme":"dark","face":"allura","bg":"#0A1220","panel":"#101C31","bar":"#16273F","ink":"#EAF3FF","dim":"#A8BDD9","accent":"#E8C27A","accent2":"#E88AA0","fill":"#E8C27A","hi":"#A2A5AA","lo":"#060A13","glow":"rgba(232, 194, 122, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"velvet-noir","name":"Velvet Noir","group":"starlight","theme":"dark","face":"pinyon-script","bg":"#0E0C12","panel":"#17141D","bar":"#221E2A","ink":"#F4EFF7","dim":"#BEB5C8","accent":"#E89AB0","accent2":"#E8C27A","fill":"#E89AB0","hi":"#A3A3A5","lo":"#08070A","glow":"rgba(232, 154, 176, 0.55)","drop":"rgba(0, 0, 0, 0.6)"},{"id":"aurora-glow","name":"Aurora Glow","group":"starlight","theme":"dark","face":"la-belle-aurore","bg":"#0B1716","panel":"#11211F","bar":"#172E2B","ink":"#EAF8F2","dim":"#A6C7BE","accent":"#F0C27A","accent2":"#E88AA0","fill":"#F0C27A","hi":"#A2A7A6","lo":"#060D0D","glow":"rgba(240, 194, 122, 0.55)","drop":"rgba(0, 0, 0, 0.6)"}],"FINISHES":[{"id":"flat","name":"Clean Ink","note":"Solid fill, no glow or shadow."},{"id":"glow","name":"Candle Glow","note":"Soft two-layer glow in the palette accent colour."},{"id":"drop","name":"Soft Drop","note":"Soft blurred offset shadow under the lettering."},{"id":"emboss","name":"Embossed Seal","note":"1px highlight and shade plus a soft pressure shadow."}],"MODES":[{"id":"card","name":"Card","note":"Centered invitation text, wrapped to the card."},{"id":"letter","name":"Letter","note":"Left aligned note with a ruled caption row."},{"id":"monogram","name":"Monogram","note":"Large initials with caption above and ornament rule below."}],"FRAMES":[{"id":"bare","name":"Bare Sheet","note":"No frame marks: text on the palette."},{"id":"stamp","name":"Postage Stamp","note":"Perforated edge like a postage stamp."},{"id":"corner","name":"Photo Corners","note":"Four corner mounts holding the card."},{"id":"seal","name":"Wax Seal Ring","note":"Thin ring with a wax dot at the top."}],"SIZES":[48,72,120],"SAMPLES":["La Belle Aurore","Save the Date","Marie & Julien","Toujours Paris"],"PRESET_GROUPS":[{"id":"dawn-invitations","name":"Dawn Invitations","blurb":"Eight dawn-paper looks: glow invitations, save-the-dates, RSVP lines, vellum suites and a monogram."},{"id":"cafe-casablanca","name":"Cafe Casablanca","blurb":"Eight Casablanca courtyard looks: mint tile, zellige blue, palm shade, terracotta and brass."},{"id":"belle-epoque","name":"Belle Epoque","blurb":"Eight salon looks: ivory, absinthe, garnet, powder blue, gilt frames and Roman monograms."},{"id":"love-letter","name":"Love Letters","blurb":"Eight letter-writing looks: letter cream, wax seal red, ink plum, air mail and tea stain."},{"id":"casablanca-night","name":"Casablanca Night","blurb":"Eight dark evening looks: candle gold, velvet plum, deep navy, moonlit teal and smoked rose."},{"id":"starlight","name":"Starlight","blurb":"Eight starlit looks: indigo, champagne noir, midnight rose, Paris blue and aurora glow."}],"PRESETS":[{"id":"aurore-dawn","group":"dawn-invitations","name":"Aurore Dawn","face":"la-belle-aurore","look":"aurore-dawn","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"save-the-date","group":"dawn-invitations","name":"Save the Date","face":"great-vibes","look":"rose-paper","finish":"flat","frame":"stamp","mode":"card","size":72},{"id":"rsvp","group":"dawn-invitations","name":"RSVP","face":"josefin-sans","look":"candle-cream","finish":"drop","frame":"bare","mode":"letter","size":48},{"id":"blush-card","group":"dawn-invitations","name":"Blush Card","face":"la-belle-aurore","look":"peach-linen","finish":"emboss","frame":"corner","mode":"card","size":72},{"id":"lilac-note","group":"dawn-invitations","name":"Lilac Note","face":"sacramento","look":"lilac-mist","finish":"flat","frame":"bare","mode":"letter","size":48},{"id":"pearl-suite","group":"dawn-invitations","name":"Pearl Suite","face":"pinyon-script","look":"pearl-vellum","finish":"glow","frame":"seal","mode":"card","size":120},{"id":"vow-book","group":"dawn-invitations","name":"Vow Book","face":"cormorant-garamond","look":"aurore-dawn","finish":"flat","frame":"bare","mode":"card","size":120},{"id":"monogram-dawn","group":"dawn-invitations","name":"Monogram Dawn","face":"la-belle-aurore","look":"aurore-dawn","finish":"emboss","frame":"seal","mode":"monogram","size":120},{"id":"mint-tile","group":"cafe-casablanca","name":"Mint Tile","face":"la-belle-aurore","look":"mint-tile","finish":"flat","frame":"stamp","mode":"card","size":72},{"id":"zellige-blue","group":"cafe-casablanca","name":"Zellige Blue","face":"great-vibes","look":"zellige-blue","finish":"drop","frame":"bare","mode":"card","size":72},{"id":"palm-shade","group":"cafe-casablanca","name":"Palm Shade","face":"allura","look":"palm-shade","finish":"glow","frame":"corner","mode":"card","size":72},{"id":"terracotta","group":"cafe-casablanca","name":"Terracotta","face":"la-belle-aurore","look":"terracotta-wall","finish":"flat","frame":"bare","mode":"card","size":72},{"id":"brass-lamp","group":"cafe-casablanca","name":"Brass Lamp","face":"tangerine","look":"brass-lamp","finish":"emboss","frame":"bare","mode":"card","size":72},{"id":"sugar-cube","group":"cafe-casablanca","name":"Sugar Cube","face":"sacramento","look":"sugar-cube","finish":"flat","frame":"bare","mode":"letter","size":48},{"id":"cafe-menu","group":"cafe-casablanca","name":"Cafe Menu","face":"italiana","look":"mint-tile","finish":"flat","frame":"bare","mode":"card","size":120},{"id":"riad-card","group":"cafe-casablanca","name":"Riad Card","face":"la-belle-aurore","look":"palm-shade","finish":"flat","frame":"stamp","mode":"card","size":72},{"id":"epoque-ivory","group":"belle-epoque","name":"Epoque Ivory","face":"la-belle-aurore","look":"epoque-ivory","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"absinthe","group":"belle-epoque","name":"Absinthe","face":"great-vibes","look":"absinthe-green","finish":"flat","frame":"stamp","mode":"card","size":72},{"id":"garnet","group":"belle-epoque","name":"Garnet","face":"pinyon-script","look":"garnet-ribbon","finish":"drop","frame":"bare","mode":"card","size":72},{"id":"powder-blue","group":"belle-epoque","name":"Powder Blue","face":"allura","look":"powder-blue","finish":"flat","frame":"corner","mode":"card","size":72},{"id":"gilt-frame","group":"belle-epoque","name":"Gilt Frame","face":"cormorant-garamond","look":"gilt-frame","finish":"emboss","frame":"seal","mode":"card","size":120},{"id":"old-rose","group":"belle-epoque","name":"Old Rose","face":"la-belle-aurore","look":"old-rose","finish":"drop","frame":"corner","mode":"card","size":72},{"id":"opera-card","group":"belle-epoque","name":"Opera Card","face":"italiana","look":"epoque-ivory","finish":"flat","frame":"bare","mode":"card","size":120},{"id":"salon-monogram","group":"belle-epoque","name":"Salon Monogram","face":"cinzel","look":"gilt-frame","finish":"flat","frame":"seal","mode":"monogram","size":120},{"id":"dear-you","group":"love-letter","name":"Dear You","face":"la-belle-aurore","look":"letter-cream","finish":"flat","frame":"bare","mode":"letter","size":48},{"id":"wax-seal","group":"love-letter","name":"Wax Seal","face":"la-belle-aurore","look":"wax-seal-red","finish":"emboss","frame":"seal","mode":"card","size":72},{"id":"ink-plum","group":"love-letter","name":"Ink Plum","face":"great-vibes","look":"ink-plum","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"air-mail","group":"love-letter","name":"Air Mail","face":"sacramento","look":"air-mail-blue","finish":"flat","frame":"stamp","mode":"letter","size":48},{"id":"rose-quartz","group":"love-letter","name":"Rose Quartz","face":"allura","look":"rose-quartz","finish":"glow","frame":"corner","mode":"card","size":72},{"id":"tea-stain","group":"love-letter","name":"Tea Stain","face":"tangerine","look":"tea-stain","finish":"drop","frame":"bare","mode":"letter","size":48},{"id":"love-note","group":"love-letter","name":"Love Note","face":"eb-garamond","look":"rose-quartz","finish":"flat","frame":"bare","mode":"letter","size":72},{"id":"envelope","group":"love-letter","name":"Envelope","face":"josefin-sans","look":"letter-cream","finish":"flat","frame":"stamp","mode":"card","size":120},{"id":"night-letter","group":"casablanca-night","name":"Night Letter","face":"la-belle-aurore","look":"casablanca-night","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"candle-gold","group":"casablanca-night","name":"Candle Gold","face":"great-vibes","look":"candle-gold","finish":"glow","frame":"seal","mode":"card","size":72},{"id":"velvet-plum","group":"casablanca-night","name":"Velvet Plum","face":"la-belle-aurore","look":"velvet-plum","finish":"emboss","frame":"corner","mode":"card","size":72},{"id":"deep-navy","group":"casablanca-night","name":"Deep Navy","face":"pinyon-script","look":"deep-navy","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"moonlit-teal","group":"casablanca-night","name":"Moonlit Teal","face":"allura","look":"moonlit-teal","finish":"glow","frame":"stamp","mode":"card","size":72},{"id":"smoked-rose","group":"casablanca-night","name":"Smoked Rose","face":"sacramento","look":"smoked-rose","finish":"flat","frame":"bare","mode":"letter","size":48},{"id":"gold-monogram","group":"casablanca-night","name":"Gold Monogram","face":"la-belle-aurore","look":"candle-gold","finish":"emboss","frame":"seal","mode":"monogram","size":120},{"id":"midnight-menu","group":"casablanca-night","name":"Midnight Menu","face":"italiana","look":"velvet-plum","finish":"glow","frame":"bare","mode":"card","size":120},{"id":"starlit-indigo","group":"starlight","name":"Starlit Indigo","face":"la-belle-aurore","look":"starlit-indigo","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"champagne-noir","group":"starlight","name":"Champagne Noir","face":"great-vibes","look":"champagne-noir","finish":"emboss","frame":"seal","mode":"card","size":72},{"id":"midnight-rose","group":"starlight","name":"Midnight Rose","face":"la-belle-aurore","look":"midnight-rose","finish":"drop","frame":"corner","mode":"card","size":72},{"id":"paris-blue","group":"starlight","name":"Paris Blue","face":"allura","look":"paris-blue","finish":"glow","frame":"bare","mode":"card","size":72},{"id":"velvet-noir","group":"starlight","name":"Velvet Noir","face":"pinyon-script","look":"velvet-noir","finish":"drop","frame":"bare","mode":"card","size":120},{"id":"aurora-glow","group":"starlight","name":"Aurora Glow","face":"la-belle-aurore","look":"aurora-glow","finish":"glow","frame":"bare","mode":"card","size":120},{"id":"blue-note","group":"starlight","name":"Blue Note","face":"tenor-sans","look":"starlit-indigo","finish":"flat","frame":"bare","mode":"card","size":72},{"id":"star-monogram","group":"starlight","name":"Star Monogram","face":"cinzel","look":"midnight-rose","finish":"flat","frame":"seal","mode":"monogram","size":120}],"DEFAULT_STATE":{"text":"La Belle Aurore","face":"la-belle-aurore","look":"aurore-dawn","finish":"glow","frame":"bare","mode":"card","size":72}};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FINISHES = DATA.FINISHES, MODES = DATA.MODES, FRAMES = DATA.FRAMES;
  var SIZES = DATA.SIZES, SAMPLES = DATA.SAMPLES, PRESET_GROUPS = DATA.PRESET_GROUPS, PRESETS = DATA.PRESETS;
  var KEY_STATE = 'ff-aurore-state', KEY_PINS = 'ff-aurore-pins', KEY_THEME = 'ff-aurore-theme';
  var MAX_TEXT = 200, MAX_PINS = 3;
  var DEFAULT_STATE = { text: 'La Belle Aurore', face: 'la-belle-aurore', look: 'aurore-dawn', finish: 'glow', frame: 'bare', mode: 'card', size: 72 };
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

  var state = sanitizeState(safeGet(KEY_STATE));
  var pins = sanitizePins(safeGet(KEY_PINS));
  var toastTimer = 0;

  function toast(message) {
    var el = $('[data-au-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme: light Aurore Dawn is the default, dark Casablanca Night is the toggle. */
  var themeBtn = $('[data-au-theme]');
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? 'Switch to Aurore Dawn light theme' : 'Switch to Casablanca Night dark theme');
      var label = $('[data-au-theme-label]', themeBtn);
      if (label) label.textContent = dark ? 'Aurore light' : 'Casablanca Night';
    }
    var meta = document.getElementById('au-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#141022' : '#FDF3EC');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#au-stage'), cardEl = $('#au-card'), letterEl = $('#au-letter'), monoEl = $('#au-mono');
  var stageMeta = $('#au-stage-meta'), chromeTitle = $('#au-chrome-title'), chromeTag = $('#au-chrome-tag');
  var textArea = $('#au-text'), countEl = $('#au-count');
  var faceSel = $('#au-face'), lookSel = $('#au-look');
  var pinGrid = $('#au-pin-grid'), pinCount = $('#au-pin-count');
  var transparentBox = $('#au-transparent');
  var presetRoot = $('#au-presets');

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
    stage.style.setProperty('--au-face', face.stack);
    stage.style.setProperty('--au-face-weight', String(face.weight));
    stage.style.setProperty('--au-face-size', state.size + 'px');
    if (cardEl) cardEl.textContent = state.text;
    if (letterEl) letterEl.textContent = state.text;
    if (monoEl) monoEl.textContent = state.text;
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
      empty.className = 'au-pin-empty';
      empty.textContent = 'No pins yet. Set up the Aurore Atelier above and choose "Pin current". Up to three proofs sit side by side here so you can compare faces, finishes, palettes, layouts and sizes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], finish = FINISH_MAP[pin.finish], frame = FRAME_MAP[pin.frame], mode = MODE_MAP[pin.mode];
      var card = document.createElement('article');
      card.className = 'au-pin';
      card.dataset.look = look.id;
      card.dataset.finish = finish.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'au-pin-screen';
      pinScreen.style.setProperty('--au-pin-face', face.stack);
      pinScreen.style.setProperty('--au-pin-weight', String(face.weight));
      pinScreen.style.setProperty('--au-pin-size', Math.min(pin.size, 48) + 'px');
      var text = document.createElement('p');
      text.className = 'au-pin-text au-art' + (pin.mode === 'letter' ? ' is-letter' : '');
      text.textContent = pin.text || '(empty text)';
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'au-pin-body';
      var title = document.createElement('p');
      title.className = 'au-pin-title';
      title.textContent = face.name + ' · ' + finish.name;
      var sub = document.createElement('p');
      sub.className = 'au-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + mode.name + ' · ' + pin.size + 'px';
      var actions = document.createElement('div');
      actions.className = 'au-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'au-pin-btn';
      loadBtn.textContent = 'Load';
      loadBtn.setAttribute('aria-label', 'Load pin ' + (index + 1) + ' into the Aurore Atelier');
      loadBtn.addEventListener('click', function () {
        state = sanitizeState({ text: pin.text, face: pin.face, look: pin.look, finish: pin.finish, frame: pin.frame, mode: pin.mode, size: pin.size });
        saveState();
        render();
        toast('Pin ' + (index + 1) + ' loaded into the Aurore Atelier.');
        scrollToStage();
      });
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'au-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        var btns = pinGrid ? pinGrid.querySelectorAll('.au-pin-btn') : [];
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
    var sampleText = 'La Belle Aurore';
    PRESET_GROUPS.forEach(function (group, gi) {
      var wrap = document.createElement('div');
      wrap.className = 'au-preset-group';
      wrap.dataset.presetGroup = group.id;
      var head = document.createElement('div');
      head.className = 'au-preset-group-head';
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
      grid.className = 'au-preset-grid';
      PRESETS.filter(function (p) { return p.group === group.id; }).forEach(function (p) {
        var face = FACE_MAP[p.face], look = LOOK_MAP[p.look], finish = FINISH_MAP[p.finish], mode = MODE_MAP[p.mode];
        var card = document.createElement('article');
        card.className = 'au-preset';
        card.dataset.look = look.id;
        card.dataset.finish = finish.id;
        var screen = document.createElement('div');
        screen.className = 'au-preset-screen';
        screen.style.setProperty('--au-preset-face', face.stack);
        screen.style.setProperty('--au-preset-weight', String(face.weight));
        var sample = document.createElement('p');
        sample.className = 'au-preset-sample au-art' + (p.mode === 'letter' ? ' is-letter' : '');
        sample.textContent = sampleText;
        screen.appendChild(sample);
        var body = document.createElement('div');
        body.className = 'au-preset-body';
        var name = document.createElement('p');
        name.className = 'au-preset-name';
        name.textContent = p.name;
        var meta = document.createElement('p');
        meta.className = 'au-preset-meta';
        meta.textContent = face.name + ' · ' + look.name + ' · ' + finish.name + ' · ' + mode.name + ' · ' + p.size + 'px';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'au-btn';
        btn.dataset.presetApply = p.id;
        btn.textContent = 'Try this style';
        btn.setAttribute('aria-label', 'Try the ' + p.name + ' style in the Aurore Atelier');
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
    if (finish.id === 'glow') {
      out += '\ntext-shadow: 0 0 .06em ' + look.glow + ', 0 0 .24em ' + look.glow + ';';
    } else if (finish.id === 'drop') {
      out += '\ntext-shadow: .045em .06em .035em ' + look.drop + ';';
    } else if (finish.id === 'emboss') {
      out += '\ntext-shadow: -1px -1px 0 ' + look.hi + ', 1px 1px 0 ' + look.lo + ', 1px 3px 6px ' + look.drop + ';';
    }
    return out;
  }

  /* ---------- PNG export (2x, palette background or transparent) ---------- */
  var exporting = false;
  var FOOTER = 'fancyfonty.com/la-belle-aurore-font/';
  var UI_FONT = '"Lora", Georgia, serif';

  function setArtFont(ctx, face, px) {
    ctx.font = face.weight + ' ' + px + 'px ' + face.css + ', sans-serif';
  }
  function setUiFont(ctx, weight, px) {
    ctx.font = weight + ' ' + px + 'px ' + UI_FONT;
  }
  function paintArt(ctx, face, look, finishId, px, text, x, y, o) {
    ctx.save();
    ctx.textAlign = 'left';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    setArtFont(ctx, face, px);
    if (finishId === 'flat') {
      ctx.fillStyle = look.fill; ctx.fillText(text, x, y);
    } else if (finishId === 'glow') {
      ctx.save();
      ctx.shadowColor = look.glow;
      ctx.shadowBlur = Math.max(6, Math.round(px * 0.2));
      ctx.fillStyle = look.fill;
      ctx.fillText(text, x, y);
      ctx.shadowBlur = Math.max(3, Math.round(px * 0.08));
      ctx.fillText(text, x, y);
      ctx.restore();
    } else if (finishId === 'drop') {
      ctx.save();
      ctx.shadowColor = look.drop;
      ctx.shadowBlur = Math.max(3, Math.round(px * 0.055));
      ctx.shadowOffsetX = Math.round(px * 0.045);
      ctx.shadowOffsetY = Math.round(px * 0.06);
      ctx.fillStyle = look.fill;
      ctx.fillText(text, x, y);
      ctx.restore();
    } else if (finishId === 'emboss') {
      var off = Math.max(1, Math.round(px * 0.02));
      ctx.save();
      ctx.shadowColor = look.drop;
      ctx.shadowBlur = Math.max(3, Math.round(px * 0.05));
      ctx.shadowOffsetX = Math.max(1, Math.round(px * 0.012));
      ctx.shadowOffsetY = Math.max(2, Math.round(px * 0.04));
      ctx.fillStyle = look.fill;
      ctx.fillText(text, x, y);
      ctx.restore();
      ctx.fillStyle = look.lo; ctx.fillText(text, x + off, y + off);
      ctx.fillStyle = look.hi; ctx.fillText(text, x - off, y - off);
      ctx.fillStyle = look.fill; ctx.fillText(text, x, y);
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
    var rawText = state.text.replace(/[ \t]+$/gm, '') || 'La Belle Aurore';
    var transparent = !!(transparentBox && transparentBox.checked);
    var scale = 2, basePx = state.size * scale;
    var pad = Math.max(36, Math.round(basePx * 0.4));
    var captionPx = Math.max(16, Math.round(basePx * 0.22));
    var footerPx = Math.max(15, Math.round(basePx * 0.2));
    var step = Math.max(1, Math.round(basePx / 64));
    var bleed = Math.round(basePx * 0.05);
    var measure = document.createElement('canvas').getContext('2d');
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      try {
        var px = basePx;
        var maxW = Math.round(basePx * 8.2);
        setArtFont(measure, face, px);
        var lines = [];
        rawText.split('\n').forEach(function (line) { lines = lines.concat(wrapWords(measure, line, maxW)); });
        if (!lines.length) lines = ['La Belle Aurore'];
        var truncated = lines.length > 18;
        if (truncated) lines = lines.slice(0, 18);
        var lineH = Math.round(px * 1.18);
        var rowH = lineH;
        var lineW = lines.map(function (l) { return measure.measureText(l).width; });
        var contentW = Math.ceil(Math.max.apply(null, lineW.concat([px * 2])));
        setUiFont(measure, 700, captionPx);
        var letterCapL = 'PAR AVION';
        var letterCapR = 'LA BELLE AUROTE';
        var monoCap = 'LA BELLE AUROTE · EST. 2010';
        var capW = measure.measureText(monoCap).width;
        var ruleW = mode.id === 'monogram' ? Math.round(basePx * 1.05) : 0;
        var ruleH = mode.id === 'monogram' ? Math.max(2, Math.round(basePx * 0.025)) : 0;
        var capRow = mode.id === 'letter' || mode.id === 'monogram' ? Math.round(captionPx * 1.8) : 0;
        var ruleGap = mode.id === 'monogram' ? Math.round(basePx * 0.15) : 0;
        if (mode.id === 'monogram') contentW = Math.max(contentW, Math.ceil(capW), ruleW);
        var contentH = Math.ceil(capRow + lines.length * rowH + ruleGap + ruleH);
        var metaText = ('AUROTE ATELIER / ' + mode.name + ' / ' + face.name + ' / ' + finish.name + ' / ' + look.name).toUpperCase();
        var tag = face.name + ' / ' + finish.name + ' / ' + look.name + ' / ' + mode.name;
        setUiFont(measure, 600, captionPx); var metaW = measure.measureText(metaText).width;
        setUiFont(measure, 500, footerPx); var footW = measure.measureText(FOOTER).width; var tagW = measure.measureText(tag).width;
        var w, h, contentTop, footTop, ruleTop;
        if (transparent) {
          w = Math.ceil(pad * 2 + contentW + bleed);
          h = Math.ceil(pad * 2 + contentH + bleed);
          contentTop = pad;
        } else {
          w = Math.ceil(pad * 2 + Math.max(contentW + bleed, metaW, footW + 28 + tagW));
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
        if (mode.id === 'letter') {
          setUiFont(ctx, 700, captionPx);
          ctx.fillStyle = look.accent;
          ctx.fillText(letterCapL, pad, y);
          var rw = measure.measureText(letterCapR).width;
          setUiFont(ctx, 700, captionPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(letterCapR, pad + contentW - rw, y);
          y += capRow;
          ctx.fillStyle = look.accent;
          ctx.fillRect(pad, contentTop + Math.round(captionPx * 1.38), contentW, Math.max(1, Math.round(captionPx * 0.09)));
        } else if (mode.id === 'monogram') {
          setUiFont(ctx, 700, captionPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(monoCap, pad + Math.round((contentW - capW) / 2), y);
          y += capRow;
        }
        var o = { step: step };
        lines.forEach(function (line, i) {
          var tx = mode.id === 'letter' ? pad : pad + Math.round((contentW - lineW[i]) / 2);
          paintArt(ctx, face, look, finish.id, px, line, tx, y, o);
          y += rowH;
        });
        if (mode.id === 'monogram') {
          y += ruleGap;
          var rx0 = pad + Math.round((contentW - ruleW) / 2);
          var grd = ctx.createLinearGradient(rx0, 0, rx0 + ruleW, 0);
          grd.addColorStop(0, 'rgba(0,0,0,0)');
          grd.addColorStop(0.5, look.accent);
          grd.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grd;
          ctx.fillRect(rx0, y, ruleW, ruleH);
        }
        if (!transparent) {
          var lineY = footTop - 14;
          ctx.fillStyle = look.dim;
          ctx.fillRect(pad, lineY, w - pad * 2, 1);
          setUiFont(ctx, 500, footerPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(FOOTER, pad, footTop);
          ctx.fillText(tag, w - pad - tagW, footTop);
        }
        var name = 'la-belle-aurore-font-' + look.id + '-' + face.id + '-' + mode.id + '.png';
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
        document.fonts.load('600 ' + captionPx + 'px "Lora"').catch(function () {}),
        document.fonts.load('500 ' + footerPx + 'px "Lora"').catch(function () {})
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
        setState({ text: SAMPLES[idx] }, { toast: 'Sample loaded into the Aurore Atelier.' });
        if (textArea) textArea.focus({ preventScroll: true });
      });
    });
    $$('[data-look-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var look = LOOK_MAP[b.dataset.lookApply];
        if (!look) return;
        var f = FACE_MAP[look.face];
        setState({ look: look.id, face: look.face, finish: 'flat', frame: 'bare', mode: 'card' }, { toast: 'Atelier set to ' + look.name + ' with ' + f.name + '.' });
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
    $$('[data-finder-try]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = PRESET_MAP[b.dataset.finderTry];
        if (!p) return;
        setState({ face: p.face, look: p.look, finish: p.finish, frame: p.frame, mode: p.mode, size: p.size }, { toast: 'Look loaded: ' + p.name + '.' });
        scrollToStage();
      });
    });
    $$('[data-glyph]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ch = b.dataset.glyph;
        copyText(ch, 'Copied: ' + ch);
      });
    });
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
    var shuffleBtn = $('[data-au-shuffle]');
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
    var printBtn = $('[data-print-proof]');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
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
