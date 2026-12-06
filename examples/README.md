# SVG-Beispiele

Alle Motive haben eine transparente Fläche und eine schwarze Silhouette mit physikalischen SVG-Abmessungen in Millimetern. Die längste Seite der Motivkontur misst jeweils 15 mm; die andere Seite wird proportional skaliert. Der viewBox liegt eng um das Motiv, ohne zusätzlichen Leerraum. Direkt in Ausstecherle hochladen.

1. [Stern](stern.svg)
2. [Raute](raute.svg) – einfache geschlossene Silhouette ohne innere Aussparungen.
3. [Herz](herz.svg)
4. [Kreis](kreis.svg)
5. [Oval](oval.svg)
6. [Kapsel](kapsel.svg) – senkrechte parallele Seiten, oben und unten jeweils ein Halbkreis; eine geschlossene Silhouette ohne Innenloch.
7. [Harry-Potter-Blitz](blitz.svg) – kantiger Zickzackblitz.
8. [Quadrat](quadrat.svg)
9. [Dreieck](dreieck.svg)
10. [Rechteck](rechteck.svg) – 400 × 260, mit geraden Seiten und rechten Winkeln.

11. [Penis](penis.svg) – stilisierte Silhouette ohne innere Aussparungen.
12. [Boobies](boobies.svg) – Breite, flache Brustkontur eng nach Bildvorlage mit weich geschwungener, geschlossener Oberkante und zwei inneren Nippel-Schneidkonturen. Ausnahme: 0,6 mm Wandstärke und je drei 0,8 mm breite Verbindungsstege auf Sockelhöhe (8 mm).

Das ältere Beispiel `schlange.svg` bleibt zusätzlich erhalten.

## Probelauf

`npm run examples` erzeugt die Beispiele erneut. `npm run example:stl` konvertiert die Stern-Silhouette mit den normalen Standardwerten und den folgenden Einstellungen:

| Einstellung | mm |
| --- | ---: |
| Konturbreite (Stern: längste Seite) | 15 |
| Wandhöhe über dem Sockel | 15 |
| Wandstärke | 1,5 |
| Beginn der Verjüngung über dem Sockel | 10 |
| Schneidkante | 0,1 |
| Sockelhöhe / Base thickness | 8 |
| Äußerer Sockelüberstand / Base margin | 6,5 |

Die Gesamthöhe ist 23 mm. „Base margin“ bezeichnet im Projekt den Überstand zusätzlich zur Wand. Mit 6,5 mm Überstand und 1,5 mm Wand beträgt die gesamte Breite des unteren Randes genau 8 mm. Die App-Standardwerte bleiben unverändert.

Der Probelauf verwendet das PNG derselben Stern-Geometrie, die auch `stern.svg` zugrunde liegt. Er prüft einen zusammenhängenden, geschlossenen Körper und schreibt [die STL](stern.stl) und [das Parameter- und Ergebnisprotokoll](stl-export.json).

Die 15 mm beziehen sich auf das Motiv, nicht auf den außen überstehenden Sockel. Die App verwendet beim Import ihre eigene Konturbreite; die mm-Angaben der SVG überschreiben diese Einstellung nicht automatisch.

## Zwölf STL-Ausgaben

`npm run examples:stl` liest die zwölf SVGs und schreibt die jeweils gleichnamige STL direkt daneben in diesen Ordner. Alle Motive haben 15 mm an der längsten Konturseite, 8 mm Sockelhöhe und 8 mm gesamte Sockelbreite. Bis auf Boobies gibt es keine inneren Aussparungen oder Verbindungsstege. Boobies hat zwei Nippel-Schneidkonturen mit je drei 0,8 mm breiten Stegen auf Sockelhöhe. Der Außenrand vergrößert die Abmessungen des Werkzeugs gegenüber dem Motiv. `stl-export.json` enthält Parameter und Prüfergebnisse aller zwölf Exporte.
