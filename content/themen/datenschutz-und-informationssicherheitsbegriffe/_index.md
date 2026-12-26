---
title: "Begriffe und Instrumente im Datenschutz und in der Informationssicherheit"
date: 2026-12-26
lastmod: 2026-12-26
description: "Systematische Übersicht und Abgrenzung zentraler Begriffe und Instrumente im Datenschutz und in der Informationssicherheit: Schutzbedarfsanalyse, Risikobeurteilung, DSFA, TOM, Datenschutzkonzept, Bearbeitungsreglement, ISMS, ISO 27001 sowie die Pflicht zum Einbezug von Datenschutzbeauftragten bei neuen IT-Vorhaben."
tags: ["Datenschutz", "Datensicherheit", "Informationssicherheit", "ISMS", "Schutzbedarfsanalyse", "Risikobeurteilung", "DSFA", "Datenschutzkonzept", "Bearbeitungsreglement", "Datenschutzberater", "ISG", "DSG"]
typ: grundlage
kurz: "In der Praxis werden Begriffe wie Schutzbedarfsanalyse, Risikobeurteilung, Datenschutz-Folgenabschätzung (DSFA), Datenschutzkonzept, Bearbeitungsreglement und ISMS oft nebeneinander oder synonym verwendet, obschon sie unterschiedliche Zwecke, Perspektiven und Rechtsgrundlagen haben. Diese Übersicht ordnet die Begriffe in der Reihenfolge eines typischen IT-Vorhabens, trennt Datenschutzrecht (DSG/DSV) von Informationssicherheitsrecht (ISG/ISV) und zeigt, wann Datenschutzbeauftragte zwingend beizuziehen sind."
sachgebiete:
  - grundrechte
  - personenrecht
  - verwaltungsrecht
  - verwaltungsverfahren
normen:
  - { gesetz: bv, art: art-013 }
  - { gesetz: dsg, art: art-007 }
  - { gesetz: dsg, art: art-008 }
  - { gesetz: dsg, art: art-010 }
  - { gesetz: dsg, art: art-012 }
  - { gesetz: dsg, art: art-022 }
  - { gesetz: dsg, art: art-023 }
  - { gesetz: dsg, art: art-024 }
stichworte: ["Schutzbedarfsanalyse", "ISMS", "Datensicherheit", "Informationssicherheit", "Risikobeurteilung", "Risikomanagement", "DSFA", "Datenschutz-Folgenabschätzung", "Datenschutzkonzept", "ISDS-Konzept", "Bearbeitungsreglement", "Verzeichnis der Bearbeitungstätigkeiten", "TOM", "Privacy by Design", "Datenschutzbeauftragter", "Datenschutzberater", "ISB", "CISO", "ISO 27001", "ISG", "ISV", "DSV"]
revisions:
  - date: 2026-12-26
    by: "Antigravity"
    model: "Gemini Helium (Medium)"
    note: "Erstfassung des Themas. Normtexte Art. 7, 8, 10, 12, 22, 23 und 24 DSG per Shortcode wortlaut aus amtlicher Fedlex-Quelle (scripts/wortlaut.py). DSV (SR 235.11) und ISG/ISV (SR 128 / 128.1) über Fedlex-Suche abgeglichen. Verlinkte Entscheide (BGE 144 I 126, BGer 1C_425/2020, BVGer B-3709/2021, BVGer A-788/2014, VGr ZH VB.2020.00879, VGr ZH AN.2024.00003) im Volltext über entscheidsuche.ch geprüft; Anker und wörtliche Zitate verifiziert."
---

## Überblick {#ueberblick}

Bei neuen IT-Vorhaben, Beschaffungen oder Digitalisierungsprojekten treffen regelmässig zwei Welten aufeinander: die juristische Welt des **Datenschutzes** und die organisatorisch-technische Welt der **Informationssicherheit**. Daraus entsteht in der Praxis ein schwer überschaubares Begriffsfeld aus *Schutzbedarfsanalyse*, *Risikobeurteilung*, *Datenschutz-Folgenabschätzung (DSFA)*, *Datenschutzkonzept*, *ISDS-Konzept*, *Bearbeitungsreglement*, *technischen und organisatorischen Massnahmen (TOM)* und *Informationssicherheits-Managementsystem (ISMS)*.

Für die rechtlichen Grundlagen des schweizerischen Datenschutzrechts insgesamt siehe das Querschnittsthema [Datenschutzrecht der Schweiz](/themen/datenschutz/). Der vorliegende Beitrag bringt Ordnung in die **operativen Begriffe, Instrumente und Rollen** — und beantwortet die Frage, wann die Datenschutzberaterin oder der Datenschutzbeauftragte bei einem neuen IT-Vorhaben einbezogen werden muss.

