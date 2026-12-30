/* Bell Type Exchange controller - page-scoped to /bell-font/. No user text is ever sent anywhere. */
(function () {
  'use strict';
  var DATA = {"FACES":[{"id":"baskervville","name":"Baskervville","css":"\"Baskervville\"","stack":"\"Baskervville\", Baskerville, Georgia, serif","kind":"serif","weight":400},{"id":"libre-caslon-display","name":"Libre Caslon Display","css":"\"Libre Caslon Display\"","stack":"\"Libre Caslon Display\", \"Times New Roman\", serif","kind":"serif","weight":400},{"id":"playfair-display","name":"Playfair Display","css":"\"Playfair Display\"","stack":"\"Playfair Display\", Georgia, \"Times New Roman\", serif","kind":"serif","weight":700},{"id":"old-standard-tt","name":"Old Standard TT","css":"\"Old Standard TT\"","stack":"\"Old Standard TT\", \"Times New Roman\", serif","kind":"serif","weight":400},{"id":"prata","name":"Prata","css":"\"Prata\"","stack":"\"Prata\", Georgia, serif","kind":"serif","weight":400},{"id":"archivo","name":"Archivo","css":"\"Archivo\"","stack":"\"Archivo\", \"Arial Narrow\", \"Segoe UI\", sans-serif","kind":"grotesque","weight":700},{"id":"public-sans","name":"Public Sans","css":"\"Public Sans\"","stack":"\"Public Sans\", \"Segoe UI\", Arial, sans-serif","kind":"grotesque","weight":700},{"id":"ibm-plex-sans","name":"IBM Plex Sans","css":"\"IBM Plex Sans\"","stack":"\"IBM Plex Sans\", \"Segoe UI\", Arial, sans-serif","kind":"grotesque","weight":700},{"id":"work-sans","name":"Work Sans","css":"\"Work Sans\"","stack":"\"Work Sans\", \"Segoe UI\", Arial, sans-serif","kind":"grotesque","weight":700},{"id":"montserrat","name":"Montserrat","css":"\"Montserrat\"","stack":"\"Montserrat\", \"Arial Black\", \"Segoe UI\", sans-serif","kind":"geometric","weight":800},{"id":"la-belle-aurore","name":"La Belle Aurore","css":"\"La Belle Aurore\"","stack":"\"La Belle Aurore\", \"Segoe Script\", cursive","kind":"script","weight":400},{"id":"parisienne","name":"Parisienne","css":"\"Parisienne\"","stack":"\"Parisienne\", \"Segoe Script\", cursive","kind":"script","weight":400}],"LOOKS":[{"id":"directory-paper","name":"Directory Paper","group":"directory-paper","theme":"light","face":"baskervville","bg":"#F3EEE1","panel":"#FBF7EC","bar":"#E8E0CD","ink":"#14202E","dim":"#3D4A5C","accent":"#0B5D66","accent2":"#B23A1C","fill":"#B23A1C","outline":"#14202E","shadow":"#0B5D66","hi":"#FAF9F4","lo":"#8D8A83"},{"id":"manila-stock","name":"Manila Stock","group":"directory-paper","theme":"light","face":"baskervville","bg":"#F6E9C9","panel":"#FCF4DE","bar":"#EBD9AE","ink":"#22190D","dim":"#57472E","accent":"#1D4E79","accent2":"#A03A12","fill":"#A03A12","outline":"#1A120A","shadow":"#1D4E79","hi":"#FCF7EA","lo":"#8F8775"},{"id":"newsprint-grey","name":"Newsprint Grey","group":"directory-paper","theme":"light","face":"old-standard-tt","bg":"#E9E7E0","panel":"#F6F5F0","bar":"#DAD7CE","ink":"#17181A","dim":"#484B50","accent":"#0E5C66","accent2":"#A83A14","fill":"#A83A14","outline":"#111214","shadow":"#0E5C66","hi":"#F7F6F3","lo":"#878682"},{"id":"proof-card","name":"Proof Card","group":"directory-paper","theme":"light","face":"prata","bg":"#F8F5EC","panel":"#FFFFFF","bar":"#EBE6D8","ink":"#15171C","dim":"#454A52","accent":"#1D4E9E","accent2":"#B03A14","fill":"#1D4E9E","outline":"#070F1A","shadow":"#B03A14","hi":"#FCFBF8","lo":"#908E89"},{"id":"oxblood-ledger","name":"Oxblood Ledger","group":"directory-paper","theme":"light","face":"playfair-display","bg":"#F4E7E2","panel":"#FBF2EE","bar":"#E9D3CC","ink":"#24120F","dim":"#5A3B36","accent":"#7A1F2B","accent2":"#1D4E79","fill":"#A62A38","outline":"#1A0C0A","shadow":"#1D4E79","hi":"#FBF6F4","lo":"#8E8683"},{"id":"sepia-carbon","name":"Sepia Carbon","group":"directory-paper","theme":"light","face":"libre-caslon-display","bg":"#F1E8D8","panel":"#FAF4E8","bar":"#E3D6BF","ink":"#1E1A14","dim":"#51493C","accent":"#6B4A16","accent2":"#1F4E79","fill":"#7A5212","outline":"#17130D","shadow":"#1F4E79","hi":"#FAF6F0","lo":"#8C877D"},{"id":"exchange-teal","name":"Exchange Teal","group":"exchange-booth","theme":"light","face":"archivo","bg":"#E4F0EE","panel":"#F3FAF8","bar":"#CDE4E0","ink":"#0E2426","dim":"#34555A","accent":"#0B5D66","accent2":"#A63A14","fill":"#0B5D66","outline":"#08181A","shadow":"#A63A14","hi":"#F5F9F9","lo":"#848B8A"},{"id":"mint-telephone","name":"Mint Telephone","group":"exchange-booth","theme":"light","face":"public-sans","bg":"#E6F5EC","panel":"#F5FCF8","bar":"#CDE8D8","ink":"#0F2118","dim":"#37574A","accent":"#15614A","accent2":"#A83A14","fill":"#15614A","outline":"#0A1710","shadow":"#A83A14","hi":"#F6FBF8","lo":"#858E89"},{"id":"yellow-directory","name":"Yellow Directory","group":"exchange-booth","theme":"light","face":"archivo","bg":"#FBF2CB","panel":"#FFFAE3","bar":"#F2E2A4","ink":"#221B08","dim":"#5A4C25","accent":"#1D4E79","accent2":"#A63412","fill":"#A63412","outline":"#1A1406","shadow":"#1D4E79","hi":"#FDFAEB","lo":"#928C76"},{"id":"cream-switchboard","name":"Cream Switchboard","group":"exchange-booth","theme":"light","face":"ibm-plex-sans","bg":"#F5F0E2","panel":"#FDFAF1","bar":"#E8DFC9","ink":"#1A1C1E","dim":"#4A4E52","accent":"#1E4E79","accent2":"#A23A14","fill":"#A23A14","outline":"#14161A","shadow":"#1E4E79","hi":"#FBF9F4","lo":"#8E8B83"},{"id":"sky-jack","name":"Sky Jack","group":"exchange-booth","theme":"light","face":"work-sans","bg":"#E6F0FB","panel":"#F5FAFF","bar":"#CFE1F5","ink":"#0E1A2B","dim":"#3A4E66","accent":"#1D4E9E","accent2":"#A63A14","fill":"#1D4E9E","outline":"#070F1A","shadow":"#A63A14","hi":"#F6F9FD","lo":"#858B92"},{"id":"blueprint-booth","name":"Blueprint Booth","group":"exchange-booth","theme":"light","face":"work-sans","bg":"#DFEAF4","panel":"#EEF6FC","bar":"#C5D8E8","ink":"#0D1B28","dim":"#34495C","accent":"#0B4E86","accent2":"#9E3A14","fill":"#0B4E86","outline":"#06111B","shadow":"#9E3A14","hi":"#F3F7FB","lo":"#81888E"},{"id":"avocado-enamel","name":"Avocado Enamel","group":"kitchen-table","theme":"light","face":"archivo","bg":"#E4EAC8","panel":"#F2F5DE","bar":"#CFD8A8","ink":"#1B200F","dim":"#464D2F","accent":"#7A4B00","accent2":"#9E3A12","fill":"#9A5214","outline":"#161A0A","shadow":"#7A4B00","hi":"#F5F7EA","lo":"#848874"},{"id":"mustard-table","name":"Mustard Table","group":"kitchen-table","theme":"light","face":"montserrat","bg":"#F7E8B8","panel":"#FDF5D8","bar":"#EBD58E","ink":"#221B08","dim":"#58491F","accent":"#7A3E12","accent2":"#1E4E79","fill":"#A04A12","outline":"#1A1406","shadow":"#1E4E79","hi":"#FCF6E4","lo":"#8F876B"},{"id":"burnt-diner","name":"Burnt Diner","group":"kitchen-table","theme":"light","face":"baskervville","bg":"#F9E6D6","panel":"#FEF5EC","bar":"#F0D2BA","ink":"#26150A","dim":"#5C4430","accent":"#A63A0C","accent2":"#1F4E79","fill":"#A63A0C","outline":"#1C0F07","shadow":"#1F4E79","hi":"#FDF6EF","lo":"#90857C"},{"id":"cream-napkin","name":"Cream Napkin","group":"kitchen-table","theme":"light","face":"playfair-display","bg":"#F8F1E4","panel":"#FFFBF3","bar":"#EBE0CC","ink":"#1D1913","dim":"#51493B","accent":"#8A4312","accent2":"#1E4D6E","fill":"#8A4312","outline":"#15120D","shadow":"#1E4D6E","hi":"#FCFAF5","lo":"#908C84"},{"id":"recipe-card","name":"Recipe Card","group":"kitchen-table","theme":"light","face":"la-belle-aurore","bg":"#FBF3E9","panel":"#FFFBF5","bar":"#F0E1CE","ink":"#221A12","dim":"#57493C","accent":"#B03A14","accent2":"#1F5A8A","fill":"#B03A14","outline":"#1A130D","shadow":"#1F5A8A","hi":"#FDFAF7","lo":"#928D87"},{"id":"olive-fridge","name":"Olive Fridge","group":"kitchen-table","theme":"light","face":"montserrat","bg":"#E6E9D2","panel":"#F4F6E6","bar":"#D2D7B6","ink":"#1A1E0E","dim":"#454B30","accent":"#3F5A12","accent2":"#9A3E12","fill":"#4F5E14","outline":"#12150A","shadow":"#9A3E12","hi":"#F6F7EE","lo":"#85877A"},{"id":"purple-bell","name":"Purple Bell","group":"purple-counter","theme":"light","face":"montserrat","bg":"#EDE6F7","panel":"#F8F4FE","bar":"#DCD0EF","ink":"#1B1230","dim":"#4D4166","accent":"#5B2A9E","accent2":"#B02E6A","fill":"#6A35B0","outline":"#0B0716","shadow":"#B02E6A","hi":"#F8F6FC","lo":"#89858F"},{"id":"bell-purple","name":"Bell Purple","group":"purple-counter","theme":"light","face":"montserrat","bg":"#F0E9F4","panel":"#FAF6FC","bar":"#E0D3E8","ink":"#1E1426","dim":"#52445E","accent":"#6A2E8E","accent2":"#A63A14","fill":"#6A2E8E","outline":"#0D0812","shadow":"#A63A14","hi":"#F9F7FB","lo":"#8B878E"},{"id":"salsa-red","name":"Salsa Red","group":"purple-counter","theme":"light","face":"archivo","bg":"#FBE8E2","panel":"#FEF5F2","bar":"#F2CEC4","ink":"#26110C","dim":"#5E3A32","accent":"#B02E1B","accent2":"#1E4E79","fill":"#B02E1B","outline":"#1A0B08","shadow":"#1E4E79","hi":"#FDF6F4","lo":"#928783"},{"id":"lime-truck","name":"Lime Truck","group":"purple-counter","theme":"light","face":"montserrat","bg":"#EFF6D6","panel":"#F9FCEB","bar":"#DDE9B4","ink":"#1B210C","dim":"#49522F","accent":"#4F6A12","accent2":"#A63412","fill":"#4F6A12","outline":"#10150A","shadow":"#A63412","hi":"#F9FCEF","lo":"#8B8F7C"},{"id":"menu-cream","name":"Menu Cream","group":"purple-counter","theme":"light","face":"playfair-display","bg":"#F8F0DF","panel":"#FFFBF1","bar":"#ECDFC6","ink":"#201A0F","dim":"#564A37","accent":"#5B2A9E","accent2":"#A63A14","fill":"#A63A14","outline":"#17110A","shadow":"#5B2A9E","hi":"#FCF9F3","lo":"#908B81"},{"id":"hot-pink","name":"Hot Pink","group":"purple-counter","theme":"light","face":"montserrat","bg":"#FBE9F0","panel":"#FEF5F9","bar":"#F4D0DF","ink":"#25101B","dim":"#5C3A4C","accent":"#A62064","accent2":"#1D4E79","fill":"#A62064","outline":"#190A12","shadow":"#1D4E79","hi":"#FDF7F9","lo":"#92878B"},{"id":"night-operator","name":"Night Operator","group":"night-operator","theme":"dark","face":"archivo","bg":"#0E1114","panel":"#161B20","bar":"#1E252C","ink":"#F3EBDC","dim":"#BCC2C7","accent":"#E3B34C","accent2":"#62D3B4","fill":"#F3EBDC","outline":"#05070A","shadow":"#E3B34C","hi":"#A3A5A6","lo":"#080A0C"},{"id":"brass-plate","name":"Brass Plate","group":"night-operator","theme":"dark","face":"playfair-display","bg":"#14110A","panel":"#1F1A0F","bar":"#2C2415","ink":"#FAF1DC","dim":"#CBB994","accent":"#E8B33A","accent2":"#8FD1C4","fill":"#E8B33A","outline":"#070602","shadow":"#B07A14","hi":"#A6A5A2","lo":"#0C0A06"},{"id":"bakelite","name":"Bakelite","group":"night-operator","theme":"dark","face":"baskervville","bg":"#14100E","panel":"#1F1916","bar":"#2C231F","ink":"#F7EFE8","dim":"#C7B6AB","accent":"#E39A5C","accent2":"#8FD1C4","fill":"#F7EFE8","outline":"#070504","shadow":"#E39A5C","hi":"#A6A4A3","lo":"#0C0908"},{"id":"fuse-box","name":"Fuse Box","group":"night-operator","theme":"dark","face":"ibm-plex-sans","bg":"#101214","panel":"#191C1F","bar":"#24282C","ink":"#F0F2F4","dim":"#AEB5BC","accent":"#FF8A5C","accent2":"#8FD1C4","fill":"#F0F2F4","outline":"#060708","shadow":"#FF8A5C","hi":"#A4A5A6","lo":"#090A0C"},{"id":"after-hours","name":"After Hours","group":"night-operator","theme":"dark","face":"baskervville","bg":"#0F1116","panel":"#181B22","bar":"#222630","ink":"#EFEFF4","dim":"#B0B4C2","accent":"#B48CFF","accent2":"#FFB454","fill":"#EFEFF4","outline":"#05060A","shadow":"#B48CFF","hi":"#A4A5A6","lo":"#090A0D"},{"id":"telegraph","name":"Telegraph","group":"night-operator","theme":"dark","face":"old-standard-tt","bg":"#12100C","panel":"#1C1913","bar":"#28241B","ink":"#F5EEDF","dim":"#C4B9A4","accent":"#D9B36A","accent2":"#7FD1B9","fill":"#D9B36A","outline":"#060503","shadow":"#7FD1B9","hi":"#A5A4A3","lo":"#0A0907"},{"id":"night-booth","name":"Night Booth","group":"nineties-bell","theme":"dark","face":"montserrat","bg":"#0F0B1A","panel":"#181128","bar":"#231A3A","ink":"#F5F0FF","dim":"#B9ACDC","accent":"#FF5FA2","accent2":"#5BE7FF","fill":"#5BE7FF","outline":"#05030C","shadow":"#FF5FA2","hi":"#A4A2A8","lo":"#09060F"},{"id":"vcr-blue","name":"VCR Blue","group":"nineties-bell","theme":"dark","face":"montserrat","bg":"#08111F","panel":"#101D33","bar":"#172947","ink":"#EAF3FF","dim":"#A6B9D9","accent":"#6FB4FF","accent2":"#FFC266","fill":"#EAF3FF","outline":"#04070D","shadow":"#6FB4FF","hi":"#A1A5AA","lo":"#050A12"},{"id":"locker-teal","name":"Locker Teal","group":"nineties-bell","theme":"dark","face":"archivo","bg":"#08171A","panel":"#0F2429","bar":"#163238","ink":"#E9F7F5","dim":"#A3C2BE","accent":"#5FE0C2","accent2":"#FFB454","fill":"#5FE0C2","outline":"#040A0B","shadow":"#FFB454","hi":"#A1A7A8","lo":"#050D0F"},{"id":"midnight-purple","name":"Midnight Purple","group":"nineties-bell","theme":"dark","face":"montserrat","bg":"#0D0A18","panel":"#16102A","bar":"#21193C","ink":"#F3EEFF","dim":"#B4A8D8","accent":"#B48CFF","accent2":"#FF8FC2","fill":"#F3EEFF","outline":"#05040A","shadow":"#B48CFF","hi":"#A3A2A7","lo":"#08060E"},{"id":"arcade-violet","name":"Arcade Violet","group":"nineties-bell","theme":"dark","face":"montserrat","bg":"#120B1E","panel":"#1C1230","bar":"#281A44","ink":"#F3ECFF","dim":"#B9ABD9","accent":"#B48CFF","accent2":"#FFB454","fill":"#B48CFF","outline":"#06030C","shadow":"#FFB454","hi":"#A5A2AA","lo":"#0A0611"},{"id":"twilight-purple","name":"Twilight Purple","group":"nineties-bell","theme":"dark","face":"la-belle-aurore","bg":"#17101C","panel":"#22182A","bar":"#30223A","ink":"#F8F0FA","dim":"#C9B6CF","accent":"#FF9AD5","accent2":"#8FD1C4","fill":"#FF9AD5","outline":"#08050A","shadow":"#8FD1C4","hi":"#A7A4A9","lo":"#0D0910"}],"FINISHES":[{"id":"flat","name":"Clean Ink","note":"Solid fill, no stroke or shadow."},{"id":"press","name":"Letterpress","note":"Fill with a 1px highlight and shade like ink pressed into paper."},{"id":"outline","name":"Plate Outline","note":"2px outline around the fill."},{"id":"stack","name":"Stamp Block","note":"Plate outline plus an 8-step rubber-stamp shadow."}],"MODES":[{"id":"poster","name":"Poster","note":"Centered display text, wrapped to the card."},{"id":"directory","name":"Directory","note":"Left aligned listing with a ruled caption row."},{"id":"nameplate","name":"Nameplate","note":"Caption above, rule below, centered text between."}],"FRAMES":[{"id":"bare","name":"Bare Sheet","note":"No frame marks: text on the palette."},{"id":"index","name":"Index Card","note":"Rounded inner rule with a punch mark."},{"id":"tab","name":"Directory Tab","note":"Thumb-index tab on the top edge."},{"id":"panel","name":"Switchboard Panel","note":"Inset double border with corner jacks."}],"SIZES":[40,64,96],"SAMPLES":["BELL TYPE","EXCHANGE 1938","SEE DIRECTORY","NIGHT OPERATOR"],"PRESET_GROUPS":[{"id":"directory-classic","name":"Directory Classic","blurb":"Eight print-room looks: serif mastheads, letterpress cards and directory columns on paper stocks."},{"id":"exchange-booth","name":"Exchange Booth","blurb":"Eight teal, mint and yellow telephone-company looks: exchange rules, mint cards and directory tabs."},{"id":"kitchen-table","name":"Kitchen Table","blurb":"Eight 1970s kitchen looks in avocado, mustard, burnt orange, cream and olive."},{"id":"purple-counter","name":"Purple Counter","blurb":"Eight fast-food counter looks: purple bells, salsa red, lime truck, paper menu and hot pink. Original palettes, no brand marks."},{"id":"night-operator","name":"Night Operator","blurb":"Eight dark switchboard looks in bakelite, brass, mint, amber and cold grey."},{"id":"nineties-bell","name":"Nineties Bell","blurb":"Eight dark neon looks for 90s TV titles, lockers, mixtapes and arcade cards."}],"PRESETS":[{"id":"foundry-roman","group":"directory-classic","name":"Foundry Roman","face":"baskervville","look":"directory-paper","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"title-page","group":"directory-classic","name":"Title Page","face":"playfair-display","look":"manila-stock","finish":"press","frame":"index","mode":"poster","size":96},{"id":"book-jacket","group":"directory-classic","name":"Book Jacket","face":"libre-caslon-display","look":"directory-paper","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"old-style-column","group":"directory-classic","name":"Old Style Column","face":"old-standard-tt","look":"newsprint-grey","finish":"press","frame":"bare","mode":"directory","size":40},{"id":"press-proof","group":"directory-classic","name":"Press Proof","face":"prata","look":"proof-card","finish":"outline","frame":"index","mode":"poster","size":64},{"id":"caption-line","group":"directory-classic","name":"Caption Line","face":"archivo","look":"directory-paper","finish":"flat","frame":"bare","mode":"directory","size":40},{"id":"masthead-1788","group":"directory-classic","name":"Masthead 1788","face":"playfair-display","look":"oxblood-ledger","finish":"flat","frame":"bare","mode":"poster","size":96},{"id":"footnote","group":"directory-classic","name":"Footnote","face":"la-belle-aurore","look":"manila-stock","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"exchange-1938","group":"exchange-booth","name":"Exchange 1938","face":"archivo","look":"exchange-teal","finish":"outline","frame":"tab","mode":"directory","size":64},{"id":"area-code","group":"exchange-booth","name":"Area Code","face":"public-sans","look":"exchange-teal","finish":"flat","frame":"bare","mode":"directory","size":40},{"id":"long-distance","group":"exchange-booth","name":"Long Distance","face":"ibm-plex-sans","look":"mint-telephone","finish":"stack","frame":"index","mode":"poster","size":64},{"id":"yellow-directory","group":"exchange-booth","name":"Yellow Directory","face":"archivo","look":"yellow-directory","finish":"flat","frame":"tab","mode":"poster","size":96},{"id":"phone-book-bold","group":"exchange-booth","name":"Phone Book Bold","face":"public-sans","look":"yellow-directory","finish":"stack","frame":"tab","mode":"directory","size":96},{"id":"operator-id","group":"exchange-booth","name":"Operator ID","face":"ibm-plex-sans","look":"cream-switchboard","finish":"press","frame":"index","mode":"nameplate","size":64},{"id":"collect-call","group":"exchange-booth","name":"Collect Call","face":"work-sans","look":"exchange-teal","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"teal-booth","group":"exchange-booth","name":"Teal Booth","face":"archivo","look":"mint-telephone","finish":"outline","frame":"bare","mode":"poster","size":96},{"id":"avocado-toast","group":"kitchen-table","name":"Avocado Toast","face":"archivo","look":"avocado-enamel","finish":"stack","frame":"bare","mode":"poster","size":96},{"id":"mustard-jar","group":"kitchen-table","name":"Mustard Jar","face":"montserrat","look":"mustard-table","finish":"flat","frame":"bare","mode":"poster","size":96},{"id":"burnt-orange","group":"kitchen-table","name":"Burnt Orange","face":"baskervville","look":"burnt-diner","finish":"press","frame":"index","mode":"poster","size":96},{"id":"table-setting","group":"kitchen-table","name":"Table Setting","face":"playfair-display","look":"cream-napkin","finish":"outline","frame":"bare","mode":"poster","size":64},{"id":"recipe-card","group":"kitchen-table","name":"Recipe Card","face":"la-belle-aurore","look":"recipe-card","finish":"flat","frame":"index","mode":"poster","size":64},{"id":"diner-sign","group":"kitchen-table","name":"Diner Sign","face":"montserrat","look":"burnt-diner","finish":"stack","frame":"bare","mode":"poster","size":96},{"id":"retro-kitchen","group":"kitchen-table","name":"Retro Kitchen","face":"work-sans","look":"mustard-table","finish":"stack","frame":"index","mode":"nameplate","size":64},{"id":"paper-doily","group":"kitchen-table","name":"Paper Doily","face":"parisienne","look":"cream-napkin","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"purple-bell","group":"purple-counter","name":"Purple Bell","face":"montserrat","look":"purple-bell","finish":"stack","frame":"bare","mode":"poster","size":96},{"id":"midnight-bell","group":"purple-counter","name":"Midnight Bell","face":"montserrat","look":"purple-bell","finish":"outline","frame":"bare","mode":"poster","size":96},{"id":"hot-sauce","group":"purple-counter","name":"Hot Sauce","face":"archivo","look":"salsa-red","finish":"stack","frame":"bare","mode":"directory","size":64},{"id":"lime-truck","group":"purple-counter","name":"Lime Truck","face":"montserrat","look":"lime-truck","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"bell-mark","group":"purple-counter","name":"Bell Mark","face":"montserrat","look":"bell-purple","finish":"flat","frame":"index","mode":"nameplate","size":64},{"id":"neon-cantina","group":"purple-counter","name":"Neon Cantina","face":"montserrat","look":"hot-pink","finish":"outline","frame":"bare","mode":"poster","size":64},{"id":"paper-menu","group":"purple-counter","name":"Paper Menu","face":"playfair-display","look":"menu-cream","finish":"flat","frame":"index","mode":"poster","size":64},{"id":"late-night","group":"purple-counter","name":"Late Night","face":"montserrat","look":"menu-cream","finish":"stack","frame":"bare","mode":"poster","size":96},{"id":"night-operator","group":"night-operator","name":"Night Operator","face":"archivo","look":"night-operator","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"brass-plate","group":"night-operator","name":"Brass Plate","face":"playfair-display","look":"brass-plate","finish":"outline","frame":"index","mode":"poster","size":64},{"id":"bakelite","group":"night-operator","name":"Bakelite","face":"baskervville","look":"bakelite","finish":"press","frame":"bare","mode":"poster","size":96},{"id":"fuse-box","group":"night-operator","name":"Fuse Box","face":"ibm-plex-sans","look":"fuse-box","finish":"stack","frame":"bare","mode":"directory","size":64},{"id":"switchboard","group":"night-operator","name":"Switchboard","face":"public-sans","look":"night-operator","finish":"flat","frame":"bare","mode":"directory","size":40},{"id":"after-hours","group":"night-operator","name":"After Hours","face":"baskervville","look":"after-hours","finish":"outline","frame":"bare","mode":"poster","size":96},{"id":"morse-line","group":"night-operator","name":"Morse Line","face":"work-sans","look":"fuse-box","finish":"flat","frame":"bare","mode":"directory","size":40},{"id":"telegraph","group":"night-operator","name":"Telegraph","face":"old-standard-tt","look":"telegraph","finish":"press","frame":"index","mode":"poster","size":96},{"id":"saturday-tv","group":"nineties-bell","name":"Saturday TV","face":"montserrat","look":"night-booth","finish":"outline","frame":"bare","mode":"poster","size":96},{"id":"vhs-promo","group":"nineties-bell","name":"VHS Promo","face":"montserrat","look":"vcr-blue","finish":"stack","frame":"index","mode":"poster","size":96},{"id":"teen-sitcom","group":"nineties-bell","name":"Teen Sitcom","face":"playfair-display","look":"twilight-purple","finish":"stack","frame":"bare","mode":"poster","size":64},{"id":"lockers","group":"nineties-bell","name":"Lockers","face":"archivo","look":"locker-teal","finish":"flat","frame":"bare","mode":"directory","size":64},{"id":"mixtape","group":"nineties-bell","name":"Mixtape","face":"la-belle-aurore","look":"twilight-purple","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"arcade-card","group":"nineties-bell","name":"Arcade Card","face":"montserrat","look":"arcade-violet","finish":"outline","frame":"bare","mode":"poster","size":96},{"id":"slumber-party","group":"nineties-bell","name":"Slumber Party","face":"parisienne","look":"midnight-purple","finish":"flat","frame":"bare","mode":"poster","size":64},{"id":"pep-rally","group":"nineties-bell","name":"Pep Rally","face":"work-sans","look":"night-booth","finish":"stack","frame":"bare","mode":"poster","size":96}],"DEFAULT_STATE":{"text":"BELL TYPE","face":"baskervville","look":"directory-paper","finish":"press","frame":"bare","mode":"poster","size":64}};
  var FACES = DATA.FACES, LOOKS = DATA.LOOKS, FINISHES = DATA.FINISHES, MODES = DATA.MODES, FRAMES = DATA.FRAMES;
  var SIZES = DATA.SIZES, SAMPLES = DATA.SAMPLES, PRESET_GROUPS = DATA.PRESET_GROUPS, PRESETS = DATA.PRESETS;
  var KEY_STATE = 'ff-bell-state', KEY_PINS = 'ff-bell-pins', KEY_THEME = 'ff-bell-theme';
  var MAX_TEXT = 200, MAX_PINS = 3;
  var DEFAULT_STATE = { text: 'BELL TYPE', face: 'baskervville', look: 'directory-paper', finish: 'press', frame: 'bare', mode: 'poster', size: 64 };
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
    var el = $('[data-bx-toast]');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-on'); }, 2800);
  }

  /* Theme: light Directory Paper is the default, dark Night Operator is the toggle. */
  var themeBtn = $('[data-bx-theme]');
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? 'Switch to Directory Paper light theme' : 'Switch to Night Operator dark theme');
      var label = $('[data-bx-theme-label]', themeBtn);
      if (label) label.textContent = dark ? 'Directory light' : 'Night Operator';
    }
    var meta = document.getElementById('bx-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#0E1114' : '#F3EEE1');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet(KEY_THEME, JSON.stringify(next));
    });
  }

  /* Lab elements */
  var stage = $('#bx-stage'), posterEl = $('#bx-poster'), dirEl = $('#bx-dir'), nameEl = $('#bx-name');
  var stageMeta = $('#bx-stage-meta'), chromeTitle = $('#bx-chrome-title'), chromeTag = $('#bx-chrome-tag');
  var textArea = $('#bx-text'), countEl = $('#bx-count');
  var faceSel = $('#bx-face'), lookSel = $('#bx-look');
  var pinGrid = $('#bx-pin-grid'), pinCount = $('#bx-pin-count');
  var transparentBox = $('#bx-transparent');
  var presetRoot = $('#bx-presets');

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
    stage.style.setProperty('--bx-face', face.stack);
    stage.style.setProperty('--bx-face-weight', String(face.weight));
    stage.style.setProperty('--bx-face-size', state.size + 'px');
    if (posterEl) posterEl.textContent = state.text;
    if (dirEl) dirEl.textContent = state.text;
    if (nameEl) nameEl.textContent = state.text;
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
      empty.className = 'bx-pin-empty';
      empty.textContent = 'No pins yet. Set up the Bell Type Exchange above and choose "Pin current". Up to three proofs sit side by side here so you can compare faces, finishes, palettes, layouts and sizes without losing your place.';
      pinGrid.appendChild(empty);
      return;
    }
    pins.forEach(function (pin, index) {
      var face = FACE_MAP[pin.face], look = LOOK_MAP[pin.look], finish = FINISH_MAP[pin.finish], frame = FRAME_MAP[pin.frame], mode = MODE_MAP[pin.mode];
      var card = document.createElement('article');
      card.className = 'bx-pin';
      card.dataset.look = look.id;
      card.dataset.finish = finish.id;

      var pinScreen = document.createElement('div');
      pinScreen.className = 'bx-pin-screen';
      pinScreen.style.setProperty('--bx-pin-face', face.stack);
      pinScreen.style.setProperty('--bx-pin-weight', String(face.weight));
      pinScreen.style.setProperty('--bx-pin-size', Math.min(pin.size, 48) + 'px');
      var text = document.createElement('p');
      text.className = 'bx-pin-text bx-art' + (pin.mode === 'directory' ? ' is-directory' : '');
      text.textContent = pin.text || '(empty text)';
      pinScreen.appendChild(text);

      var body = document.createElement('div');
      body.className = 'bx-pin-body';
      var title = document.createElement('p');
      title.className = 'bx-pin-title';
      title.textContent = face.name + ' · ' + finish.name;
      var sub = document.createElement('p');
      sub.className = 'bx-pin-sub';
      sub.textContent = look.name + ' · ' + frame.name + ' · ' + mode.name + ' · ' + pin.size + 'px';
      var actions = document.createElement('div');
      actions.className = 'bx-pin-actions';
      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'bx-pin-btn';
      loadBtn.textContent = 'Load';
      loadBtn.setAttribute('aria-label', 'Load pin ' + (index + 1) + ' into the Bell Type Exchange');
      loadBtn.addEventListener('click', function () {
        state = sanitizeState({ text: pin.text, face: pin.face, look: pin.look, finish: pin.finish, frame: pin.frame, mode: pin.mode, size: pin.size });
        saveState();
        render();
        toast('Pin ' + (index + 1) + ' loaded into the Bell Type Exchange.');
        scrollToStage();
      });
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'bx-pin-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', 'Remove pin ' + (index + 1));
      removeBtn.addEventListener('click', function () {
        pins.splice(index, 1);
        savePins();
        renderPins();
        toast('Pin removed. Compare tray: ' + pins.length + ' / ' + MAX_PINS + '.');
        var btns = pinGrid ? pinGrid.querySelectorAll('.bx-pin-btn') : [];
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
    var sampleText = 'BELL TYPE';
    PRESET_GROUPS.forEach(function (group, gi) {
      var wrap = document.createElement('div');
      wrap.className = 'bx-preset-group';
      wrap.dataset.presetGroup = group.id;
      var head = document.createElement('div');
      head.className = 'bx-preset-group-head';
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
      grid.className = 'bx-preset-grid';
      PRESETS.filter(function (p) { return p.group === group.id; }).forEach(function (p) {
        var face = FACE_MAP[p.face], look = LOOK_MAP[p.look], finish = FINISH_MAP[p.finish], mode = MODE_MAP[p.mode];
        var card = document.createElement('article');
        card.className = 'bx-preset';
        card.dataset.look = look.id;
        card.dataset.finish = finish.id;
        var screen = document.createElement('div');
        screen.className = 'bx-preset-screen';
        screen.style.setProperty('--bx-preset-face', face.stack);
        screen.style.setProperty('--bx-preset-weight', String(face.weight));
        var sample = document.createElement('p');
        sample.className = 'bx-preset-sample bx-art' + (p.mode === 'directory' ? ' is-directory' : '');
        sample.textContent = sampleText;
        screen.appendChild(sample);
        var body = document.createElement('div');
        body.className = 'bx-preset-body';
        var name = document.createElement('p');
        name.className = 'bx-preset-name';
        name.textContent = p.name;
        var meta = document.createElement('p');
        meta.className = 'bx-preset-meta';
        meta.textContent = face.name + ' · ' + look.name + ' · ' + finish.name + ' · ' + mode.name + ' · ' + p.size + 'px';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bx-btn';
        btn.dataset.presetApply = p.id;
        btn.textContent = 'Try this style';
        btn.setAttribute('aria-label', 'Try the ' + p.name + ' style in the Bell Type Exchange');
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
    if (finish.id === 'press') {
      out += '\ntext-shadow: -1px -1px 0 ' + look.hi + ', 1px 1px 0 ' + look.lo + ';';
    } else if (finish.id === 'outline') {
      out += '\n-webkit-text-stroke: 2px ' + look.outline + ';\npaint-order: stroke fill;';
    } else if (finish.id === 'stack') {
      out += '\n-webkit-text-stroke: 2px ' + look.outline + ';\npaint-order: stroke fill;';
      var sh = [];
      for (var i = 1; i <= 8; i++) sh.push(i + 'px ' + i + 'px 0 ' + look.shadow);
      out += '\ntext-shadow: ' + sh.join(', ') + ';';
    }
    return out;
  }

  /* ---------- PNG export (2x, palette background or transparent) ---------- */
  var exporting = false;
  var FOOTER = 'fancyfonty.com/bell-font/';
  var UI_FONT = '"Libre Franklin", "Segoe UI", Arial, sans-serif';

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
    function pass(color, dx, dy, stroke) {
      if (stroke) { ctx.lineWidth = o.strokeW; ctx.strokeStyle = look.outline; ctx.strokeText(text, x + dx, y + dy); }
      ctx.fillStyle = color;
      ctx.fillText(text, x + dx, y + dy);
    }
    setArtFont(ctx, face, px);
    if (finishId === 'flat') {
      pass(look.fill, 0, 0, false);
    } else if (finishId === 'press') {
      var off = Math.max(1, Math.round(px * 0.022));
      ctx.fillStyle = look.hi; ctx.fillText(text, x - off, y - off);
      ctx.fillStyle = look.lo; ctx.fillText(text, x + off, y + off);
      pass(look.fill, 0, 0, false);
    } else if (finishId === 'outline') {
      pass(look.fill, 0, 0, true);
    } else if (finishId === 'stack') {
      for (var i = 8; i >= 1; i--) {
        ctx.lineWidth = o.strokeW; ctx.strokeStyle = look.shadow; ctx.strokeText(text, x + i * o.step, y + i * o.step);
        ctx.fillStyle = look.shadow; ctx.fillText(text, x + i * o.step, y + i * o.step);
      }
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
    var rawText = state.text.replace(/[ \t]+$/gm, '') || 'BELL TYPE';
    var transparent = !!(transparentBox && transparentBox.checked);
    var scale = 2, basePx = state.size * scale;
    var pad = Math.max(36, Math.round(basePx * 0.4));
    var captionPx = Math.max(16, Math.round(basePx * 0.22));
    var footerPx = Math.max(15, Math.round(basePx * 0.2));
    var step = Math.max(1, Math.round(basePx / 64));
    var blockOff = finish.id === 'stack' ? step * 8 : 0;
    var bleed = Math.round(basePx * 0.04) + blockOff;
    var measure = document.createElement('canvas').getContext('2d');
    exporting = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

    function draw() {
      try {
        var px = basePx;
        var maxW = Math.round(basePx * 8.5);
        setArtFont(measure, face, px);
        var lines = [];
        rawText.split('\n').forEach(function (line) { lines = lines.concat(wrapWords(measure, line, maxW)); });
        if (!lines.length) lines = ['BELL TYPE'];
        var truncated = lines.length > 18;
        if (truncated) lines = lines.slice(0, 18);
        var lineH = Math.round(px * 1.12);
        var rowH = lineH;
        var lineW = lines.map(function (l) { return measure.measureText(l).width; });
        var contentW = Math.ceil(Math.max.apply(null, lineW.concat([px * 2])));
        setUiFont(measure, 700, captionPx);
        var dirCap = 'NAME · EXCHANGE · NUMBER';
        var nameCap = 'BELL TYPE EXCHANGE · EST. 2026';
        var dirCapW = measure.measureText(dirCap).width;
        var nameCapW = measure.measureText(nameCap).width;
        var ruleW = mode.id === 'nameplate' ? Math.round(basePx * 1.1) : 0;
        var ruleH = mode.id === 'nameplate' ? Math.max(3, Math.round(basePx * 0.035)) : 0;
        var capRow = mode.id === 'directory' || mode.id === 'nameplate' ? Math.round(captionPx * 1.75) : 0;
        var ruleGap = mode.id === 'nameplate' ? Math.round(basePx * 0.14) : 0;
        if (mode.id === 'directory') contentW = Math.max(contentW, Math.ceil(dirCapW));
        if (mode.id === 'nameplate') contentW = Math.max(contentW, Math.ceil(nameCapW), ruleW);
        var contentH = Math.ceil(capRow + lines.length * rowH + ruleGap + ruleH);
        var metaText = ('BELL TYPE EXCHANGE / ' + mode.name + ' / ' + face.name + ' / ' + finish.name + ' / ' + look.name).toUpperCase();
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
        if (mode.id === 'directory') {
          setUiFont(ctx, 700, captionPx);
          ctx.fillStyle = look.accent;
          ctx.fillText(dirCap, pad, y);
          y += capRow;
          ctx.fillStyle = look.accent;
          ctx.fillRect(pad, contentTop + Math.round(captionPx * 1.35), contentW, Math.max(1, Math.round(captionPx * 0.08)));
        } else if (mode.id === 'nameplate') {
          setUiFont(ctx, 700, captionPx);
          ctx.fillStyle = look.dim;
          ctx.fillText(nameCap, pad + Math.round((contentW - nameCapW) / 2), y);
          y += capRow;
        }
        var o = { strokeW: Math.max(4, Math.round(px * 0.06)), step: step };
        lines.forEach(function (line, i) {
          var tx = mode.id === 'directory' ? pad : pad + Math.round((contentW - lineW[i]) / 2);
          paintArt(ctx, face, look, finish.id, px, line, tx, y, o);
          y += rowH;
        });
        if (mode.id === 'nameplate') {
          y += ruleGap;
          var seg = Math.max(8, Math.round(basePx * 0.12)), gap = Math.max(4, Math.round(basePx * 0.07));
          var rx0 = pad + Math.round((contentW - ruleW) / 2);
          ctx.fillStyle = look.accent;
          for (var rx = rx0; rx < rx0 + ruleW; rx += seg + gap) ctx.fillRect(rx, y, Math.min(seg, rx0 + ruleW - rx), ruleH);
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
        var name = 'bell-font-' + look.id + '-' + face.id + '-' + mode.id + '.png';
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
        document.fonts.load('600 ' + captionPx + 'px "Libre Franklin"').catch(function () {}),
        document.fonts.load('500 ' + footerPx + 'px "Libre Franklin"').catch(function () {})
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
        setState({ text: SAMPLES[idx] }, { toast: 'Sample loaded into the Bell Type Exchange.' });
        if (textArea) textArea.focus({ preventScroll: true });
      });
    });
    $$('[data-look-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var look = LOOK_MAP[b.dataset.lookApply];
        if (!look) return;
        var f = FACE_MAP[look.face];
        setState({ look: look.id, face: look.face, finish: 'press', frame: 'bare', mode: 'poster' }, { toast: 'Exchange set to ' + look.name + ' with ' + f.name + '.' });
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
    var shuffleBtn = $('[data-bx-shuffle]');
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
