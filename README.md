# Das Netzarchiv - Konzept und Abgabehinweise

## Aufgabenbezug

Dieses Projekt erfüllt Übung 9 als kleines Online-Adventure-Game mit HTML, externer CSS-Datei und externer JavaScript-Datei. Es enthält eine Startseite mit Titelgrafik, eine Bedienungsanleitung, mehrere Entscheidungsmöglichkeiten, Inventar, Spielwerte, Zufallsproben und sieben verschiedene Enden. Inhaltlich geht es um ein fiktives Hochschularchiv zur Geschichte der Spider-Man-Comics.

## Konzept

**Logline:** Nach Mitternacht entdeckt die Spielerin oder der Spieler im Keller einer Hochschule ein Comic-Archiv. Ziel ist es, ein Dossier zur Geschichte der Spider-Man-Comics mit korrekten Quellen zu vervollständigen. Je nach Entscheidung wird daraus eine digitale Ausstellung, eine konservatorische Sperre, eine vertagte Recherche, eine geheime Variantensammlung, eine Wanderausstellung oder eine Audioführung.

**Erscheinungsbild:** Comic-Archiv-Atmosphäre mit Rot-Blau-Kontrasten, Papierfarben, Halftone-Anmutung und klaren Bedienflächen. Die UI bleibt bewusst einfach, damit die Entscheidungen im Vordergrund stehen.

## Sitemap / Flowdiagramm

```mermaid
flowchart TD
  A[Startseite: Das Netzarchiv] --> B[Foyer: Archivkarte finden]
  A --> N[Vorbereitung: Seminar-Notizen]
  A --> C[Magazin Ebene -3]
  N --> B
  N --> C
  B --> C
  B --> I[Foyer: Interview-Notiz]
  I --> C
  I --> N
  B --> E5[Ende: Recherche vertagt]
  C --> D[Comic-Archiv]
  C --> Z[Restaurierungsraum: UV-Folie finden]
  C --> L[Lesesaal: Katalogdaten]
  C --> E4[Ende: Rückzug]
  Z --> D
  L --> D
  L --> K[Kuratorennotiz]
  K --> D
  D --> T[Terminal]
  D --> R[Alarm]
  D --> Q[Kuratorische Spur]
  D --> O[Mündliche Geschichte]
  D --> E3[Geheimes Ende: Variantensammlung]
  Q --> T
  Q --> E6[Ende: Wanderausstellung]
  O --> T
  O --> E7[Ende: Stimmen im Archiv]
  R --> E4
  R --> E5
  T --> E1[Ende: Digitale Ausstellung]
  T --> E2[Ende: Bestand gerettet]
  T --> E6
  T --> E7
```

## Wireframes

### Desktop

```text
+------------------------------------------------+--------------------------+
|                                                |  ?   Neustart            |
|                                                |  Mut | Fokus | Glück     |
|          Titelgrafik / aktuelle Szene          |--------------------------|
|                                                |  Inventar                |
|                                                |--------------------------|
|  Kapitel                                       |  Entscheidung            |
|  Szenentitel                                   |  [Button]                |
|  Szenentext                                    |  [Button]                |
+------------------------------------------------+--------------------------+
```

### Mobil

```text
+------------------------------+
| Titelgrafik / Szene          |
| Kapitel, Titel, Text         |
+------------------------------+
| ? Neustart                   |
| Werte                        |
| Inventar                     |
| Entscheidungen               |
+------------------------------+
```

## Navigationskonzept

Das Spiel nutzt keine klassische Website-Navigation, sondern Entscheidungen als Navigation. Jeder Button führt zu einer neuen Szene, sammelt ein Inventarobjekt oder löst eine Prüfung aus. Das Manual ist über `?` erreichbar, der Neustart über `↻`.

## Spielinhalte

- Inventar: Archivkarte, UV-Folie, Quellenvermerk, Zeitleiste, Interview-Notiz
- Werte: Mut, Fokus, Glück
- Zufallsproben: riskanter Magazinzugang, Katalogrecherche, Variantensammlung, Wanderausstellung und Audioführung
- Enden: Digitale Ausstellung, Bestand gerettet, Variantensammlung, Rückzug, Recherche vertagt, Wanderausstellung, Stimmen im Archiv

## Verwendete Software und Hilfen

- HTML5, CSS3, JavaScript ohne Framework
- Generierte Titelgrafik per OpenAI Image Generation, ohne offizielle Spider-Man-Bildmotive, Logos oder Figurenabbildungen
- Aufgabenstellung: `https://github.com/oelna/hsma-html/blob/master/uebung_09.md`
- Unterstützung durch Codex bei Konzept, Code und Umsetzung

## Quellen

Die Titelgrafik wurde neu generiert und basiert nicht auf fremden Bilddateien. Die Erwähnung von Spider-Man dient als thematischer Bezug auf Comicgeschichte; es wurden keine offiziellen Bildmotive, Logos oder geschützten Figurenabbildungen verwendet. Die Seite nutzt Systemschriften und funktioniert ohne externe Abhängigkeiten.

## Abgabe

Für eine Online-Abgabe kann der Ordner `nebelarchiv` bei GitHub Pages, Uberspace oder einem anderen statischen Hoster veröffentlicht werden. Als Startdatei dient `index.html`.
