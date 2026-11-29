// Bereiche: G Obst&Gemüse, F Fleisch&Fisch, K Kühlregal, B Brot, T Trockenwaren&Konserven, W Gewürze&Öl, TK Tiefkühl, D Getränke&Wein, S Sonstiges
// Zutat: "Menge|Einheit|Name|Bereich|v"  (v = typischer Vorrat)
// q: fav = dein Lieblingsrezept, idee = deine Idee, vorschlag = Vorschlag von Claude
const RECIPES = [
// ===== Deine Lieblingsrezepte =====
{id:'gnocchi',n:'Gnocchi-Hack-Lauch-Auflauf',q:'fav',p:4,z:40,a:1,r:4,url:'https://emmikochteinfach.de/gnocchi-auflauf-mit-hackfleisch-und-lauch/',t:['ofen','hack','mealprep'],
i:['500|g|Gnocchi (Kühlregal)|K','500|g|Hackfleisch gemischt|F','2|Stk|Lauch|G','250|ml|Gemüsebrühe|W|v','100|g|Kräuterfrischkäse|K','100|g|Emmentaler|K','2|Zehe|Knoblauch|G','3|EL|Pflanzenöl|W|v','15|g|Butter|K','1|TL|Thymian getrocknet|W|v','0.25|TL|Cayennepfeffer|W|v','||Salz & Pfeffer|W|v'],
s:['Ofen auf 200 °C Ober-/Unterhitze vorheizen.','Lauch in feine Ringe schneiden, Knoblauch fein würfeln.','Gnocchi ungekocht in Öl und Butter ca. 5 Min. goldbraun braten, salzen und in eine Auflaufform geben.','Hackfleisch krümelig anbraten, salzen. Lauch, Knoblauch, Thymian und Cayenne zugeben und ca. 5 Min. mitdünsten.','Mit Brühe ablöschen, Frischkäse einrühren, kurz einköcheln und abschmecken.','Hack-Lauch-Masse mit den Gnocchi mischen, Emmentaler darüberstreuen und ca. 20 Min. überbacken.']},

{id:'kritharaki',n:'Kritharaki-Auflauf mit Hack & Feta',q:'fav',p:6,z:50,a:1,r:3.5,url:'https://emmikochteinfach.de/kritharaki-auflauf/',t:['ofen','hack','international','pasta','mealprep'],
i:['800|g|Geschälte Tomaten (Dose)|T','500|g|Hackfleisch gemischt|F','250|g|Kritharaki|T','1|Stk|Paprika|G','1|Stk|Zucchini|G','200|g|Feta|K','1.5|Stk|Rote Zwiebel|G','2|Zehe|Knoblauch|G','250|ml|Gemüsebrühe|W|v','1|EL|Tomatenmark|T|v','1|EL|Olivenöl|W|v','1|EL|Oregano getrocknet|W|v','1|TL|Paprikapulver edelsüß|W|v','0.5|TL|Kreuzkümmel|W|v','||Salz, Pfeffer, Cayenne|W|v'],
s:['Ofen auf 200 °C Ober-/Unterhitze vorheizen.','Zwiebeln in Ringe, Knoblauch fein würfeln, Paprika in Streifen, Zucchini in Scheiben schneiden, Feta würfeln.','Hack in Olivenöl krümelig anbraten, nach ca. 5 Min. Knoblauch und Tomatenmark kurz mitrösten.','Dosentomaten und Brühe zugeben, würzen und die Tomaten etwas zerdrücken.','Soße mit den rohen Kritharaki und der Hälfte des Fetas in der Form mischen, Gemüse darauf verteilen, restlichen Feta und Zwiebeln obenauf.','Ca. 30 Min. backen, bis die Nudeln gar sind.']},

{id:'paprikahaehnchen',n:'Paprika-Sahne-Hähnchen',q:'fav',p:4,z:45,a:1,r:null,url:'https://emmikochteinfach.de/paprika-sahne-haehnchen/',t:['ofen','gefluegel'],
i:['750|g|Hähnchenbrustfilet|F','3|Stk|Paprika|G','1|Stk|Zwiebel|G','100|g|Speckwürfel|F','2|Zehe|Knoblauch|G','250|ml|Sahne|K','250|ml|Hühnerbrühe|W|v','200|g|Schmand|K','2|EL|Tomatenmark|T|v','2|EL|Paprikapulver edelsüß|W|v','1|EL|Italienische Kräuter|W|v','1|EL|Mehl|W|v','1|EL|Pflanzenöl|W|v','||Salz, Pfeffer, Cayenne|W|v'],
note:'Beilage: Reis, Nudeln oder Baguette.',
s:['Ofen auf 180 °C Umluft vorheizen.','Zwiebel, Knoblauch und Speck würfeln, Paprika in Streifen schneiden.','Sahne, Brühe, Schmand, Tomatenmark und Gewürze zu einer Soße verrühren.','Hähnchen in einer ofenfesten Pfanne pro Seite ca. 3 Min. scharf anbraten, salzen, herausnehmen.','Zwiebel und Speck ca. 2 Min. braten, Knoblauch zugeben, mit Mehl bestäuben.','Paprika und Hähnchen in die Pfanne (oder Auflaufform), Soße darübergießen und ca. 25–30 Min. im Ofen garen.']},

{id:'spitzkohl',n:'Spitzkohlpfanne mit Hackfleisch',q:'fav',p:4,z:30,a:1,r:4,url:'https://emmikochteinfach.de/spitzkohlpfanne-mit-hackfleisch/',t:['pfanne','hack','gesund'],
i:['500|g|Rinderhackfleisch|F','1|Stk|Spitzkohl|G','2|Stk|Zwiebel|G','250|ml|Gemüsebrühe|W|v','2|EL|Tomatenmark|T|v','60|g|Crème fraîche|K','1|EL|Pflanzenöl|W|v','2|TL|Paprikapulver edelsüß|W|v','0.5|TL|Paprikapulver rosenscharf|W|v','||Salz|W|v'],
s:['Spitzkohl vom Strunk befreien und in ca. 2 cm große Stücke schneiden, Zwiebeln würfeln.','Hack in Öl bei hoher Hitze krümelig anbraten, leicht salzen.','Zwiebeln und Tomatenmark 1–2 Min. mitrösten.','Kohl zugeben, salzen und ca. 2 Min. anrösten, bis er zusammenfällt.','Brühe, Paprikapulver und Crème fraîche einrühren, halb zugedeckt ca. 10 Min. köcheln.','Abschmecken und mit einem Klecks Crème fraîche servieren.']},

{id:'currygeschnetzeltes',n:'Hähnchen-Curry-Geschnetzeltes',q:'fav',p:4,z:30,a:1,r:3,url:'https://emmikochteinfach.de/haehnchen-curry-geschnetzeltes/',t:['pfanne','gefluegel'],
i:['600|g|Hähnchenbrustfilet|F','1|Stk|Zwiebel|G','200|ml|Sahne|K','500|ml|Hühnerbrühe|W|v','2|TL|Currypulver|W|v','1|EL|Mehl|W|v','2|EL|Pflanzenöl|W|v','1|Bund|Petersilie|G','250|g|Reis|T','||Salz|W|v'],
s:['Reis nach Packung kochen. Zwiebel fein schneiden.','Hähnchen in feine Streifen schneiden, leicht salzen und in Öl ca. 3 Min. scharf anbraten.','Hitze reduzieren, Zwiebel glasig dünsten.','Mehl und Curry einrühren, kurz anschwitzen, mit Brühe ablöschen und aufkochen.','Sahne einrühren und ca. 10 Min. sämig einköcheln, abschmecken.','Mit Reis und Petersilie servieren.']},

{id:'gulasch',n:'Klassisches Rindergulasch',q:'fav',p:4,z:120,a:2,r:5,url:'https://emmikochteinfach.de/klassisches-rindergulasch/',t:['eintopf','fleisch','festtag','gaeste','mealprep','bayerisch'],
i:['600|g|Rindergulasch|F','400|ml|Rinderfond|T','300|g|Schalotten|G','200|ml|Rotwein trocken|D','2.5|EL|Tomatenmark|T|v','3|EL|Butterschmalz|W|v','1|Zehe|Knoblauch|G','1|Stk|Zitrone|G','2|TL|Paprikapulver edelsüß|W|v','0.5|TL|Majoran getrocknet|W|v','||Salz, Cayenne|W|v'],
note:'Deine Notiz: 1500 g Fleisch waren gerade so ausreichend für 5 Personen, also lieber großzügiger planen. Beilage: Spätzle, Knödel oder Nudeln. Schmeckt am nächsten Tag noch besser.',
s:['Fleisch 30 Min. vorher aus dem Kühlschrank nehmen, in ca. 3 cm Würfel schneiden.','Schalotten halbieren und in 1 EL Butterschmalz goldgelb anbraten, beiseitestellen.','Fleisch portionsweise in sehr heißem Butterschmalz scharf anbraten.','Alles zurück in den Topf, Tomatenmark kurz mitrösten, mit Rotwein ablöschen und auf ein Drittel einkochen.','Knoblauch, etwas Zitronenabrieb, Paprika, Majoran und Cayenne einrühren.','Fond angießen und zugedeckt ca. 1,5 Std. bei kleiner Hitze schmoren. Bei Bedarf zum Schluss ohne Deckel einkochen, abschmecken.']},

{id:'bifteki',n:'Bifteki mit Schafskäse',q:'fav',p:4,z:30,a:1,r:2,url:'https://emmikochteinfach.de/bifteki-griechische-frikadellen/',t:['pfanne','hack','international'],
i:['500|g|Rinderhackfleisch|F','100|g|Feta|K','2|Stk|Eier|K','1|Stk|Zwiebel|G','1|Bund|Petersilie|G','1|Bund|Oregano frisch|G','20|g|Semmelbrösel|T','1|Stk|Zitrone|G','1|TL|Kreuzkümmel|W|v','3|EL|Olivenöl|W|v','||Salz & Pfeffer|W|v'],
s:['Zwiebel fein würfeln und anschwitzen, Kräuter fein hacken.','Hack mit Zwiebel, Eiern, Semmelbröseln, Kräutern, Gewürzen und einem Spritzer Zitrone verkneten.','In ca. 12 Kugeln teilen, je ein Stück Feta hineindrücken, verschließen und flach drücken.','In Olivenöl bei mittlerer Hitze pro Seite ca. 6 Min. braten.']},

{id:'kohlrabischnitzel',n:'Kohlrabischnitzel',q:'fav',p:4,z:35,a:1,r:null,url:'https://emmikochteinfach.de/kohlrabischnitzel/',t:['pfanne','veggie','fruehling'],
i:['3|Stk|Kohlrabi|G','2|Stk|Eier|K','100|g|Semmelbrösel|T','60|g|Mehl|W|v','1|EL|Senf|W|v','1|Stk|Zitrone|G','||Pflanzenöl zum Braten|W|v','||Salz & Pfeffer|W|v'],
note:'Passt gut zu Kartoffelsalat oder Kräuterquark.',
s:['Kohlrabi schälen und in ca. 1 cm dicke Scheiben schneiden.','In Salzwasser ca. 5 Min. kochen, gut trocken tupfen, salzen und pfeffern.','Eier, Senf, Mehl und etwas Wasser glatt rühren, Semmelbrösel in einen zweiten Teller.','Scheiben erst durch die Eimasse, dann durch die Brösel ziehen.','In reichlich Öl pro Seite 3–5 Min. goldbraun braten, mit Zitrone servieren.']},

{id:'kaspressknoedel',n:'Kaspressknödel',q:'fav',p:4,z:40,a:2,r:4,url:'https://emmikochteinfach.de/kaspressknoedel/',t:['pfanne','veggie','bayerisch'],
i:['250|g|Knödelbrot|B','200|ml|Milch|K','150|g|Bergkäse|K','1|Bund|Petersilie|G','2|Stk|Eier|K','1|Stk|Zwiebel|G','1|Zehe|Knoblauch|G','2.5|EL|Butterschmalz|W|v','||Salz, Pfeffer, Muskat, Majoran|W|v'],
note:'Mit Salat oder in klarer Brühe servieren.',
s:['Zwiebel und Knoblauch würfeln, Petersilie hacken, Käse reiben oder würfeln.','Zwiebel und Knoblauch in etwas Butterschmalz glasig dünsten, Milch darin erwärmen.','Warme Milch über das Knödelbrot gießen und 10–15 Min. ziehen lassen.','Eier, Käse, Petersilie und Gewürze unterkneten.','Ca. 8 Knödel formen, flach drücken und in Butterschmalz pro Seite ca. 4 Min. goldbraun braten.']},

{id:'kichererbsencurry',n:'Schnelles Kichererbsen-Curry',q:'fav',p:4,z:25,a:1,r:2.5,url:'https://emmikochteinfach.de/schnelles-kichererbsen-curry/',t:['veggie','gesund','international','pfanne'],
i:['2|Dose|Kichererbsen|T','400|g|Geschälte Tomaten (Dose)|T','400|ml|Kokosmilch|T','50|g|Schalotten|G','5|g|Ingwer|G','2|Zehe|Knoblauch|G','2|TL|Currypulver|W|v','2|TL|Brauner Zucker|W|v','1|Stk|Zimtstange|W|v','1|Stk|Limette|G','1|Bund|Koriander|G','1.5|TL|Kreuzkümmel|W|v','2|EL|Olivenöl|W|v','250|g|Reis|T','||Salz, Pfeffer, Chiliflocken|W|v'],
s:['Kichererbsen abspülen. Schalotten und Knoblauch würfeln, Ingwer reiben.','Schalotten in Olivenöl glasig dünsten, Ingwer, Knoblauch und Gewürze samt Zimtstange ca. 30 Sek. mitdünsten.','Tomaten (zerdrückt), Kokosmilch und Kichererbsen zugeben, aufkochen und ca. 10 Min. offen einkochen.','Mit Salz, Pfeffer und Limettensaft abschmecken, mit Koriander und Reis servieren.']},

{id:'kartoffelbrokkoli',n:'Kartoffel-Brokkoli-Auflauf',q:'fav',p:4,z:45,a:1,r:3.5,url:'https://emmikochteinfach.de/kartoffel-brokkoli-auflauf/',t:['ofen','veggie'],
i:['1000|g|Brokkoli|G','800|g|Kartoffeln|G','200|ml|Sahne|K','150|g|Gouda|K','100|ml|Milch|K','50|g|Parmesan|K','1|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','2|TL|Gemüsebrühe (Pulver)|W|v','1|EL|Pflanzenöl|W|v','15|g|Butter|K','2|TL|Senf|W|v','||Salz, Pfeffer, Muskat, Majoran, Zitronensaft|W|v'],
s:['Ofen auf 180 °C Umluft vorheizen, Form einfetten.','Kartoffeln schälen und würfeln, Brokkoli in Röschen teilen.','Kartoffeln in wenig Salzwasser ca. 15 Min. garen, nach 10 Min. den Brokkoli zugeben.','Zwiebel und Knoblauch in Butter/Öl dünsten, mit Sahne und Milch ablöschen, mit Brühe, Senf und Gewürzen abschmecken.','Gemüse abgießen, in die Form geben, Soße darüber, Gouda und Parmesan darüberreiben.','Ca. 20–25 Min. goldbraun backen.']},

{id:'lachsgratin',n:'Lachs-Sahne-Gratin',q:'fav',p:4,z:35,a:1,r:3.5,url:'https://emmikochteinfach.de/lachs-sahne-gratin/',t:['ofen','fisch'],
i:['550|g|Lachsfilet|F','300|ml|Sahne|K','125|ml|Milch|K','1|Bund|Dill|G','2|EL|Tomatenmark|T|v','2|TL|Gemüsebrühe (Pulver)|W|v','2|TL|Senf|W|v','1|Stk|Zitrone|G','||Salz & Pfeffer|W|v'],
note:'Beilage: Reis, Kartoffeln oder Baguette.',
s:['Ofen auf 180 °C Ober-/Unterhitze vorheizen.','Lachs trocken tupfen, in die Form legen und kräftig salzen und pfeffern.','Sahne, Milch, Brühe, Tomatenmark, Senf, Zitronensaft, Pfeffer und gehackten Dill verrühren.','Soße über den Lachs gießen und ca. 25 Min. backen (TK-Lachs ca. 35 Min.).']},

{id:'filettopf',n:'Filettopf',q:'fav',p:4,z:45,a:2,r:4.5,url:'https://www.einfachmalene.de/filettopf-kochen/',t:['pfanne','fleisch','festtag','gaeste','mealprep'],
i:['800|g|Schweinefilet|F','100|g|Speckwürfel|F','2|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','3|Stk|Paprika|G','200|ml|Gemüsebrühe|W|v','200|ml|Sahne|K','150|g|Crème fraîche|K','1|EL|Tomatenmark|T|v','1|EL|Senf|W|v','1|EL|Butterschmalz|W|v','1|Bund|Petersilie|G','||Salz, Pfeffer, Speisestärke|W|v'],
note:'Beilage: Spätzle, Reis oder Nudeln. Lässt sich gut vorkochen, dann aber nur langsam erwärmen.',
s:['Filet von der weißen Haut befreien, salzen und pfeffern.','Paprika in Stücke schneiden, Zwiebeln und Knoblauch hacken.','Filet in Butterschmalz rundum ca. 10–12 Min. anbraten (innen leicht rosa), herausnehmen, Saft auffangen.','Speck, Zwiebeln und Knoblauch anbraten, Tomatenmark und Paprika kurz mitdünsten.','Mit Brühe ablöschen, Sahne, Crème fraîche und Bratensaft zugeben, kurz köcheln, mit Senf abschmecken.','Filet in Scheiben schneiden, in die Soße geben, mit Petersilie servieren.']},

{id:'spaetzlepfanne',n:'Spätzlepfanne mit Gemüse',q:'fav',p:4,z:30,a:1,r:4,url:'https://emmikochteinfach.de/spaetzlepfanne-mit-gemuese/',t:['pfanne','veggie'],
i:['600|g|Spätzle (Kühlregal)|K','500|g|Brokkoli|G','250|g|Champignons|G','150|ml|Sahne|K','1|Stk|Zwiebel|G','200|g|Möhren|G','100|g|Bergkäse|K','2|EL|Pflanzenöl|W|v','||Salz, Pfeffer, Muskat, Curry|W|v'],
s:['Zwiebel würfeln, Champignons in Scheiben, Möhren in dünne Scheiben, Brokkoli in kleine Röschen schneiden.','Spätzle in 1 EL Öl 4–5 Min. kräftig anbraten, beiseitestellen.','Gemüse im restlichen Öl mit den Gewürzen 8–10 Min. bei hoher Hitze braten.','Spätzle zurück in die Pfanne, Sahne einrühren und kurz aufkochen.','Mit geriebenem Bergkäse servieren.']},

{id:'kohlrabigemuese',n:'Kohlrabi-Kartoffelgemüse',q:'fav',p:4,z:35,a:1,r:3.5,url:'https://emmikochteinfach.de/kohlrabigemuese-mit-kartoffeln-und-moehren/',t:['veggie','gesund','fruehling'],
i:['4|Stk|Kohlrabi|G','500|g|Kartoffeln|G','300|g|Möhren|G','500|ml|Gemüsebrühe|W|v','200|g|Kräuterfrischkäse|K','2|EL|Speisestärke|W|v','1|Stk|Zitrone|G','||Salz, Pfeffer, Muskat|W|v'],
s:['Kohlrabi in Stifte, Kartoffeln in Würfel, Möhren in Scheiben schneiden.','Brühe aufkochen, Gemüse zugeben und zugedeckt ca. 20 Min. köcheln.','Stärke mit etwas Wasser anrühren, einrühren und kurz binden lassen.','Frischkäse unterrühren, mit Salz, Pfeffer, Muskat und Zitrone abschmecken.']},

{id:'hackbraten',n:'Klassischer Hackbraten',q:'fav',p:6,z:60,a:1,r:3.5,url:'https://emmikochteinfach.de/klassischer-hackbraten-im-ofen/',t:['ofen','hack','mealprep','bayerisch'],
i:['1000|g|Hackfleisch gemischt|F','125|ml|Milch|K','4|Scheiben|Toastbrot|B','3|Stk|Eier|K','2|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','2|EL|Senf|W|v','1|EL|Paprikapulver edelsüß|W|v','1|EL|Petersilie getrocknet|W|v','2|EL|Pflanzenöl|W|v','||Salz, Pfeffer, Muskat|W|v'],
note:'Dazu Kartoffelpüree oder Rahmgemüse. Reste schmecken kalt aufs Brot.',
s:['Ofen auf 180 °C Umluft vorheizen.','Toast würfeln und mit der Milch einweichen.','Zwiebeln und Knoblauch würfeln, in etwas Öl dünsten.','Hack, Brot, Zwiebeln, Eier, Senf und Gewürze zu einer kompakten Masse verkneten und zum Laib formen.','In einer gefetteten Form ca. 45–50 Min. backen (Kerntemperatur 72–75 °C).']},

{id:'gemueselasagne',n:'Gemüselasagne',q:'fav',p:4,z:50,a:2,r:null,url:'https://emmikochteinfach.de/gemueselasagne/',t:['ofen','veggie','pasta','mealprep'],
i:['12|Stk|Lasagneplatten|T','400|g|Brokkoli|G','1|Stk|Kohlrabi|G','1|Stk|Lauch|G','140|g|Möhren|G','1|Stk|Zwiebel|G','1|Stange|Staudensellerie|G','1|Zehe|Knoblauch|G','400|g|Passierte Tomaten|T','400|g|Geschälte Tomaten (Dose)|T','200|g|Schmand|K','100|g|Geriebener Käse|K','3|EL|Olivenöl|W|v','1|EL|Tomatenmark|T|v','1|EL|Senf|W|v','1|EL|Italienische Kräuter|W|v','||Salz, Zucker, Pfeffer|W|v'],
s:['Ofen auf 200 °C Ober-/Unterhitze vorheizen.','Gemüse sehr klein würfeln oder reiben, Brokkoli fein reiben.','Möhre, Zwiebel und Knoblauch in Olivenöl 2–3 Min. dünsten, restliches Gemüse kurz mitdünsten.','Tomatenmark und Senf anrösten, mit beiden Tomatensorten ablöschen, würzen und 10 Min. köcheln.','Abwechselnd Soße und Lasagneplatten schichten (4 Lagen), oben Schmand und Käse.','Ca. 30 Min. backen.']},

{id:'spargelpasta',n:'Spargel-Nudeln mit Zitronenbutter',q:'fav',p:4,z:30,a:1,r:null,url:'https://emmikochteinfach.de/pasta-mit-gruenem-spargel/',t:['veggie','pasta','fruehling'],
i:['400|g|Penne|T','500|g|Grüner Spargel|G','1|Stk|Zitrone|G','50|g|Pistazien|T','60|g|Butter|K','2|Zehe|Knoblauch|G','1|Bund|Basilikum|G','30|g|Parmesan|K','||Salz & Pfeffer|W|v'],
s:['Nudeln in Salzwasser kochen.','Pistazien grob hacken, Basilikum schneiden, Zitronenschale abreiben, Knoblauch fein schneiden.','Spargelenden abschneiden, Spargel schräg in Stücke schneiden und die letzten 5 Min. mit den Nudeln garen.','Knoblauch in Butter sanft dünsten (nicht bräunen).','Nudeln und Spargel in die Pfanne geben, Pistazien, Zitronenabrieb und Basilikum untermischen.','Mit Salz, Pfeffer und Zitronensaft abschmecken, mit Parmesan servieren.']},

{id:'wirsingeintopf',n:'Wirsingeintopf mit Hack & Kartoffeln',q:'fav',p:4,z:50,a:1,r:null,url:'',t:['eintopf','hack','winter','mealprep','bayerisch'],
i:['1|Stk|Wirsing|G','400|g|Hackfleisch gemischt|F','600|g|Kartoffeln|G','200|g|Möhren|G','1|Stk|Zwiebel|G','1|Zehe|Knoblauch|G','1000|ml|Gemüsebrühe|W|v','1|EL|Pflanzenöl|W|v','1|Bund|Petersilie|G','1|TL|Kümmel|W|v','||Salz, Pfeffer, Muskat, Majoran|W|v'],
note:'Eigenes Rezept (kein Link). Wird am zweiten Tag noch besser.',
s:['Wirsing vierteln, Strunk entfernen und in Streifen schneiden. Kartoffeln würfeln, Möhren in Scheiben, Zwiebel und Knoblauch würfeln.','Hack in Öl krümelig anbraten, Zwiebel und Knoblauch kurz mitbraten.','Kartoffeln, Möhren, Wirsing und Kümmel zugeben, mit Brühe auffüllen.','Zugedeckt ca. 25 Min. köcheln, bis die Kartoffeln weich sind.','Mit Salz, Pfeffer, Muskat und Majoran abschmecken, mit Petersilie servieren.']},

{id:'putenbraten',n:'Putenbraten',q:'fav',p:4,z:140,a:2,r:5,url:'https://www.kochbar.de/rezept/512677/Putenbraten.html',t:['ofen','gefluegel','festtag','gaeste'],
i:['1|Stk|Puten-Oberkeule|F','2|EL|Butterschmalz|W|v','1|Stk|Zwiebel|G','150|g|TK-Suppengemüse|TK','1|EL|Tomatenmark|T|v','1|Zehe|Knoblauch|G','100|ml|Rotwein trocken|D','200|ml|Gemüsebrühe|W|v','1|Stk|Zitrone|G','1|Bund|Rosmarin|G','||Salz, Pfeffer, Geflügelgewürz, Speisestärke|W|v'],
note:'Bei 2 Personen trotzdem die ganze Keule kaufen, der Rest schmeckt am nächsten Tag kalt oder aufgewärmt.',
s:['Ofen auf 180 °C vorheizen. Keule trocken tupfen, mit Salz, Pfeffer und Geflügelgewürz einreiben.','Im Bräter in Butterschmalz rundum kräftig anbraten.','Zwiebel und Suppengemüse mitrösten, Tomatenmark und Knoblauch kurz mitdünsten.','Mit Rotwein und Brühe ablöschen, Zitronenscheiben und Rosmarin zugeben.','Zugedeckt ca. 90 Min. garen, dann offen weitere 30 Min., dabei mit Sud übergießen.','Sud pürieren, ggf. mit Stärke binden und zum aufgeschnittenen Braten servieren.']},

// ===== Deine Ideen =====
{id:'schinkennudeln',n:'Schinkennudeln',q:'idee',p:2,z:25,a:1,r:null,url:'',t:['pfanne','pasta','bayerisch','rest'],
i:['250|g|Hörnchennudeln|T','150|g|Kochschinken|F','1|Stk|Zwiebel|G','3|Stk|Eier|K','20|g|Butter|K','50|g|Geriebener Käse|K','1|Bund|Schnittlauch|G','||Salz, Pfeffer, Muskat|W|v'],
note:'Dazu ein grüner Salat.',
s:['Nudeln in Salzwasser bissfest kochen.','Zwiebel und Schinken würfeln und in Butter anbraten.','Nudeln zugeben und ein paar Minuten mitbraten, bis sie leicht knusprig werden.','Eier verquirlen, würzen, darübergießen und unter Rühren stocken lassen.','Mit Käse und Schnittlauch bestreuen.']},

{id:'fischburger',n:'Fischburger',q:'idee',p:2,z:20,a:1,r:null,url:'',t:['fisch'],
i:['10|Stk|Fischstäbchen|TK','2|Stk|Burgersemmeln|B','4|EL|Remoulade|T','0.5|Stk|Eisbergsalat|G','0.5|Stk|Salatgurke|G','1|Stk|Rote Zwiebel|G','2|Scheiben|Cheddar (Scheiben)|K','||Pflanzenöl|W|v'],
s:['Fischstäbchen im Ofen oder in der Pfanne knusprig braten.','Burgersemmeln aufschneiden und kurz toasten.','Salat in Streifen, Gurke in Scheiben, Zwiebel in Ringe schneiden.','Semmeln mit Remoulade bestreichen, mit Salat, Fischstäbchen, Käse, Gurke und Zwiebel belegen.']},

{id:'wraps',n:'Hähnchen-Wraps mit Feta',q:'idee',p:2,z:25,a:1,r:null,url:'',t:['gefluegel','gesund'],
i:['4|Stk|Wraps (Tortilla)|B','300|g|Hähnchenbrustfilet|F','0.5|Stk|Eisbergsalat|G','0.5|Stk|Salatgurke|G','1|Stk|Paprika|G','1|Stk|Rote Zwiebel|G','100|g|Feta|K','150|g|Griechischer Joghurt|K','1|Zehe|Knoblauch|G','1|EL|Pflanzenöl|W|v','||Salz, Pfeffer, Paprikapulver|W|v'],
s:['Hähnchen in Streifen schneiden, würzen und in Öl ca. 6 Min. braten.','Salat, Gurke, Paprika und Zwiebel klein schneiden, Feta zerbröseln.','Joghurt mit gepresstem Knoblauch, Salz und Pfeffer verrühren.','Wraps kurz in der trockenen Pfanne erwärmen, mit Soße bestreichen, füllen und einrollen.']},

{id:'lachsofengemuese',n:'Lachs mit Ofengemüse',q:'idee',p:2,z:45,a:1,r:null,url:'',t:['ofen','fisch','gesund'],
i:['300|g|Lachsfilet|F','500|g|Kartoffeln|G','1|Stk|Zucchini|G','1|Stk|Paprika|G','1|Stk|Rote Zwiebel|G','200|g|Möhren|G','1|Stk|Zitrone|G','3|EL|Olivenöl|W|v','||Salz, Pfeffer, Rosmarin, Thymian|W|v'],
s:['Ofen auf 200 °C Ober-/Unterhitze vorheizen.','Kartoffeln halbieren, Gemüse in mundgerechte Stücke schneiden.','Mit Olivenöl, Salz, Pfeffer und Kräutern mischen und auf einem Blech ca. 20 Min. rösten.','Lachs salzen, auf das Gemüse legen, mit Zitronenscheiben belegen und 12–15 Min. weitergaren.']},

{id:'lachsnudeln',n:'Lachsnudeln in Sahnesoße',q:'idee',p:2,z:20,a:1,r:null,url:'',t:['fisch','pasta'],
i:['250|g|Bandnudeln|T','250|g|Lachsfilet|F','200|ml|Sahne|K','1|Stk|Zwiebel|G','1|Zehe|Knoblauch|G','1|Stk|Zitrone|G','1|Bund|Dill|G','20|g|Butter|K','||Salz & Pfeffer|W|v'],
s:['Nudeln in Salzwasser kochen.','Lachs in Würfel schneiden, Zwiebel und Knoblauch fein würfeln.','Zwiebel und Knoblauch in Butter glasig dünsten, Sahne zugeben und kurz einköcheln.','Lachswürfel in der Soße 3–4 Min. gar ziehen lassen.','Mit Zitronensaft, Salz, Pfeffer und Dill abschmecken, mit den Nudeln mischen.']},

{id:'sandwichtoast',n:'Sandwich-Toast',q:'idee',p:2,z:15,a:1,r:null,url:'',t:['rest'],
i:['8|Scheiben|Toastbrot|B','150|g|Kochschinken|F','4|Scheiben|Gouda (Scheiben)|K','20|g|Butter|K','0.5|Stk|Salatgurke|G','||Ketchup oder Senf|W|v'],
s:['Toastscheiben außen dünn mit Butter bestreichen.','Innen mit Schinken und Käse belegen, zuklappen.','Im Sandwichmaker oder in der Pfanne von beiden Seiten goldbraun toasten.','Mit Gurkenscheiben servieren.']},

{id:'thunfischsalat',n:'Thunfischsalat',q:'idee',p:2,z:15,a:1,r:null,url:'',t:['fisch','gesund'],
i:['2|Dose|Thunfisch (natur)|T','1|Stk|Rote Zwiebel|G','0.5|Stk|Salatgurke|G','1|Stk|Paprika|G','1|Dose|Mais (klein)|T','2|Stk|Eier|K','150|g|Griechischer Joghurt|K','1|EL|Mayonnaise|T','1|Stk|Zitrone|G','2|Stk|Brötchen|B','||Salz & Pfeffer|W|v'],
note:'Ohne Tomaten. Mit Brötchen, im Wrap oder auf Salat.',
s:['Eier hart kochen, abschrecken und würfeln.','Thunfisch abtropfen lassen, Zwiebel, Gurke und Paprika fein würfeln, Mais abgießen.','Joghurt, Mayo, Zitronensaft, Salz und Pfeffer verrühren.','Alles vermengen und kurz durchziehen lassen.']},

{id:'tomatefeta',n:'Spaghetti mit Ofen-Tomaten & Feta',q:'idee',p:2,z:30,a:1,r:null,url:'',t:['ofen','veggie','pasta'],
i:['250|g|Spaghetti|T','400|g|Kirschtomaten|G','200|g|Feta|K','2|Zehe|Knoblauch|G','3|EL|Olivenöl|W|v','1|Bund|Basilikum|G','||Salz, Pfeffer, Oregano, Chiliflocken|W|v'],
note:'Die Tomaten werden im Ofen geschmort, sind also nicht roh.',
s:['Ofen auf 200 °C vorheizen.','Kirschtomaten und Knoblauch in eine Form geben, Feta in die Mitte legen, mit Olivenöl, Oregano, Salz und Chili würzen.','Ca. 25 Min. backen, bis die Tomaten platzen.','Währenddessen Spaghetti kochen.','Feta und Tomaten zerdrücken und verrühren, Nudeln und Basilikum untermischen.']},

{id:'aglioolio',n:'Spaghetti Aglio e Olio',q:'idee',p:2,z:15,a:1,r:null,url:'',t:['veggie','pasta','international'],
i:['250|g|Spaghetti|T','4|Zehe|Knoblauch|G','6|EL|Olivenöl|W|v','1|Bund|Petersilie|G','40|g|Parmesan|K','||Salz, Chiliflocken|W|v'],
s:['Spaghetti in kräftig gesalzenem Wasser kochen, eine Tasse Nudelwasser aufheben.','Knoblauch in feine Scheiben schneiden und mit Chili im Olivenöl sanft goldgelb braten.','Nudeln tropfnass in die Pfanne geben, etwas Nudelwasser zugeben und schwenken.','Mit Petersilie und Parmesan servieren.']},

{id:'rigatonialforno',n:'Rigatoni al forno',q:'idee',p:4,z:60,a:2,r:null,url:'',t:['ofen','hack','pasta','international','mealprep','gaeste'],
i:['400|g|Rigatoni|T','500|g|Hackfleisch gemischt|F','1|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','100|g|Möhren|G','700|g|Passierte Tomaten|T','2|EL|Tomatenmark|T|v','125|g|Mozzarella|K','50|g|Parmesan|K','100|ml|Sahne|K','1|EL|Italienische Kräuter|W|v','2|EL|Olivenöl|W|v','||Salz, Pfeffer, Zucker|W|v'],
s:['Ofen auf 200 °C vorheizen. Rigatoni 3 Min. kürzer als angegeben kochen.','Zwiebel, Knoblauch und Möhre fein würfeln, mit dem Hack in Olivenöl anbraten.','Tomatenmark anrösten, passierte Tomaten, Sahne und Kräuter zugeben, 15 Min. köcheln und abschmecken.','Nudeln mit der Soße mischen, in eine Form geben, mit Mozzarella und Parmesan belegen.','Ca. 20 Min. goldbraun überbacken.']},

// ===== Vorschläge von Claude =====
{id:'ofenkartoffeln',n:'Ofenkartoffeln mit Kräuterquark',q:'vorschlag',p:2,z:55,a:1,r:null,url:'',t:['ofen','veggie','gesund'],
i:['800|g|Kartoffeln|G','250|g|Quark|K','100|g|Schmand|K','1|Bund|Schnittlauch|G','1|Zehe|Knoblauch|G','0.5|Stk|Salatgurke|G','2|EL|Olivenöl|W|v','||Salz, Pfeffer, Paprikapulver|W|v'],
s:['Ofen auf 200 °C vorheizen, große Kartoffeln gründlich waschen und halbieren.','Mit Olivenöl, Salz und Paprika einreiben und mit der Schnittfläche nach unten ca. 40 Min. backen.','Quark mit Schmand, Schnittlauch, Knoblauch, fein gewürfelter Gurke, Salz und Pfeffer verrühren.','Kartoffeln mit dem Kräuterquark servieren.']},

{id:'bauernfruehstueck',n:'Bauernfrühstück',q:'vorschlag',p:2,z:25,a:1,r:null,url:'',t:['pfanne','bayerisch','rest'],
i:['500|g|Kartoffeln|G','100|g|Speckwürfel|F','1|Stk|Zwiebel|G','4|Stk|Eier|K','50|ml|Milch|K','1|Bund|Schnittlauch|G','1|EL|Butterschmalz|W|v','||Salz & Pfeffer|W|v'],
note:'Ideal mit gekochten Kartoffeln vom Vortag. Dazu Gewürzgurken.',
s:['Gekochte Kartoffeln in Scheiben schneiden (frische vorher 20 Min. kochen).','Kartoffeln in Butterschmalz goldbraun braten, Speck und Zwiebel zugeben.','Eier mit Milch, Salz und Pfeffer verquirlen, darübergießen und stocken lassen.','Mit Schnittlauch bestreuen.']},

{id:'reispfanne',n:'Hähnchen-Brokkoli-Reispfanne',q:'vorschlag',p:2,z:30,a:1,r:null,url:'',t:['pfanne','gefluegel','gesund'],
i:['300|g|Hähnchenbrustfilet|F','150|g|Reis|T','300|g|Brokkoli|G','1|Stk|Paprika|G','1|Stk|Zwiebel|G','1|Zehe|Knoblauch|G','10|g|Ingwer|G','3|EL|Sojasauce|T','1|TL|Honig|T','2|EL|Pflanzenöl|W|v'],
s:['Reis nach Packung kochen.','Hähnchen in Streifen, Gemüse in mundgerechte Stücke schneiden, Knoblauch und Ingwer fein hacken.','Hähnchen in Öl scharf anbraten, herausnehmen.','Gemüse 5 Min. braten, Knoblauch und Ingwer kurz mitbraten.','Hähnchen und Reis zugeben, mit Sojasauce und Honig abschmecken.']},

{id:'kaesespaetzle',n:'Käsespätzle mit Röstzwiebeln',q:'vorschlag',p:2,z:30,a:1,r:null,url:'',t:['veggie','bayerisch','pfanne'],
i:['500|g|Spätzle (Kühlregal)|K','200|g|Bergkäse|K','2|Stk|Zwiebel|G','30|g|Butter|K','1|Bund|Schnittlauch|G','||Salz, Pfeffer, Muskat|W|v'],
note:'Dazu ein grüner Salat.',
s:['Zwiebeln in Ringe schneiden und in Butter langsam goldbraun rösten, herausnehmen.','Spätzle in der Pfanne erhitzen.','Lagenweise geriebenen Bergkäse unterheben, bis er schmilzt, mit Pfeffer und Muskat würzen.','Mit Röstzwiebeln und Schnittlauch servieren.']},

{id:'schweinebraten',n:'Schweinebraten mit Knödeln',q:'vorschlag',p:4,z:180,a:3,r:null,url:'',t:['ofen','fleisch','festtag','gaeste','bayerisch'],
i:['1200|g|Schweinebraten (Schulter mit Schwarte)|F','2|Stk|Zwiebel|G','1|Bund|Suppengrün|G','2|Zehe|Knoblauch|G','500|ml|Dunkles Bier|D','500|ml|Gemüsebrühe|W|v','1|Pck|Kartoffelknödel (Halb & Halb)|T','1|TL|Kümmel|W|v','||Salz, Pfeffer, Speisestärke|W|v'],
s:['Ofen auf 180 °C vorheizen. Schwarte rautenförmig einschneiden, Fleisch mit Salz, Pfeffer und Kümmel einreiben.','Zwiebeln, Suppengrün und Knoblauch grob schneiden und in einen Bräter geben, Fleisch mit der Schwarte nach unten daraufsetzen.','Mit etwas Brühe angießen und ca. 30 Min. garen, dann umdrehen.','Nach und nach Bier und Brühe angießen, Fleisch regelmäßig begießen und ca. 2 Std. weitergaren.','Für die Kruste die letzten 20 Min. auf 220 °C (Grill) stellen.','Soße abseihen, binden und abschmecken, Knödel nach Packung zubereiten.']},

{id:'rouladen',n:'Rinderrouladen',q:'vorschlag',p:4,z:150,a:3,r:null,url:'',t:['eintopf','fleisch','festtag','gaeste','bayerisch'],
i:['4|Stk|Rinderrouladen|F','8|Scheiben|Bacon|F','2|Stk|Gewürzgurken|T','3|Stk|Zwiebel|G','4|TL|Senf|W|v','1|Bund|Suppengrün|G','2|EL|Tomatenmark|T|v','250|ml|Rotwein trocken|D','500|ml|Rinderfond|T','2|EL|Butterschmalz|W|v','1|Glas|Rotkohl|T','1|Pck|Kartoffelknödel (Halb & Halb)|T','||Salz, Pfeffer, Speisestärke|W|v'],
s:['Rouladen flach klopfen, salzen, pfeffern und mit Senf bestreichen.','Mit Bacon, Zwiebelstreifen und Gurkenstreifen belegen, aufrollen und feststecken.','In Butterschmalz rundum scharf anbraten, herausnehmen.','Suppengrün und restliche Zwiebel anrösten, Tomatenmark kurz mitrösten, mit Rotwein ablöschen.','Fond zugeben, Rouladen hineinlegen und zugedeckt ca. 1,5–2 Std. schmoren.','Soße pürieren, binden und abschmecken. Mit Rotkohl und Knödeln servieren.']},

{id:'gyros',n:'Hähnchen-Gyros mit Tzatziki',q:'vorschlag',p:2,z:30,a:1,r:null,url:'',t:['pfanne','gefluegel','international'],
i:['400|g|Hähnchenbrustfilet|F','2|Stk|Zwiebel|G','2|TL|Gyrosgewürz|W|v','2|EL|Pflanzenöl|W|v','250|g|Griechischer Joghurt|K','0.5|Stk|Salatgurke|G','1|Zehe|Knoblauch|G','150|g|Reis|T','||Salz & Pfeffer|W|v'],
s:['Hähnchen in dünne Streifen schneiden, mit Gyrosgewürz und Öl mischen.','Für das Tzatziki die Gurke reiben, ausdrücken und mit Joghurt, Knoblauch und Salz verrühren.','Reis kochen.','Fleisch in einer heißen Pfanne portionsweise scharf anbraten, Zwiebelringe kurz mitbraten.','Mit Reis und Tzatziki servieren.']},

{id:'chili',n:'Chili con Carne',q:'vorschlag',p:4,z:60,a:1,r:null,url:'',t:['eintopf','hack','international','mealprep','gaeste'],
i:['500|g|Rinderhackfleisch|F','2|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','1|Stk|Paprika|G','800|g|Geschälte Tomaten (Dose)|T','1|Dose|Kidneybohnen|T','1|Dose|Mais (klein)|T','2|EL|Tomatenmark|T|v','250|ml|Gemüsebrühe|W|v','150|g|Schmand|K','250|g|Reis|T','2|EL|Pflanzenöl|W|v','||Salz, Kreuzkümmel, Chili, Paprikapulver, Oregano|W|v'],
s:['Zwiebeln, Knoblauch und Paprika würfeln.','Hack in Öl krümelig anbraten, Zwiebeln und Knoblauch mitbraten, Tomatenmark und Gewürze kurz mitrösten.','Tomaten, Brühe und Paprika zugeben und ca. 30 Min. köcheln.','Bohnen und Mais abspülen, zugeben und weitere 10 Min. köcheln, abschmecken.','Mit Reis und einem Klecks Schmand servieren.']},

{id:'kartoffelsuppe',n:'Kartoffelsuppe mit Wienern',q:'vorschlag',p:4,z:45,a:1,r:null,url:'',t:['eintopf','bayerisch','winter','mealprep'],
i:['1000|g|Kartoffeln|G','1|Bund|Suppengrün|G','1|Stk|Zwiebel|G','1000|ml|Gemüsebrühe|W|v','100|ml|Sahne|K','4|Stk|Wiener Würstchen|F','20|g|Butter|K','1|Bund|Petersilie|G','||Salz, Pfeffer, Majoran, Muskat|W|v'],
s:['Kartoffeln, Suppengrün und Zwiebel würfeln.','Zwiebel in Butter andünsten, Gemüse zugeben und mit Brühe auffüllen.','Ca. 20 Min. köcheln, dann grob pürieren (ein paar Stücke dürfen bleiben).','Sahne einrühren, mit Majoran, Muskat, Salz und Pfeffer abschmecken.','Würstchen in Scheiben schneiden und in der Suppe erwärmen, mit Petersilie servieren.']},

{id:'ofenhaehnchen',n:'Ofenhähnchen mit Rosmarinkartoffeln',q:'vorschlag',p:2,z:60,a:1,r:null,url:'',t:['ofen','gefluegel'],
i:['2|Stk|Hähnchenkeulen|F','600|g|Kartoffeln|G','1|Stk|Paprika|G','1|Stk|Rote Zwiebel|G','1|Stk|Zitrone|G','2|Zehe|Knoblauch|G','1|Bund|Rosmarin|G','2|EL|Olivenöl|W|v','||Salz, Pfeffer, Paprikapulver|W|v'],
s:['Ofen auf 200 °C vorheizen.','Keulen mit Öl, Salz, Paprika und Pfeffer einreiben.','Kartoffeln vierteln, Paprika und Zwiebel grob schneiden, mit Öl, Knoblauch und Rosmarin mischen.','Alles auf ein Blech geben, Zitronenviertel dazulegen.','Ca. 45 Min. backen, bis die Haut knusprig ist.']},

{id:'klopse',n:'Königsberger Klopse',q:'vorschlag',p:4,z:50,a:2,r:null,url:'',t:['hack','bayerisch'],
i:['500|g|Hackfleisch gemischt|F','1|Stk|Brötchen|B','1|Stk|Eier|K','1|Stk|Zwiebel|G','1000|ml|Gemüsebrühe|W|v','30|g|Butter|K','2|EL|Mehl|W|v','100|ml|Sahne|K','2|EL|Kapern|T','1|Stk|Zitrone|G','800|g|Kartoffeln|G','||Salz, Pfeffer|W|v'],
s:['Brötchen einweichen und ausdrücken, Zwiebel fein würfeln.','Hack mit Brötchen, Ei, Zwiebel, Salz und Pfeffer verkneten und Klößchen formen.','In siedender Brühe ca. 15 Min. gar ziehen lassen, herausnehmen. Kartoffeln kochen.','Mehl in Butter anschwitzen, mit ca. 500 ml Brühe und Sahne ablöschen und sämig köcheln.','Mit Kapern, Zitronensaft, Salz und Pfeffer abschmecken, Klopse darin erwärmen.']},

{id:'geschnetzeltes',n:'Rahmgeschnetzeltes mit Champignons',q:'vorschlag',p:2,z:30,a:1,r:null,url:'',t:['pfanne','fleisch'],
i:['400|g|Schweinegeschnetzeltes|F','200|g|Champignons|G','1|Stk|Zwiebel|G','150|ml|Sahne|K','100|ml|Gemüsebrühe|W|v','1|EL|Mehl|W|v','1|EL|Butterschmalz|W|v','1|Bund|Petersilie|G','400|g|Spätzle (Kühlregal)|K','||Salz & Pfeffer|W|v'],
s:['Fleisch in dünne Streifen schneiden, Champignons in Scheiben, Zwiebel würfeln.','Fleisch portionsweise in Butterschmalz scharf anbraten, herausnehmen.','Zwiebel und Pilze anbraten, mit Mehl bestäuben, mit Brühe und Sahne ablöschen.','Fleisch zurück in die Soße geben und kurz ziehen lassen, abschmecken.','Mit Spätzle und Petersilie servieren.']},

{id:'kuerbissuppe',n:'Kürbissuppe',q:'vorschlag',p:4,z:40,a:1,r:null,url:'',t:['eintopf','veggie','gesund','winter','mealprep'],
i:['1|Stk|Hokkaido-Kürbis|G','300|g|Kartoffeln|G','1|Stk|Zwiebel|G','10|g|Ingwer|G','1000|ml|Gemüsebrühe|W|v','200|ml|Kokosmilch|T','30|g|Kürbiskerne|T','1|EL|Pflanzenöl|W|v','||Salz, Pfeffer, Curry|W|v'],
s:['Kürbis entkernen und mit Schale würfeln, Kartoffeln und Zwiebel würfeln, Ingwer reiben.','Zwiebel und Ingwer in Öl andünsten, Kürbis und Kartoffeln kurz mitbraten.','Mit Brühe auffüllen und ca. 20 Min. weich köcheln.','Kokosmilch zugeben, fein pürieren und mit Curry, Salz und Pfeffer abschmecken.','Mit gerösteten Kürbiskernen servieren.']},

{id:'flammkuchen',n:'Flammkuchen',q:'vorschlag',p:2,z:25,a:1,r:null,url:'',t:['ofen','fleisch'],
i:['1|Pck|Flammkuchenteig (Kühlregal)|K','200|g|Schmand|K','100|g|Speckwürfel|F','1|Stk|Zwiebel|G','1|Bund|Schnittlauch|G','||Salz, Pfeffer, Muskat|W|v'],
s:['Ofen auf 220 °C Ober-/Unterhitze vorheizen.','Teig auf dem Blech ausrollen.','Schmand mit Salz, Pfeffer und Muskat verrühren und dünn aufstreichen.','Mit Zwiebelringen und Speck belegen und ca. 12–15 Min. knusprig backen.','Mit Schnittlauch bestreuen.']},

{id:'lasagne',n:'Klassische Lasagne',q:'vorschlag',p:4,z:90,a:2,r:null,url:'',t:['ofen','hack','pasta','mealprep','gaeste'],
i:['12|Stk|Lasagneplatten|T','500|g|Hackfleisch gemischt|F','1|Stk|Zwiebel|G','2|Zehe|Knoblauch|G','100|g|Möhren|G','1|Stange|Staudensellerie|G','700|g|Passierte Tomaten|T','2|EL|Tomatenmark|T|v','50|g|Butter|K','3|EL|Mehl|W|v','500|ml|Milch|K','100|g|Geriebener Käse|K','1|EL|Italienische Kräuter|W|v','||Salz, Pfeffer, Muskat|W|v'],
s:['Zwiebel, Knoblauch, Möhre und Sellerie fein würfeln, mit dem Hack anbraten.','Tomatenmark anrösten, passierte Tomaten und Kräuter zugeben, ca. 20 Min. köcheln.','Für die Béchamel Mehl in Butter anschwitzen, nach und nach Milch einrühren, mit Muskat und Salz würzen.','Ofen auf 180 °C vorheizen. Ragù, Béchamel und Platten in eine Form schichten, oben Béchamel und Käse.','Ca. 40 Min. backen und vor dem Anschneiden 10 Min. ruhen lassen.']},

{id:'schupfnudeln',n:'Schupfnudel-Sauerkraut-Pfanne',q:'vorschlag',p:2,z:25,a:1,r:null,url:'',t:['pfanne','bayerisch','winter'],
i:['500|g|Schupfnudeln (Kühlregal)|K','300|g|Sauerkraut|T','100|g|Speckwürfel|F','1|Stk|Zwiebel|G','1|EL|Butterschmalz|W|v','1|TL|Kümmel|W|v','||Salz & Pfeffer|W|v'],
s:['Zwiebel in Streifen schneiden.','Schupfnudeln in Butterschmalz rundum goldbraun braten, beiseiteschieben.','Speck und Zwiebel mitbraten.','Sauerkraut abtropfen lassen, mit dem Kümmel zugeben und ca. 5 Min. mitbraten, abschmecken.']},

{id:'pfannkuchen',n:'Pfannkuchen (süß oder herzhaft)',q:'vorschlag',p:2,z:25,a:1,r:null,url:'',t:['veggie','rest'],
i:['200|g|Mehl|W|v','3|Stk|Eier|K','400|ml|Milch|K','20|g|Butter|K','1|Glas|Apfelmus|T','||Salz, Zucker, Zimt|W|v'],
s:['Mehl, Eier, Milch und eine Prise Salz glatt rühren und 10 Min. quellen lassen.','Etwas Butter in einer Pfanne erhitzen und dünne Pfannkuchen ausbacken.','Mit Apfelmus und Zimt-Zucker servieren, herzhaft mit Schinken und Käse.']},

{id:'entenbrust',n:'Entenbrust mit Rotkohl & Knödeln',q:'vorschlag',p:2,z:45,a:2,r:null,url:'',t:['gefluegel','festtag','gaeste','winter','bayerisch'],
i:['2|Stk|Entenbrust|F','1|Glas|Rotkohl|T','1|Pck|Kartoffelknödel (Halb & Halb)|T','1|Stk|Orange|G','100|ml|Hühnerbrühe|W|v','1|TL|Honig|T','||Salz & Pfeffer, Speisestärke|W|v'],
s:['Ofen auf 120 °C vorheizen. Haut der Entenbrust rautenförmig einschneiden, salzen und pfeffern.','Mit der Hautseite nach unten in einer kalten Pfanne langsam ca. 8 Min. knusprig braten, wenden und 2 Min. braten.','Im Ofen ca. 15 Min. ziehen lassen (innen rosa).','Bratfett größtenteils abgießen, mit Orangensaft und Brühe ablöschen, Honig zugeben, einkochen und binden.','Rotkohl erwärmen, Knödel nach Packung zubereiten und alles mit der aufgeschnittenen Entenbrust servieren.']},

{id:'kaeselauchsuppe',n:'Käse-Lauch-Suppe mit Hack',q:'vorschlag',p:4,z:35,a:1,r:null,url:'',t:['eintopf','hack','gaeste','mealprep'],
i:['500|g|Hackfleisch gemischt|F','3|Stk|Lauch|G','1|Stk|Zwiebel|G','1000|ml|Gemüsebrühe|W|v','200|g|Schmelzkäse|K','100|ml|Sahne|K','1|EL|Pflanzenöl|W|v','1|Stk|Baguette|B','||Salz, Pfeffer, Muskat|W|v'],
note:'Der Partyklassiker, perfekt für viele Gäste.',
s:['Lauch in Ringe schneiden, Zwiebel würfeln.','Hack in Öl krümelig anbraten, Zwiebel und Lauch zugeben und kurz mitdünsten.','Mit Brühe auffüllen und ca. 15 Min. köcheln.','Schmelzkäse und Sahne einrühren, bis alles cremig ist, abschmecken.','Mit Baguette servieren.']}
];