Der Schlüssel zur Orientierung liegt in einer einfachen Dreiteilung:
1. **Schutzobjekt klären**: Geht es um *Personendaten* und die Persönlichkeit natürlicher Personen (Datenschutzrecht: DSG/DSV), um *Informationen und Informatikmittel* im öffentlichen Interesse (Informationssicherheitsrecht: ISG/ISV) oder um *alle schützenswerten Werte einer Organisation* (Management-Standards wie ISO/IEC 27001)?
2. **Instrument nach Funktion unterscheiden**: Ist es eine *Bewertung* (Schutzbedarfsanalyse, Risikobeurteilung, DSFA), eine *Massnahme* (TOM, Protokollierung), eine *Dokumentation oder Vorgabe* (Verzeichnis, Bearbeitungsreglement, Konzept, Datenschutzerklärung) oder ein *laufendes Managementsystem* (ISMS)?
3. **Perspektive beachten**: Die allgemeine Risikobeurteilung schützt typischerweise die *Organisation* (Geschäfts-, Betriebs- oder Sicherheitsrisiken). Die Datenschutz-Folgenabschätzung bewertet ausschliesslich Risiken für die *betroffenen Personen* (Persönlichkeit und Grundrechte).

---

## Gesamtsystematik: Vom Schutzbedarf zum laufenden Betrieb {#gesamtsystematik}

In einem geordneten IT-Vorhaben bauen die Begriffe logisch und zeitlich aufeinander auf. Die folgende Übersicht zeigt die typische Reihenfolge:

| Schritt im Vorhaben | Instrument / Begriff | Leitfrage | Typisches Ergebnis |
|---|---|---|---|
| **1. Inventarisierung** | Asset-Inventar / Verzeichnis der Bearbeitungstätigkeiten | *Welche Systeme, Informationen und Personendaten sind betroffen?* | Übersicht der Schutzobjekte und Datenflüsse (Art. 12 DSG, Art. 7 ISV) |
| **2. Bewertung der Kritikalität** | Schutzbedarfsanalyse / Klassifizierung | *Wie gravierend wäre ein Verlust von Vertraulichkeit, Verfügbarkeit, Integrität oder Nachvollziehbarkeit?* | Einstufung des Schutzbedarfs (z. B. normal, hoch, sehr hoch) |
| **3. Risikoanalyse** | Risikobeurteilung (und ggf. DSFA) | *Welche konkreten Gefahren bestehen und wie wahrscheinlich/schwer sind Schäden trotz Massnahmen?* | Risikoliste, Massnahmenplan; bei hohem Personenrisiko schriftliche DSFA (Art. 22 DSG) |
| **4. Konzeption & Regelung** | TOM, Datenschutz- / ISDS-Konzept, Bearbeitungsreglement | *Mit welchen technischen, organisatorischen und rechtlichen Vorkehrungen wird das Risiko gesenkt?* | Umgesetzte TOM (Art. 3 DSV), Vorgabendokumente, ggf. Bearbeitungsreglement (Art. 5–6 DSV) |
| **5. Rahmen & Steuerung** | ISMS (z. B. nach ISO/IEC 27001) | *Wie werden Rollen, Prozesse, Kontrollen und Ausnahmen dauerhaft gesteuert und verbessert?* | Fortlaufendes Managementsystem (Plan–Do–Check–Act), ggf. Zertifikat |
| **6. Betrieb & Vorfall** | Protokollierung, Incident Response, Meldepflichten | *Wie werden Zugriffe nachvollzogen und Sicherheitsvorfälle bewältigt und gemeldet?* | Logfiles (Art. 4 DSV), Meldung an EDÖB (Art. 24 DSG) bzw. BACS (ISG) |

---

## Die drei Rechts- und Normenrahmen {#rechtsgrundlagen}

Die Begriffe stammen aus unterschiedlichen Erlassen und Standards, die sich teilweise überschneiden, aber verschiedene Schutzrichtungen verfolgen:

{{< wortlaut gesetz="dsg" art="art-007" >}}

{{< wortlaut gesetz="dsg" art="art-008" >}}

| Rahmen | Geltungsbereich | Primäres Schutzobjekt | Zentrale Normen / Standards |
|---|---|---|---|
| **Datenschutzrecht (Bund & Private)** | Private Personen und Bundesorgane | Persönlichkeit und Grundrechte *natürlicher Personen* bei der Bearbeitung ihrer Personendaten | Art. 13 Abs. 2 BV, DSG (SR 235.1), DSV (SR 235.11) |
| **Informationssicherheitsrecht (Bund)** | Bundesverwaltung, Armee, Behörden und Organisationen des Bundes (sowie Meldepflichten für kritische Infrastrukturen) | Wichtige öffentliche Interessen, Informationen und Informatikmittel des Bundes | ISG (SR 128, in Kraft seit 1. Januar 2024), ISV (SR 128.1) |
| **Kantonales Recht** | Kantonale und kommunale Behörden (Gemeinden, Spitäler, Schulen, Polizei) | Je nach Kanton vereint in Informations- und Datenschutzgesetzen (IDG/KDSG) und teils eigenen Informationssicherheitserlassen | Kantonale Gesetzessammlungen |
| **Technische Normen / Standards** | Freiwillig (vertraglich oder ausschreibungsrechtlich oft verbindlich) | Alle Informationswerte einer Organisation (bzw. personenbezogene Daten bei ISO/IEC 27701) | ISO/IEC 27001 (ISMS), ISO/IEC 27005 (Risikomanagement), ISO/IEC 27701 (Datenschutz-Erweiterung), IKT-Grundschutz |

