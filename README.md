# Fabians Küche

Rezepte auswählen, gemeinsame Auswahl für Fabian & Dominik, Einkaufsliste per WhatsApp verschicken.

**App:** https://fabianseitz29.github.io/fabians-kueche/ – in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## Aufbau
- `index.html` – Gerüst & Design, lädt die Skripte in dieser Reihenfolge: `config.js`, `data.js`, `data2.js`, `pics.js`, `data3.js`, `app.js`
- `app.js` – App-Logik (Filter, Auswahl, Einkaufsliste, WhatsApp, Abgleich mit dem Backend)
- `data.js` – Hauptgerichte (Lieblingsrezepte, eigene Ideen, erste Vorschläge) → `const RECIPES = [...]`
- `data2.js` – weitere Hauptgerichte → `RECIPES.push(...)`
- `data3.js` – Desserts, Kuchen & Plätzchen → `RECIPES.push(...)` (und Bilder `PICS.kuchen/dessert/plaetzchen`)
- `pics.js` – gezeichnete Bilder je Gerichtstyp (`PICS`) und Zuordnung Rezept → Bild (`KMAP`)
- `config.js` – Web-App-URL des Backends
- `backend/Code.gs` – Google Apps Script „Fabians Küche Backend“ (speichert im Google Sheet „Fabians Küche“, Blatt „Daten“)

## Gemeinsam (über das Backend)
Auswahl, Einkaufszettel (Häkchen & Extras), Bewertungen, eigene Rezepte, Vorrat, ausgeblendete Rezepte.

## Nur auf dem jeweiligen Handy
WhatsApp-Nummer, Standard-Portionen.

---

## Anleitung für Claude: Rezepte hinzufügen, ändern, entfernen

Fabian schickt neue Rezepte (Name, Link, Foto oder Zutatenliste) mit dem Hinweis „zu Fabians Küche hinzufügen“.

**Vorlieben:** meist für 2 Personen, keine rohen Tomaten (geschmorte/gekochte sind ok), Lieblingsquelle emmikochteinfach.de. Bei einem Link die echten Zutaten und Mengen übernehmen, Zubereitung in eigenen Worten (5–8 kurze Schritte).

**Wohin:** Neue Rezepte in eine neue Datei `data4.js` (bzw. die nächste freie Nummer) als `RECIPES.push({...},{...});` und in `index.html` direkt vor `<script src="app.js"></script>` einbinden. So bleiben die großen Dateien unangetastet. Ändern/Entfernen direkt in der Datei, in der das Rezept steht (nach `id:` suchen).

**Format eines Rezepts:**
```js
{id:'eindeutige-id', n:'Name', q:'idee', p:4, z:40, a:1, r:null, url:'https://…', t:['ofen','hack'], k:'auflauf',
 i:['500|g|Hackfleisch gemischt|F', '2|Stk|Zwiebel|G', '250|ml|Gemüsebrühe|W|v', '||Salz & Pfeffer|W|v'],
 note:'optionaler Hinweis',
 s:['Schritt 1', 'Schritt 2']}
```
- `q`: `fav` (Lieblingsrezept), `idee` (Fabians Idee), `vorschlag` (Vorschlag von Claude)
- `p`: Portionen laut Rezept (wird automatisch umgerechnet). Kuchen/Bleche: `p:1, pu:'Kuchen'` (oder `'Blech'`, `'Form'`, `'Torte'`) – dann wird pro Stück gerechnet statt pro Person
- `z`: Minuten gesamt (≤ 30 bekommt automatisch „Schnell“), `a`: Aufwand 1 leicht / 2 mittel / 3 aufwendig, `r`: Bewertung 1–5 oder `null`
- `t` (Kategorien): schnell, gesund, festtag, gaeste, ofen, pfanne, eintopf, pasta, veggie, fisch, gefluegel, fleisch, hack, mealprep, international, bayerisch, fruehling, winter, rest, dessert, kuchen, plaetzchen, weihnachten
- `k` (Bild): auflauf, pfanne, topf, pasta, braten, fisch, burger, schnitzel, knoedel, suess, bowl, tarte, salat, wrap, blech, kuchen, dessert, plaetzchen
- Zutat `'Menge|Einheit|Name|Bereich|v'`: Einheiten g, ml, Stk, EL, TL, Zehe, Bund, Dose, Pck, Glas, Stange, Scheiben (leere Menge = „nach Geschmack“). Bereiche: G Obst & Gemüse, F Fleisch & Fisch, K Kühlregal & Käse, B Brot, T Trockenwaren & Konserven, TK Tiefkühl, D Getränke & Wein, BA Backzutaten & Süßes, W Gewürze & Öl, S Sonstiges. `v` = typischer Vorrat (Salz, Gewürze, Öl, Mehl …). Gleiche Zutaten immer gleich benennen (z. B. „Zwiebel“, „Knoblauch“ in Zehe, „Sahne“ in ml, „Butter“ in g), damit sie auf dem Einkaufszettel zusammengerechnet werden.

**Vor dem Hochladen prüfen:** Datei mit Node laden (`RECIPES` ohne Fehler, keine doppelte `id`), danach jede hochgeladene Datei mit dem Original vergleichen (raw.githubusercontent.com) und die Live-Seite kurz aufrufen. Bewertungen, Auswahl und eigene Rezepte im Backend bleiben bei Updates erhalten.