---

## Die zentralen Begriffe und Instrumente im Einzelnen {#begriffe-und-instrumente}

### Schutzbedarfsanalyse und Klassifizierung {#schutzbedarfsanalyse}

Die **Schutzbedarfsanalyse** bestimmt, wie schützenswert Daten, Informationen oder IT-Systeme sind. Sie bewertet noch *nicht*, wie wahrscheinlich ein konkreter Hackerangriff ist, sondern wie gravierend die Folgen wären, wenn die Daten kompromittiert würden.

Im Bundesrecht verlangt **Art. 1 Abs. 1–2 DSV** (SR 235.11) ausdrücklich, den Schutzbedarf der Personendaten anhand der Art der bearbeiteten Daten sowie des Zwecks, der Art, des Umfangs und der Umstände der Bearbeitung zu bestimmen. **Art. 2 DSV** verankert dafür die vier klassischen **Schutzziele**:
- **Vertraulichkeit**: Daten sind nur Berechtigten zugänglich.
- **Verfügbarkeit**: Daten sind verfügbar, wenn sie benötigt werden.
- **Integrität**: Daten werden nicht unberechtigt oder unbeabsichtigt verändert.
- **Nachvollziehbarkeit**: Daten werden nachvollziehbar bearbeitet.

Dieselben vier Schutzziele prägen das **Informationssicherheitsgesetz (ISG, SR 128)** in Art. 6 für den Schutz wichtiger öffentlicher Interessen. Während die *Schutzbedarfsanalyse* das methodische Verfahren bezeichnet, meint **Klassifizierung** die daraus abgeleitete formale Einstufung eines Dokuments oder Datensatzes (z. B. *intern*, *vertraulich*, *geheim* bzw. Schutzstufen nach ISG/ISV).

### Risikobeurteilung und Risikomanagement {#risikobeurteilung}

Die **Risikobeurteilung** (oder *Risikoanalyse*) verknüpft den Schutzbedarf mit konkreten Gefahren. Nach **Art. 1 Abs. 3 DSV** beurteilt sich das Risiko nach den Ursachen des Risikos, den hauptsächlichen Gefahren, den ergriffenen oder vorgesehenen Massnahmen sowie der Wahrscheinlichkeit und Schwere einer Verletzung der Datensicherheit trotz dieser Massnahmen.

**Risikomanagement** ist der übergeordnete, laufende Prozess: Er umfasst die Identifikation, Bewertung, Behandlung (Vermeidung, Verminderung, Übertragung) und Überwachung von Risiken sowie die bewusste, dokumentierte **Risikoübernahme** für verbleibende Restrisiken (vgl. Art. 8 ISG und Art. 8 ISV). Gemäss Art. 1 Abs. 5 DSV müssen Schutzbedarf, Risiko und Massnahmen über die gesamte Bearbeitungsdauer hinweg überprüft und nötigenfalls angepasst werden.

### Datenschutz-Folgenabschätzung (DSFA) {#dsfa}

Die **Datenschutz-Folgenabschätzung (DSFA)** ist ein spezialgesetzliches Instrument der Risikoanalyse — ausschliesslich aus der Perspektive der *betroffenen Personen*:

{{< wortlaut gesetz="dsg" art="art-022" >}}

Die Abgrenzung zur allgemeinen IT-Risikobeurteilung ist zentral:
- Eine **IT-Risikobeurteilung** fragt etwa, ob ein Serverausfall die Organisation lahmlegt oder einen finanziellen Schaden verursacht.
- Eine **DSFA** fragt, ob eine Datenbearbeitung (z. B. KI-gestützte Auswertung, Videoüberwachung, umfassendes Profiling oder umfangreiche Bearbeitung besonders schützenswerter Daten) ein *hohes Risiko für die Persönlichkeit oder die Grundrechte* der betroffenen Menschen birgt — etwa durch Diskriminierung, Identitätsdiebstahl, Überwachungseffekte oder Stigmatisierung.

Auch im kantonalen Recht ist die DSFA als verpflichtendes Prüfungsinstrument verankert. So setzte sich das Verwaltungsgericht des Kantons Zürich in [VGr ZH AN.2024.00003 vom 4. September 2025](https://entscheidsuche.ch/docs/ZH_Verwaltungsgericht/ZH_VG_001_-AN-2024-00003_2025-09-04.html) mit einer Verordnung über die Videoüberwachung kantonaler Immobilien auseinander, welche die zuständige Betreiberorganisation verpflichtete, «die Datenschutz-Folgenabschätzung gemäss § 10 Abs. 1 IDG durchzuführen».

Ergibt die DSFA trotz der geplanten Massnahmen weiterhin ein hohes Risiko für die Persönlichkeit oder die Grundrechte, greift die Pflicht zur vorherigen **Konsultation** des EDÖB — oder unter Umständen der internen Datenschutzberaterin bzw. des Datenschutzberaters (Art. 23 DSG, dazu unten unter [Einbezug der Datenschutzbeauftragten](#einbezug-dsb)).

### Technische und organisatorische Massnahmen (TOM) und Privacy by Design {#tom}

**Technische und organisatorische Massnahmen (TOM)** sind die konkreten Vorkehrungen, die nach der Schutzbedarfs- und Risikoanalyse tatsächlich umgesetzt werden (Art. 8 DSG, Art. 3 DSV). Zu ihnen zählen etwa Zugriffskontrollen, Benutzerberechtigungen, Verschlüsselung, Backups, physische Zugangskontrollen, Schulungen, Weisungen und Vier-Augen-Prinzipien. Bei der Auswahl sind der Stand der Technik und die Implementierungskosten zu berücksichtigen (Art. 1 Abs. 4 DSV).

Das Bundesgericht hat in [BGE 144 I 126](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-144-I-126_2018.html#consideration_8.3.6) E. 8.3.6 (zur Speicherung und Aufbewahrung von Randdaten der Telekommunikation) im Zusammenhang mit der Vorgängerbestimmung Art. 7 aDSG hervorgehoben, dass konkrete technische, organisatorische und administrative Richtlinien — wie vorgängige Authentifizierung, Verschlüsselung und nutzungsberechtigungsgebundene Zugänge mit User-Identifikation — eine sichere Datenbearbeitung gewährleisten.

Ergänzend verlangt **Art. 7 DSG** zweierlei bereits *vor* der Umsetzung:
- **Privacy by Design** (Datenschutz durch Technik, Abs. 1–2): Das IT-System wird von Anfang an so entworfen, dass die Datenschutzgrundsätze (insbesondere Datenminimierung und Anonymisierung/Pseudonymisierung) technisch unterstützt werden.
- **Privacy by Default** (datenschutzfreundliche Voreinstellungen, Abs. 3): Voreingestellt werden nur die für den Verwendungszweck unbedingt nötigen Personendaten bearbeitet.

Zur Nachvollziehbarkeit von Zugriffen und Änderungen verlangt **Art. 4 DSV** zudem eine **Protokollierung** (Logging), sofern besonders schützenswerte Personendaten in grossem Umfang automatisiert bearbeitet werden oder ein Profiling mit hohem Risiko durchgeführt wird und die präventiven Massnahmen nicht ausreichen.

### Konzepte, Weisungen, Reglemente und Verzeichnisse {#konzepte-und-reglemente}

In der Projektpraxis kursieren zahlreiche Dokumentbezeichnungen, die sauber auseinanderzuhalten sind:

{{< wortlaut gesetz="dsg" art="art-012" >}}

| Dokument / Begriff | Rechtliche Grundlage | Inhalt & Zweck | Adressat |
|---|---|---|---|
| **Verzeichnis der Bearbeitungstätigkeiten** | Art. 12 DSG, Art. 24 DSV | Inventar aller Datenbearbeitungen (Zweck, Datenkategorien, Empfänger, Aufbewahrungsdauer, grobe Sicherheitsbeschreibung, Auslandsübermittlungen). KMU mit weniger als 250 Mitarbeitenden sind bei geringem Risiko befreit (Art. 24 DSV). | Intern (Nachweis gegenüber Aufsichtsbehörde) |
| **Bearbeitungsreglement** | Art. 5 DSV (Private), Art. 6 DSV (Bundesorgane) | Spezielles internes Reglement für automatisierte Bearbeitungen (Aufbauorganisation, Rollen, Zugriffs-, Kontroll- und Sicherheitsverfahren), zwingend bei umfangreicher Bearbeitung besonders schützenswerter Daten oder Profiling mit hohem Risiko (bei Bundesorganen zudem bei Auskunft, Berichtigung, Bekanntgabe oder neuen Technologien). | Intern (Pflichtdokument für Betrieb und Revision) |
| **Datenschutzkonzept** | *Kein gesetzlicher Begriff* (Praxisinstrument) | Projekt- oder unternehmensbezogenes Gesamtdokument, das Rechtsgrundlagen, Rollen, Prozesse, TOM und Betroffenenrechte für ein Vorhaben zusammenführt. | Intern (Projektleitung, Fachbereich, Recht) |
| **ISDS-Konzept** (Informationssicherheits- und Datenschutzkonzept) | *Kein Bundesbegriff* (in Kantonen und Bundesprojekten verbreitet) | Integriertes Konzept, das Informationssicherheit (Schutzbedarf, IT-Risiken, TOM) und Datenschutz (Zweck, Rechtsgrundlage, Betroffenenrechte, DSFA) in einem Dokument zusammenführt. | Intern (Projektsteuerung, IT, Sicherheit, Datenschutz) |
| **Datenschutzerklärung** (Privacy Policy) | Art. 19–21 DSG (Informationspflicht) | Öffentliche Information an betroffene Personen über Identität des Verantwortlichen, Zweck, Empfänger und Auslandsbekanntgaben. | **Extern** (Betroffene, Kunden, Nutzende) |

Aus der bundesgerichtlichen und bundesverwaltungsgerichtlichen Praxis zeigt sich die konkrete Steuerungsfunktion des **Bearbeitungsreglements**: In [BGer 1C_425/2020 vom 28. Februar 2022](https://entscheidsuche.ch/docs/CH_BGer/CH_BGer_001_1C-425-2020_2022-02-28.html) diente das Bearbeitungsreglement des Stichprobenregisters des Bundesamts für Statistik als massgebende Quelle für Datenherkunft, Verknüpfungen, Aufbewahrungsfristen und die Zuständigkeit für Auskunftsbegehren. Bereits unter dem alten Recht verpflichtete das Bundesverwaltungsgericht in [BVGer A-788/2014 vom 16. Dezember 2014](https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_A-788-2014_2014-12-16.pdf) eine Bundesstelle auf Empfehlung des EDÖB hin, für eine Whistleblowing-Datensammlung ein Bearbeitungsreglement nach Art. 21 aVDSG zu erstellen.

### ISMS und Zertifizierungen (ISO/IEC 27001) {#isms}

Ein **Informationssicherheits-Managementsystem (ISMS)** ist *kein* einzelnes Papierkonzept, sondern der dauerhafte organisatorische Rahmen (Prozesse, Rollen, Weisungen, Kontrollen, Überprüfungen und Verbesserungen), mit dem eine Organisation ihre Informationssicherheit systematisch steuert. Im Bundesrecht verpflichtet **Art. 5 ISV** (SR 128.1) die Verwaltungseinheiten zur Einführung und zum Betrieb eines ISMS; ergänzt wird dies durch die Pflege der Rechtsgrundlagen (Art. 6 ISV), die Inventarisierung der Schutzobjekte (Art. 7 ISV), das Risikomanagement (Art. 8 ISV) und die Bewilligung und Verzeichnung von Ausnahmen (Art. 9 ISV).

Der international führende Standard für ein ISMS ist **ISO/IEC 27001** (mit der Datenschutzerweiterung ISO/IEC 27701 für ein *Privacy Information Management System*, PIMS). Eine Zertifizierung durch eine akkreditierte Stelle schafft im Rechts- und Geschäftsverkehr einen überprüfbaren Nachweis — im Gegensatz zu blossen Eigenbehauptungen:
- Im öffentlichen Beschaffungswesen entschied das Verwaltungsgericht Zürich in [VGr ZH VB.2020.00879 vom 4. März 2021](https://entscheidsuche.ch/docs/ZH_Verwaltungsgericht/ZH_VG_001_-VB-2020-00879_2021-03-04.html), dass die nicht weiter belegte Behauptung einer Anbieterin, sie sei materiell bereits ISO/IEC-27001-konform und befinde sich im Zertifizierungsverfahren, bei einem geforderten Zertifikat «nur schon unter Gleichbehandlungsgesichtspunkten unbehelflich» ist und zum Ausschluss führt.
- Auch das Bundesverwaltungsgericht prüfte in [BVGer B-3709/2021 vom 2. Juni 2022](https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_B-3709-2021_2022-06-02.pdf) die Abgrenzung zwischen einem gültigen ISO-27001-Zertifikat im Zeitpunkt der Angebotseingabe und einer blossen Selbstdeklaration (*Statement of Applicability*).

### Incident Response und Meldepflichten {#incident-response}

Kommt es trotz aller Vorkehrungen zu einem Sicherheitsvorfall (z. B. Ransomware, Datenleck, unberechtigter Zugriff), greift der **Incident-Response-Prozess** (Erkennen, Eindämmen, Beheben, Dokumentieren, Melden). Dabei sind zwei unterschiedliche Meldepflichten des Bundesrechts auseinanderzuhalten:

{{< wortlaut gesetz="dsg" art="art-024" >}}

1. **Datenschutzrechtliche Meldepflicht ([Art. 24 DSG](/kommentar/dsg/art-024/))**: Adressat ist der **EDÖB** (bzw. bei kantonalen Behörden der kantonale Datenschutzbeauftragte). Auslöser ist eine Verletzung der Datensicherheit, die voraussichtlich zu einem *hohen Risiko für die Persönlichkeit oder die Grundrechte* der betroffenen Personen führt. Frist: *so rasch als möglich*.
2. **Cybersicherheitsrechtliche Meldepflicht (ISG)**: Für bestimmte Betreiberinnen kritischer Infrastrukturen sieht das revidierte ISG eine Meldepflicht für schwerwiegende Cyberangriffe an das **Bundesamt für Cybersicherheit (BACS)** vor. Sie schützt die Funktionsfähigkeit wichtiger Dienste und Infrastrukturen — unabhängig davon, ob Personendaten betroffen sind.

---

## Wann muss der oder die Datenschutzbeauftragte bei einem neuen IT-Vorhaben einbezogen werden? {#einbezug-dsb}

Ob ein Unternehmen oder eine Behörde überhaupt eine **Datenschutzberaterin** bzw. einen **Datenschutzbeauftragten (DSB)** ernennen *muss* und wann diese Person bei einem neuen IT-Vorhaben *zwingend* beizuziehen ist, richtet sich nach dem jeweiligen Rechtsregime:

{{< wortlaut gesetz="dsg" art="art-010" >}}

{{< wortlaut gesetz="dsg" art="art-023" >}}

### Übersicht nach Organisationstyp {#einbezug-uebersicht}

| Organisationstyp | Ernennungspflicht | Wann ist der Einbezug im IT-Vorhaben zwingend? | Rechtsgrundlage |
|---|---|---|---|
| **Private Unternehmen / Vereine (Schweizer DSG)** | **Nein** (freiwillig) | *Kein gesetzlicher Zwang*, solange keine Datenschutzberaterin bzw. kein Datenschutzberater nach Art. 10 DSG ernannt ist. **Wichtig**: Besteht ein hohes Restrisiko nach einer DSFA und will das Unternehmen auf die Konsultation des EDÖB verzichten, muss es die freiwillig ernannte, unabhängige Datenschutzberaterin bzw. den Datenschutzberater konsultieren (Art. 23 Abs. 4 DSG). | Art. 10 Abs. 1–3, Art. 22, Art. 23 Abs. 4 DSG |
| **Bundesorgane** | **Ja** (Pflicht, auch gemeinsam möglich) | Die Datenschutzberaterin bzw. der Datenschutzberater ist fachlich unabhängig beizuziehen — insbesondere bei der Prüfung von Datenbearbeitungsvorschriften, Projekten mit Auswirkungen auf Personendaten sowie bei der Durchführung von DSFA und vor allfälligen Konsultationen des EDÖB. | Art. 10 Abs. 4 DSG, Art. 25–26 DSV |
| **Kantonale und kommunale Behörden** | Je nach Kanton unterschiedlich (häufig Pflicht oder externe kantonale Aufsichtsstelle) | Viele kantonale Gesetze verlangen bei neuen IT-Vorhaben mit erhöhtem Risiko oder automatisierten Bearbeitungen eine frühzeitige Konsultation bzw. *Vorabkontrolle* durch die kantonale Datenschutzbeauftragte oder den kantonalen Datenschutzbeauftragten (bzw. die interne Fachstelle). | Kantonale Datenschutz- / Informationsgesetze (z. B. IDG/KDSG) |
| **Unternehmen im Anwendungsbereich der EU-DSGVO** | **Ja**, u. a. bei Behörden oder bei umfangreicher regelmässiger Überwachung bzw. umfangreicher Verarbeitung besonderer Datenkategorien | Zwingend **ordnungsgemäss und frühzeitig** in *alle* mit dem Schutz personenbezogener Daten zusammenhängenden Fragen (Art. 38 Abs. 1 DSGVO) sowie ausdrücklich bei der Durchführung einer DSFA (Art. 35 Abs. 2 DSGVO). | Art. 35 Abs. 2, Art. 37–39 EU-DSGVO |

### Der richtige Zeitpunkt im IT-Vorhaben {#zeitpunkt-it-vorhaben}

Unabhängig davon, ob eine formelle Pflicht oder eine interne Governance-Vorgabe greift, empfiehlt sich der Einbezug in **vier Projektphasen**:

1. **Initialisierung / Vorstudie (frühestmöglich)**: Sobald klar ist, dass im Vorhaben *Personendaten* bearbeitet werden — noch bevor Architektur, Anbieter oder Cloud-Standort fixiert sind. Nur hier lassen sich *Privacy by Design* und *Privacy by Default* (Art. 7 DSG) ohne teure Nachbesserungen verankern.
2. **Konzeption & Beschaffung**: Bei der Erstellung des Lastenhefts, der Prüfung von Auftragsbearbeitern (Art. 9 DSG), bei Auslandsbekanntgaben (Art. 16–17 DSG) sowie bei der Durchführung der **DSFA** (Art. 22 DSG) und der Erstellung des **Bearbeitungsreglements** (Art. 5–6 DSV).
3. **Vor Go-Live (Abnahme)**: Kontrolle, ob die vereinbarten TOM umgesetzt, Zugriffsrechte und Löschfristen konfiguriert, das Verzeichnis der Bearbeitungstätigkeiten (Art. 12 DSG) nachgeführt und die Datenschutzerklärung (Art. 19 DSG) angepasst sind.
4. **Im Betrieb (Änderungsmanagement)**: Bei *wesentlichen Änderungen* von Zweck, Datenkategorien, Technologie (z. B. nachträgliche Zuschaltung von KI-Funktionen oder Tracking), Dienstleistern oder Übermittlungsländern.

### Typische Auslösekriterien (Trigger-Liste) {#trigger-it-vorhaben}

Ein neues IT-Vorhaben sollte die Datenschutzberaterin oder den Datenschutzbeauftragten jedenfalls dann sofort hinzuziehen, wenn mindestens eines der folgenden Kriterien zutrifft:
- Bearbeitung **besonders schützenswerter Personendaten** (Gesundheit, Biometrie, Genetik, Religion, Strafverfolgung, Sozialhilfe u. a.);
- Einsatz **neuer Technologien** (z. B. KI-Modelle, automatisierte Entscheidungsfindung, Gesichtserkennung, IoT-Sensoren);
- **Profiling** oder Verknüpfung grösserer Datenbestände aus verschiedenen Quellen;
- **Überwachung** von Personen (z. B. Videoüberwachung, Mitarbeiterüberwachung, Standorttracking);
- **Cloud-Lösung, SaaS oder Auftragsbearbeitung** durch externe Dienstleister, insbesondere bei Datenbekanntgabe ins Ausland;
- systematische **Vergrösserung des Kreises der Zugriffs- oder Empfangsberechtigten**.

### Abgrenzung: Datenschutzbeauftragte/r ≠ Informationssicherheitsbeauftragte/r ≠ EDÖB {#rollenabgrenzung}

In der Praxis werden drei Rollen häufig vermischt:
- **Datenschutzberaterin / Datenschutzberater (DSB)** (Art. 10 DSG, Art. 25–26 DSV): Interne oder beauftragte Fachperson des Verantwortlichen; berät, schult, wirkt bei der Anwendung des Datenschutzrechts mit und prüft Risiken für *betroffene Personen*.
- **Informationssicherheitsbeauftragte/r (ISB / CISO)** (in der Bundesverwaltung Art. 37 ISV): Zuständig für den Betrieb des ISMS, die technische und organisatorische Sicherheit, den Schutz von IT-Infrastrukturen und die Abwehr von Cyberbedrohungen.
- **EDÖB / kantonale Datenschutzbeauftragte**: Staatliche, unabhängige **Aufsichtsbehörden**, die Beschwerden entgegennehmen, Untersuchungen führen und bei Bundesorganen sowie Privaten verbindliche Massnahmen verfügen können (Art. 49 ff. DSG).

Bei grösseren IT-Vorhaben arbeiten DSB und ISB eng zusammen, **ersetzen einander jedoch nicht**: Ein technisch hervorragend abgesichertes System (starkes ISMS) kann gleichwohl datenschutzrechtswidrig sein, wenn die gesetzliche Grundlage, die Zweckbindung oder die Information der Betroffenen fehlt.

---

## Typische Verwechslungen auf einen Blick {#verwechslungen}

| Begriff A | Begriff B | Kernunterschied |
|---|---|---|
| **Datenschutz** | **Datensicherheit / Informationssicherheit** | Datenschutz schützt die *Persönlichkeit natürlicher Personen* bei der Bearbeitung von Personendaten. Informationssicherheit schützt *alle* Informationen und IT-Systeme (auch Geschäftsgeheimnisse, Betriebsdaten, Infrastrukturen) vor Verlust von Vertraulichkeit, Integrität, Verfügbarkeit und Nachvollziehbarkeit. |
| **Schutzbedarfsanalyse** | **Risikobeurteilung** | Die Schutzbedarfsanalyse bewertet den *Wert bzw. die Kritikalität* der Daten/Assets (Folgen einer Störung). Die Risikobeurteilung berücksichtigt zusätzlich *Bedrohungen, Schwachstellen, bestehende Massnahmen und die Eintrittswahrscheinlichkeit*. |
| **Allgemeine Risikobeurteilung** | **DSFA** | Die Risikobeurteilung schützt die *Organisation* (bzw. das öffentliche Interesse). Die DSFA bewertet spezifisch hohe Risiken für die *Persönlichkeit und Grundrechte der betroffenen Personen*. |
| **Datenschutzkonzept / ISDS-Konzept** | **ISMS** | Ein Konzept ist ein *statisches Projekt- oder Regelungsdokument*. Ein ISMS ist ein *lebendes Managementsystem* mit dauerhaften Prozessen, Verantwortlichkeiten, Kontrollen und Verbesserungszyklen. |
| **Bearbeitungsreglement** | **Datenschutzerklärung** | Das Bearbeitungsreglement ist ein *internes Pflichtdokument* für automatisierte Bearbeitungen mit erhöhtem Risiko (Art. 5–6 DSV). Die Datenschutzerklärung richtet sich *extern* an betroffene Personen (Art. 19 DSG). |
| **DSB / Datenschutzberater** | **ISB / CISO** | Der DSB achtet auf Rechtmässigkeit, Transparenz und Betroffenenrechte; der ISB verantwortet das ISMS und den Schutz der IT-Assets vor Sicherheitsvorfällen. |

---

## Praxishinweise {#praxishinweise}

- **Reihenfolge einhalten**: Starten Sie kein Datenschutzkonzept und keine DSFA ohne vorgängige Übersicht der Datenflüsse und Systeme. Erst wenn klar ist, *welche* Daten *wozu* und *wo* bearbeitet werden, lassen sich Schutzbedarf und Risiken realistisch einschätzen.
- **Doppelspurigkeiten vermeiden**: Führen Sie Schutzbedarfsanalyse und IT-Risikobeurteilung als abgestimmte Bausteine eines einzigen Projekt-Reviews durch — aber trennen Sie im Ergebnis klar zwischen dem *Organisationsrisiko* (ISG/ISV/ISMS) und dem *Betroffenenrisiko* (DSFA nach Art. 22 DSG).
- **DSB frühzeitig einbinden, nicht erst vor dem Livegang**: Eine späte Einbindung kurz vor der Inbetriebnahme führt oft zu blockierenden Auflagen, teuren Anpassungen oder einer vermeidbaren Konsultationspflicht gegenüber dem EDÖB. Bei privaten Unternehmen empfiehlt sich die freiwillige Ernennung einer unabhängigen Datenschutzberaterin oder eines Datenschutzberaters nach Art. 10 DSG schon deshalb, weil dies das Konsultationsprivileg nach Art. 23 Abs. 4 DSG eröffnet.
- **Zertifikate statt blosser Behauptungen in Beschaffungen**: Wenn eine Ausschreibung eine Zertifizierung (z. B. ISO/IEC 27001) als Eignungskriterium verlangt, muss das gültige Zertifikat im Zeitpunkt der Angebotseingabe vorliegen — eine blosse Selbstdeklaration der Konformität genügt nicht (VGr ZH VB.2020.00879).
- **Zwei Meldekanäle vorbereiten**: Hinterlegen Sie im Incident-Response-Plan getrennt die Kontakte und Meldewege für Datenschutzverletzungen an den **EDÖB** (Art. 24 DSG) bzw. kantonale Datenschutzbeauftragte und — soweit anwendbar — für Cyberangriffe an das **BACS** (ISG).

---

## Leitentscheide {#leitentscheide}

| Entscheid | Gegenstand | Bedeutung für Begriffe und Instrumente |
|---|---|---|
| [BGE 144 I 126](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-144-I-126_2018.html#consideration_8.3.6) | Randdatenspeicherung, Datensicherheit (Art. 7 aDSG) | Konkrete technische, organisatorische und administrative Richtlinien (Authentifizierung, Verschlüsselung, berechtigungsgebundener Zugang) sichern die Datensicherheit wirksamer als blosse abstrakte Bekenntnisse. |
| [BGer 1C_425/2020 vom 28. Februar 2022](https://entscheidsuche.ch/docs/CH_BGer/CH_BGer_001_1C-425-2020_2022-02-28.html) | Bearbeitungsreglement, Auskunftsrecht (BFS) | Illustriert die praktische Bedeutung eines Bearbeitungsreglements für Datenherkunft, Aufbewahrung, Verknüpfungen und Zuständigkeiten bei Bundesorganen. |
| [BVGer B-3709/2021 vom 2. Juni 2022](https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_B-3709-2021_2022-06-02.pdf) | Öffentliche Beschaffung, ISO 27001 | Abgrenzung zwischen einem gültigen ISO-27001-Zertifikat im Zeitpunkt der Angebotseingabe und einer blossen Selbstdeklaration (*Statement of Applicability*). |
| [BVGer A-788/2014 vom 16. Dezember 2014](https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_A-788-2014_2014-12-16.pdf) | Whistleblowing-Meldestelle, Bearbeitungsreglement | Pflicht einer Bundesstelle zur Erstellung eines Bearbeitungsreglements nach Art. 21 aVDSG für eine sensitive automatisierte Datensammlung. |
| [VGr ZH VB.2020.00879 vom 4. März 2021](https://entscheidsuche.ch/docs/ZH_Verwaltungsgericht/ZH_VG_001_-VB-2020-00879_2021-03-04.html) | Submission, ISO/IEC 27001-Zertifizierung | Eine unbelegte Selbstbehauptung materieller ISO/IEC-27001-Konformität ersetzt im Vergabeverfahren kein gefordertes Zertifikat und führt zum Ausschluss. |
| [VGr ZH AN.2024.00003 vom 4. September 2025](https://entscheidsuche.ch/docs/ZH_Verwaltungsgericht/ZH_VG_001_-AN-2024-00003_2025-09-04.html) | Abstrakte Normenkontrolle, Videoüberwachung, DSFA | Veranschaulicht die Verankerung der Datenschutz-Folgenabschätzung (§ 10 Abs. 1 IDG ZH) als Pflichtaufgabe der Betreiberorganisation bei eingriffsintensiven IT-Überwachungsmassnahmen. |
