---
title: "Datenschutzrecht der Schweiz"
date: 2026-10-27
lastmod: 2027-01-01
description: "Systematik des schweizerischen Datenschutzrechts: Verfassungsrechtliche Grundlagen (Art. 13 Abs. 2 BV), das totalrevidierte DSG, Bearbeitungsgrundsätze, Abgrenzung von Privaten und Bundesorganen, Rechte der betroffenen Personen, Aufsicht durch den EDÖB und strafrechtliche Sanktionen."
tags: ["Datenschutz", "DSG", "Datenschutzgesetz", "Privatsphäre", "informationelle Selbstbestimmung", "EDÖB", "Auskunftsrecht", "Personendaten", "Profiling"]
typ: grundlage
kurz: "Das schweizerische Datenschutzrecht schützt die Persönlichkeit und die Grundrechte natürlicher Personen bei der Bearbeitung ihrer Personendaten. Während Bundesorgane an das strenge Gesetzmässigkeitsprinzip gebunden sind, dürfen Private Daten grundsätzlich bearbeiten, solange keine Persönlichkeitsverletzung vorliegt. Das am 1. September 2023 in Kraft getretene totalrevidierte DSG stärkt die Transparenz-, Melde- und Auskunftsrechte und sieht bei vorsätzlichen Pflichtverletzungen strafrechtliche Bussen gegen verantwortliche Personen vor."
sachgebiete:
  - grundrechte
  - personenrecht
  - verwaltungsrecht
  - verwaltungsverfahren
normen:
  - { gesetz: bv, art: art-013 }
  - { gesetz: dsg, art: art-001 }
  - { gesetz: dsg, art: art-005 }
  - { gesetz: dsg, art: art-006 }
  - { gesetz: dsg, art: art-025 }
  - { gesetz: dsg, art: art-030 }
  - { gesetz: dsg, art: art-031 }
  - { gesetz: dsg, art: art-034 }
  - { gesetz: dsg, art: art-041 }
  - { gesetz: dsg, art: art-049 }
  - { gesetz: dsg, art: art-052 }
  - { gesetz: dsg, art: art-070 }
stichworte: ["Datenschutz", "Datenschutzgesetz", "DSG", "informationelle Selbstbestimmung", "Personendaten", "Bearbeitungsgrundsätze", "Auskunftsrecht", "EDÖB", "Rechtfertigungsgrund", "Datensicherheit", "Profiling", "DSGVO"]
revisions:
  - date: 2027-01-01
    by: "Antigravity (Theme Editor)"
    model: "inherit"
    note: "Einarbeitung von BVGer A-9433/2025 vom 9. Dezember 2026 (kein Verfügungsanspruch und keine Parteistellung der anzeigenden Person bei Nichteröffnung einer EDÖB-Untersuchung nach Art. 49 und Art. 52 Abs. 2 DSG; Verweis auf den zivilrechtlichen Weg) in den Abschnitten #aufsicht-edoeb, #praxishinweise-betroffene und #leitentscheide sowie Aufnahme von art-049 und art-052 in normen. Volltext als PDF über entscheidsuche.ch verifiziert (HTTP 200); Art. 49 und Art. 52 DSG über Fedlex geprüft. Kein hugo-Build ausgeführt."
  - date: 2026-12-23
    by: "Antigravity (Theme Editor)"
    model: "inherit"
    note: "Einarbeitung von BGer 4A_4/2026 vom 17. November 2026 (Übergangsrecht nach Art. 70 DSG für hängige Zivilklagen; Abgrenzung persönlicher Daten eines GmbH-Geschäftsführers von Gesellschaftsdaten nach Art. 5 lit. a/b und Art. 25 DSG). Volltext auf relevancy.bger.ch geprüft (entscheidsuche.ch ohne Treffer); Art. 5 und 70 DSG über Fedlex geprüft."
  - date: 2026-10-27
    by: "Antigravity"
    model: "Gemini 3.8 Flash"
    note: "Erstfassung des Themas. Normtexte Art. 13 BV sowie Art. 1 und 6 DSG per Shortcode wortlaut aus amtlicher Fedlex-Quelle (scripts/wortlaut.py). Alle Entscheide (BGE 147 I 372, 143 I 253, 140 I 381, 138 II 346, 136 II 508, 148 II 349, 142 III 263, 138 III 425, 144 III 519, 147 III 139, 146 IV 226) über entscheidsuche.ch verlinkt; Erwägungsanker und Zitate gegen die Volltexte verifiziert."
---

## Überblick {#ueberblick}

Das **Datenschutzrecht der Schweiz** bezweckt den Schutz der Persönlichkeit und der Grundrechte von Personen, über die Daten bearbeitet werden. Im Zeitalter allgegenwärtiger digitaler Informationsverarbeitung, vernetzter Plattformen, künstlicher Intelligenz und automatisierter Entscheidungsprozesse bildet das Datenschutzrecht eine der zentralen Schranken gegen Machtasymmetrien zwischen Datensubjekten einerseits sowie staatlichen Behörden und mächtigen Privatunternehmen andererseits.

Historisch ist das schweizerische Datenschutzrecht eng mit dem zivilrechtlichen Persönlichkeitsschutz nach [Art. 28 ZGB](/kommentar/zgb/art-028/) verwoben: Der Schutz vor unbefugter oder missbräuchlicher Datenbearbeitung wird dogmatisch als Ausprägung des Rechts auf Achtung des Privatlebens und der persönlichen Freiheit verstanden. Auf Verfassungsstufe garantiert [Art. 13 Abs. 2 BV](/kommentar/bv/art-013/) das Grundrecht auf Schutz vor Missbrauch persönlicher Daten (informationelle Selbstbestimmung).

Die föderalistische Struktur der Eidgenossenschaft teilt die datenschutzrechtliche Regelungskompetenz zweifach auf:
1. **Bundesebene und Privatwirtschaft**: Das Bundesgesetz über den Datenschutz (DSG, SR 235.1) regelt die Bearbeitung von Daten durch Privatpersonen (natürliche und juristische Personen) sowie durch Organe des Bundes (Bundesverwaltung, eidgenössische Gerichte und Anstalten).
2. **Kantonale und kommunale Behörden**: Für Behörden der Kantone und Gemeinden gelten ausschliesslich die jeweiligen kantonalen Datenschutzgesetze (z.B. KDSG/IDAG der Kantone), überwacht durch kantonale Datenschutzbeauftragte.

Am 1. September 2023 ist das **totalrevidierte Datenschutzgesetz (revDSG)** vom 25. September 2020 in Kraft getreten. Die Revision modernisierte das aus dem Jahr 1992 stammende alte Datenschutzgesetz grundlegend. Hauptmotive der Totalrevision waren die Anpassung an die technologische Entwicklung, die Harmonisierung mit dem europäischen Standard der Datenschutz-Grundverordnung (EU-DSGVO 2016/679) zur Sicherung des Angemessenheitsbeschlusses der Europäischen Union (grenzüberschreitender Datenverkehr) sowie die Ratifikation der modernisierten Europaratskonvention 108+.

---

## Verfassungsrechtliche Grundlagen: Art. 13 Abs. 2 BV {#verfassungsrechtliche-grundlagen}

Auf Verfassungsstufe ist der Datenschutz in der Bundesverfassung als eigenständiges Grundrecht ausgestaltet:

{{< wortlaut gesetz="bv" art="art-013" >}}

### Schutzbereich und Gehalt der informationellen Selbstbestimmung {#schutzbereich-informationelle-selbstbestimmung}

Während Abs. 1 den traditionellen räumlichen und relationalen Schutz der Privatsphäre (Familie, Wohnung, Post- und Fernmeldeverkehr) schützt, begründet Abs. 2 das sogenannte **Recht auf informationelle Selbstbestimmung**. Das Bundesgericht führt dazu in ständiger Praxis aus:

> «Nach Art. 13 Abs. 2 BV hat jede Person Anspruch auf Schutz vor Missbrauch ihrer persönlichen Daten. Davon erfasst wird jeder Umgang mit personenbezogenen Daten, wozu auch das Aufbewahren zählt»
>
> — [BGE 143 I 253](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-143-I-253_2017.html#consideration_3.2) E. 3.2

Das Grundrecht verleiht dem Einzelnen die Befugnis, grundsätzlich selbst darüber zu entscheiden, wann, innerhalb welcher Grenzen und zu welchem Zweck persönliche Lebenssachverhalte preisgegeben, gesammelt, gespeichert, verknüpft oder an Dritte weitergeleitet werden ([BGE 140 I 381](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-140-I-381_2014.html#consideration_4.1) E. 4.1). Auch Massnahmen zur Identitätsfeststellung und Speicherung biometrischer Profile greifen in diesen Schutzbereich ein ([BGE 147 I 372](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-147-I-372_2021.html#consideration_2.2) E. 2.2: «Erkennungsdienstliche Massnahmen und die Aufbewahrung der Daten können das Recht auf persönliche Freiheit bzw. körperliche Integrität […] und auf informationelle Selbstbestimmung berühren»).

Staatliche Eingriffe in das Recht auf informationelle Selbstbestimmung beurteilen sich nach den allgemeinen Schrankenbestimmungen von Art. 36 BV: Sie bedürfen einer gesetzlichen Grundlage (bei schwerwiegenden Eingriffen eines formellen Gesetzes), müssen durch ein öffentliches Interesse oder den Schutz von Grundrechten Dritter gerechtfertigt und verhältnismässig sein.

Auf internationaler Ebene wird dieser Schutz durch Art. 8 EMRK (Recht auf Achtung des Privat- und Familienlebens) und das Übereinkommen 108/108+ des Europarates zum Schutz des Menschen bei der automatischen Verarbeitung personenbezogener Daten flankiert.

---

## Das Bundesgesetz über den Datenschutz (DSG) im Überblick {#dsg-ueberblick}

Das Bundesgesetz über den Datenschutz (DSG, SR 235.1) konkretisiert den Verfassungsauftrag auf Gesetzesebene:

{{< wortlaut gesetz="dsg" art="art-001" >}}

### Geltungsbereich {#geltungsbereich}

1. **Persönlicher Schutzbereich (Nur natürliche Personen)**: Ein zentraler Paradigmenwechsel des revDSG gegenüber dem alten Recht von 1992 ist die Beschränkung des Schutzobjekts auf *natürliche Personen* (Art. 1 und Art. 2 Abs. 1 DSG). Daten juristischer Personen (z.B. AG, GmbH, Vereine) fallen nicht mehr unter das DSG; deren Schutz richtet sich nach dem allgemeinen Zivilrecht ([Art. 28 ZGB](/kommentar/zgb/art-028/)), dem Lauterkeitsrecht (UWG) oder dem Strafrecht (z.B. Art. 162 StGB). Damit schloss die Schweiz zur europäischen Regelungstradition der DSGVO auf.
2. **Sachlicher Geltungsbereich**: Das Gesetz erfasst das Bearbeiten von Personendaten durch private Personen und Bundesorgane (Art. 2 Abs. 1 DSG). Ausgenommen sind ausschliesslich persönliche und familiäre Bearbeitungen ohne Aussenbezug (Art. 2 Abs. 2 lit. a DSG), parlamentarische Beratungen der Bundesversammlung (lit. b) sowie hängige Gerichts- und Strafverfahren, in denen das jeweilige Prozessrecht vorgeht (lit. c).
3. **Räumlicher Geltungsbereich (Marktortprinzip)**: Das DSG gilt für Sachverhalte, die sich in der Schweiz auswirken, selbst wenn sie im Ausland veranlasst werden (Art. 3 Abs. 1 DSG). Ausländische Unternehmen, die Waren oder Dienstleistungen in der Schweiz anbieten oder das Verhalten von Personen in der Schweiz beobachten, unterstehen dem schweizerischen Datenschutzrecht und müssen unter bestimmten Voraussetzungen eine Schweizer Vertretung bezeichnen (Art. 14 DSG).
4. **Zeitlicher Geltungsbereich (Übergangsrecht, Art. 70 DSG)**: Nach Art. 70 DSG gilt das alte Recht von 1992 nur noch für laufende Untersuchungen des EDÖB sowie für hängige Beschwerden gegen erstinstanzliche Entscheide, die vor dem 1. September 2023 ergangen sind. Im Umkehrschluss findet das revidierte DSG sofort Anwendung auf Zivilklagen, die am 1. September 2023 noch in erster Instanz hängig waren und in denen vor dem Inkrafttreten noch kein erstinstanzlicher Entscheid vorlag; Art. 70 DSG gilt nicht nur für Verwaltungsverfahren, sondern ausdrücklich auch für Zivilprozesse ([BGer 4A_4/2026 vom 17. November 2026](http://relevancy.bger.ch/cgi-bin/JumpCGI?id=17.11.2026_4A_4/2026) E. 3.1.4, E. 3.3). Für juristische Personen führte dies zum Wegfall der Aktivlegitimation auch in bereits eingeleiteten, erstinstanzlich noch hängigen Auskunftsklagen (BGer 4A_4/2026 E. 3.3).

---

## Grundbegriffe des Datenschutzrechts {#grundbegriffe}

Das schweizerische Datenschutzrecht baut auf einem System definierter Rechtsbegriffe auf (Art. 5 DSG):

### Personendaten und Bestimmbarkeit {#personendaten-und-bestimmbarkeit}

*Personendaten* sind alle Angaben, die sich auf eine bestimmte oder bestimmbare natürliche Person beziehen (Art. 5 lit. a DSG). 
- **Bestimmt** ist eine Person, wenn sich ihre Identität unmittelbar aus der Information selbst ergibt (z.B. Name, AHV-Nummer, Passfoto).
- **Bestimmbar** ist eine Person, wenn ihre Identität nicht sofort feststeht, aber durch Verknüpfung mit Zusatzwissen ermittelt werden kann ([BGE 138 II 346](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-138-II-346_2012.html#consideration_6.1) E. 6.1: «Dazu gehören auch Bilder, ohne dass es auf die Beschaffenheit des Datenträgers ankommt. Entscheidend ist, dass sich die Angaben einer Person zuordnen lassen»).

In [BGE 136 II 508](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-136-II-508_2010.html#consideration_3.2) E. 3.2 hielt das Bundesgericht zur Bestimmbarkeit fest:

> «Bestimmbar ist die Person, wenn aufgrund zusätzlicher Informationen auf sie geschlossen werden kann. Für die Bestimmbarkeit genügt jedoch nicht jede theoretische Möglichkeit der Identifizierung»
>
> — BGE 136 II 508 E. 3.2

Das Bundesgericht vertritt einen *relativen Personenbezug*: Massgebend ist, ob der Datenbearbeiter oder ein Dritter mit vernünftigem Aufwand an Mitteln und Zeit die Identität aufdecken kann. Dynamische IP-Adressen stellen nach dieser Rechtsprechung für denjenigen Personendaten dar, der über die rechtlichen und tatsächlichen Mittel verfügt, die Identität des Anschlussinhabers beim Provider in Erfahrung zu bringen.

Obschon der Begriff der Personendaten nach Art. 5 lit. a DSG weit auszulegen ist und auch berufliche sowie soziale Zusammenhänge einschliesst, bleiben die Daten einer juristischen Person aufgrund des rechtlichen Trennungsprinzips (Art. 52 ZGB) strikt von den Personendaten ihrer Organe oder der hinter ihr stehenden natürlichen Personen geschieden ([BGer 4A_4/2026 vom 17. November 2026](http://relevancy.bger.ch/cgi-bin/JumpCGI?id=17.11.2026_4A_4/2026) E. 4.1.1, E. 4.3). Auch bei einer Einpersonengesellschaft führt eine wirtschaftliche Personenidentität nicht automatisch zu einer Identität der Personendaten: Informationen über die Geschäftstätigkeit der Gesellschaft, deren Unterstellung unter einen Gesamtarbeitsvertrag oder kontrollierte Arbeitnehmende sind keine Personendaten des Geschäftsführers, selbst wenn dessen Name in Berichten funktional als Organ oder Patron erwähnt wird (BGer 4A_4/2026 E. 4.2 f.).

### Besonders schützenswerte Personendaten {#besonders-schuetzenswerte-daten}

Art. 5 lit. c DSG anerkennt bestimmte Datenkategorien als erhöht risikobehaftet für die Persönlichkeit:
- Daten über religiöse, weltanschauliche, politische oder gewerkschaftliche Ansichten oder Tätigkeiten;
- Daten über die Gesundheit, die Intimsphäre oder die Rasse oder Ethnie;
- genetische Daten und biometrische Daten, die eine natürliche Person eindeutig identifizieren;
- Daten über verwaltungs- und strafrechtliche Verfolgungen oder Sanktionen;
- Daten über Massnahmen der sozialen Hilfe.

Für besonders schützenswerte Daten gelten erhöhte Anforderungen: Die Einwilligung muss ausdrücklich erteilt werden (Art. 6 Abs. 7 lit. a DSG), die Weitergabe durch Private bedarf besonderer Rechtfertigung (Art. 30 Abs. 2 lit. c DSG), und Bundesorgane benötigen zwingend eine formellgesetzliche Grundlage (Art. 34 Abs. 2 lit. a DSG).

### Bearbeiten und Profiling {#bearbeiten-und-profiling}

Als *Bearbeiten* gilt jeder Umgang mit Personendaten, unabhängig von den angewandten Mitteln, insbesondere das Beschaffen, Speichern, Aufbewahren, Verwenden, Verändern, Bekanntgeben, Archivieren, Löschen oder Vernichten (Art. 5 lit. d DSG).

Neu definiert das revDSG den Begriff des *Profilings* (Art. 5 lit. f DSG): die automatisierte Bearbeitung von Personendaten, um bestimmte persönliche Aspekte einer Person zu bewerten, namentlich um Arbeitsleistung, wirtschaftliche Lage, Gesundheit, persönliche Vorlieben, Interessen, Zuverlässigkeit, Verhalten, Aufenthaltsort oder Ortswechsel zu analysieren oder vorherzusagen. Führt ein Profiling zu einer Verknüpfung von Daten, die eine Beurteilung wesentlicher Aspekte der Persönlichkeit erlaubt, liegt ein *Profiling mit hohem Risiko* vor (Art. 5 lit. g DSG), das strengeren Schutzmechanismen unterliegt.

### Verantwortlicher und Auftragsbearbeiter {#akteure-verantwortlicher-auftragsbearbeiter}

- **Verantwortlicher** (Art. 5 lit. j DSG): Die private Person oder das Bundesorgan, die oder das allein oder zusammen mit anderen über den Zweck und die Mittel der Bearbeitung entscheidet.
- **Auftragsbearbeiter** (Art. 5 lit. k DSG): Eine Person oder ein Organ, die oder das Personendaten im Auftrag des Verantwortlichen bearbeitet (z.B. IT-Dienstleister, Cloud-Anbieter, Payroll-Büro). Die Auftragsbearbeitung nach Art. 9 DSG ist nur zulässig, wenn die Daten so bearbeitet werden, wie der Verantwortliche es selbst tun dürfte, und keine gesetzliche oder vertragliche Geheimhaltungspflicht entgegensteht.

---

## Allgemeine Bearbeitungsgrundsätze (Art. 6 DSG) {#bearbeitungsgrundsaetze}

Jede Datenbearbeitung muss sich an den allgemeinen Grundsätzen von [Art. 6 DSG](/kommentar/dsg/art-006/) messen lassen:

{{< wortlaut gesetz="dsg" art="art-006" >}}

Die Grundsätze bilden das normative Rückgrat des Datenschutzrechts:
1. **Rechtmässigkeit (Abs. 1)**: Daten dürfen nicht im Widerspruch zur Rechtsordnung beschafft oder bearbeitet werden.
2. **Treu und Glauben (Abs. 2)**: Datenbearbeitungen dürfen nicht heimlich, irreführend oder entgegen berechtigten Erwartungen der betroffenen Person erfolgen.
3. **Verhältnismässigkeit (Abs. 2)**: Es dürfen nur diejenigen Daten erhoben und gespeichert werden, die für den verfolgten Zweck wirklich erforderlich und geeignet sind. Nicht mehr benötigte Daten sind zu anonymisieren oder zu löschen.
4. **Zweckbindung (Abs. 3)**: Daten dürfen nur zu dem Zweck bearbeitet werden, der bei der Beschaffung angegeben wurde, aus den Umständen ersichtlich oder gesetzlich vorgesehen ist.
5. **Erkennbarkeit / Transparenz (Abs. 3)**: Die Beschaffung von Personendaten und der Zweck ihrer Bearbeitung müssen für die betroffene Person erkennbar sein. Aufnahmen im öffentlichen Raum verletzen diesen Grundsatz, wenn Betroffene nicht auf die Kameras hingewiesen werden ([BGE 146 IV 226](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_006_BGE-146-IV-226_2020.html#consideration_3.1) E. 3.1: «Das Erstellen von Aufnahmen im öffentlichen Raum, auf welchen Personen oder Autokennzeichen erkennbar sind, stellt ein Bearbeiten von Personendaten […] dar»).
6. **Richtigkeit (Abs. 5)**: Wer Personendaten bearbeitet, muss sich über deren Richtigkeit vergewissern und unrichtige oder unvollständige Daten berichtigen oder vernichten.
7. **Datensicherheit (Art. 8 DSG)**: Der Verantwortliche und der Auftragsbearbeiter müssen durch angemessene technische und organisatorische Massnahmen (TOM) einen dem Risiko angemessenen Schutz gewährleisten, um Datensicherheitsverletzungen zu verhindern.

---

## Das dogmatische Zweisäulensystem: Private vs. Bundesorgane {#zweisauelensystem}

Das schweizerische Datenschutzrecht unterscheidet grundlegend zwischen der Datenbearbeitung durch Private und jener durch staatliche Behörden (Bundesorgane):

### Datenbearbeitung durch Private: Erlaubnis mit Missbrauchsverbot {#private-bearbeitung}

Im Privatrecht gilt der Grundsatz der **Erlaubnis mit Missbrauchsverbot**: Private dürfen Personendaten grundsätzlich ohne behördliche Bewilligung und ohne ausdrückliche gesetzliche Ermächtigung bearbeiten. Eine Rechtfertigung ist erst dann erforderlich, wenn eine *Persönlichkeitsverletzung* im Sinne von Art. 30 DSG vorliegt:
- Bearbeitung entgegen den Grundsätzen von Art. 6 oder Art. 8 DSG;
- Bearbeitung von Daten einer Person gegen deren ausdrücklichen Widerspruch;
- Bekanntgabe besonders schützenswerter Personendaten an Dritte ohne Rechtfertigung.

Liegt eine Persönlichkeitsverletzung vor, ist sie widerrechtlich, es sei denn, sie wird durch einen Rechtfertigungsgrund nach Art. 31 DSG legitimiert:
- **Einwilligung der betroffenen Person** (freiwillig, nach angemessener Information; bei besonders schützenswerten Daten oder Profiling mit hohem Risiko ausdrücklich);
- **Überwiegendes privates oder öffentliches Interesse** (z.B. Vertragsabwicklung, Bonitätsprüfung im Zusammenhang mit einem Vertragsabschluss, Kreditwürdigkeitsprüfungen gemäss [BGE 138 III 425](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-138-III-425_2012.html#consideration_4.1) E. 4.1 oder wissenschaftliche Forschung);
- **Gesetzliche Ermächtigung**.

In [BGE 138 II 346](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-138-II-346_2012.html#consideration_10.1) E. 10.1 betonte das Bundesgericht: Das Datenschutzgesetz «ergänzt und konkretisiert […] den bereits in Art. 28 Abs. 2 ZGB gewährleisteten Schutz der Persönlichkeit».

| Aspekt | Schweizer DSG (Private) | EU-DSGVO |
|---|---|---|
| **Grundprinzip** | Grundsätzliche Erlaubnis; Verbot erst bei Persönlichkeitsverletzung | Verbot mit Erlaubnisvorbehalt (jede Verarbeitung braucht Rechtsgrundlage) |
| **Rechtsgrundlage** | Nur bei Persönlichkeitsverletzung nötig (Art. 31 DSG) | Stets zwingend vorgeschrieben (Art. 6 DSGVO) |
| **Geschützte Personen** | Ausschliesslich natürliche Personen (seit revDSG) | Ausschliesslich natürliche Personen |
| **Bussenregime** | Strafbussen bis CHF 250'000 gegen fehlbare *natürliche Personen* | Verwaltungssanktionen bis EUR 20 Mio. oder 4 % des weltweiten Umsatzes gegen *Unternehmen* |

### Datenbearbeitung durch Bundesorgane: Gesetzmässigkeitsprinzip {#bundesorgane-bearbeitung}

Für Bundesorgane gilt das entgegengesetzte Prinzip: das **strenge Gesetzmässigkeitsprinzip** (Art. 34 DSG i.V.m. Art. 5 Abs. 1 und Art. 36 BV). Behörden dürfen Personendaten nur bearbeiten, wenn dafür eine ausdrückliche Rechtsgrundlage besteht. 

Besonders schützenswerte Personendaten oder Daten für ein Profiling dürfen Bundesorgane nur bearbeiten, wenn ein Gesetz im formellen Sinn dies ausdrücklich vorsieht (Art. 34 Abs. 2 lit. a DSG), es sei denn, die Bearbeitung ist für eine im Gesetz klar umschriebene Aufgabe unentbehrlich oder der Bundesrat ermächtigt dazu (Art. 34 Abs. 2 lit. b–c DSG).

---

## Pflichten der Verantwortlichen nach revDSG {#pflichten-verantwortliche}

Das revDSG verpflichtet Verantwortliche zu einer Reihe präventiver Schutz- und Dokumentationsmassnahmen (Governance):

1. **Datenschutz durch Technik und datenschutzfreundliche Voreinstellungen (Art. 7 DSG)**: 
   - *Privacy by Design*: Bearbeitungssysteme müssen von Beginn weg so konzipiert sein, dass Daten minimiert und geschützt werden.
   - *Privacy by Default*: Systeme müssen voreingestellt so konfiguriert sein, dass nur das für den Verwendungszweck absolut nötige Mindestmass an Daten bearbeitet wird.
2. **Umfassende Informationspflicht (Art. 19–21 DSG)**: Bei jeder Beschaffung von Personendaten – auch wenn die Daten nicht direkt bei der betroffenen Person erhoben werden – muss der Verantwortliche vorab über Identität, Kontaktdaten, Bearbeitungszweck, Empfänger und allfällige Auslandsübermittlungen informieren ([BGE 148 II 349](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-148-II-349_2022.html#consideration_4.1) E. 4.1). In der Praxis erfolgt dies über eine öffentlich zugängliche Datenschutzerklärung (Privacy Policy).
3. **Verzeichnis der Bearbeitungstätigkeiten (Art. 12 DSG)**: Verantwortliche und Auftragsbearbeiter müssen ein Verzeichnis ihrer Bearbeitungstätigkeiten führen. KMU mit weniger als 250 Mitarbeitenden sind davon befreit, sofern ihre Bearbeitungen nur ein geringes Risiko für Persönlichkeitsverletzungen bergen (Art. 24 DSV).
4. **Datenschutz-Folgenabschätzung (DSFA, Art. 22 DSG)**: Bringt eine geplante Bearbeitung voraussichtlich ein hohes Risiko für die Persönlichkeit oder die Grundrechte mit sich (insb. bei neuer Technologie, umfassendem Profiling oder umfangreicher Bearbeitung besonders schützenswerter Daten), muss vorab eine schriftliche DSFA durchgeführt werden.
5. **Meldung von Verletzungen der Datensicherheit (Art. 24 DSG)**: Bei Vorfällen, die zu einem hohen Risiko für die Persönlichkeit führen (z.B. Hackerangriff, Ransomware, Datenleck), muss der Verantwortliche den EDÖB *so rasch als möglich* informieren ([Art. 24 DSG](/kommentar/dsg/art-024/)). Betroffene Personen sind zu benachrichtigen, wenn es zu ihrem Schutz erforderlich ist oder der EDÖB es verlangt.
6. **Bekanntgabe von Personendaten ins Ausland (Art. 16–17 DSG)**: Daten dürfen nur in Länder übermittelt werden, die einen angemessenen gesetzlichen Datenschutz gewährleisten (Staatenliste im Anhang 1 der Datenschutzverordnung [DSV]). Fehlt ein solcher Schutz (z.B. USA), sind geeignete Garantien wie Standarddatenschutzklauseln (SCC) oder Binding Corporate Rules (BCR) erforderlich.

---

## Rechte der betroffenen Personen {#rechte-betroffene}

Das Datenschutzgesetz stattet betroffene Personen mit wirksamen subjektiven Kontrollrechten aus:

### Das Auskunftsrecht ([Art. 25 DSG](/kommentar/dsg/art-025/)) {#auskunftsrecht}

Das Auskunftsrecht bildet das Dreh- und Angelpunkt aller Betroffenenrechte: Nur wer weiss, welche Daten über ihn bearbeitet werden, kann seine Persönlichkeitsrechte effektiv wahrnehmen. Jede Person kann vom Verantwortlichen unentgeltlich verlangen:
- Bestätigung, ob Personendaten über sie bearbeitet werden;
- Bekanntgabe aller vorhandenen Daten in der Datensammlung;
- Bearbeitungszweck, Aufbewahrungsdauer, Herkunft der Daten, Kategorien von Empfängern und allfällige automatisierte Einzelentscheidungen.

Die Auskunft ist grundsätzlich innert 30 Tagen schriftlich oder in der Form, in der die Daten vorliegen, zu erteilen.

Das Auskunftsrecht darf auch zur Vorbereitung eines künftigen Zivilprozesses genutzt werden ([BGE 144 III 519](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-144-III-519_2018.html#consideration_5.2.1) E. 5.2.1). Die Grenze bildet das Rechtsmissbrauchsverbot: Es darf nicht zu einer verpönten Beweisausforschung missbraucht werden, wenn das Begehren ausschliesslich prozessfremden Schikanen oder reiner Neugier dient ([BGE 147 III 139](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-147-III-139_2021.html#consideration_1.7.2) E. 1.7.2: «Sowohl für den materiellen Anspruch auf Auskunft nach Datenschutzgesetz als auch für den zivilprozessualen Anspruch auf Beweisabnahme gilt sodann, dass diese nicht zu einer verpönten Beweisausforschung missbraucht werden dürfen»).

In persönlicher Hinsicht setzt das Auskunftsrecht nach [Art. 25 Abs. 1 DSG](/kommentar/dsg/art-025/) i.V.m. Art. 5 lit. b DSG voraus, dass eigene Personendaten der gesuchstellenden natürlichen Person bearbeitet werden; ein Anspruch auf Auskunft über Daten Dritter besteht nicht ([BGer 4A_4/2026 vom 17. November 2026](http://relevancy.bger.ch/cgi-bin/JumpCGI?id=17.11.2026_4A_4/2026) E. 4.1.2, E. 4.1.4). Organe oder Alleingesellschafter einer juristischen Person können über ihr eigenes Auskunftsrecht deshalb nicht mittelbar Daten herausverlangen, die ausschliesslich die Gesellschaft (oder deren Mitarbeitende) betreffen — ein Durchgriff kommt nur dort in Betracht, wo sich die bearbeiteten Daten zugleich unmittelbar auf die natürliche Person selbst beziehen (BGer 4A_4/2026 E. 4.2 f.).

Einschränkungen der Auskunft sind nur unter den engen Voraussetzungen von [Art. 26 DSG](/kommentar/dsg/art-026/) zulässig (gesetzliche Geheimhaltungspflichten, überwiegende Interessen Dritter oder überwiegende eigene Interessen des Verantwortlichen, wenn die Daten nicht an Dritte weitergegeben werden).

### Weitere Betroffenenrechte {#weitere-betroffenenrechte}

- **Recht auf Berichtigung, Löschung und Vernichtung (Art. 32 DSG)**: Unrichtige Daten müssen korrigiert werden. Rechtswidrig beschaffte oder nicht mehr benötigte Daten sind zu löschen (vgl. zur Videoüberwachung [BGE 142 III 263](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-142-III-263_2016.html#consideration_2.1) E. 2.1).
- **Recht auf Datenherausgabe und -übertragung (Datenportabilität, Art. 28 DSG)**: Betroffene können verlangen, dass ihnen ihre Daten, die sie dem Verantwortlichen bereitgestellt haben, in einem gängigen elektronischen Format herausgegeben oder einem anderen Anbieter übertragen werden.
- **Widerspruchsrecht**: Betroffene Personen können einer Bearbeitung oder Bekanntgabe jederzeit widersprechen (Art. 30 Abs. 2 lit. b DSG).

---

## Rechtsdurchsetzung, Aufsicht und Sanktionen {#rechtsdurchsetzung-und-sanktionen}

Das revDSG verfügt über ein dreigliedriges Durchsetzungsmodell:

### Zivilrechtlicher Klageweg ([Art. 41 DSG](/kommentar/dsg/art-041/)) {#zivilrechtlicher-klageweg}

Betroffene Personen können ihre Ansprüche gegen private Verantwortliche vor den Zivilgerichten geltend machen ([Art. 41 DSG](/kommentar/dsg/art-041/) i.V.m. [Art. 28 ff. ZGB](/kommentar/zgb/art-028/)). Zur Verfügung stehen:
- Abwehrklagen: Klage auf Verbot einer drohenden Persönlichkeitsverletzung, Beseitigung einer bestehenden Verletzung oder Feststellung der Widerrechtlichkeit;
- Klage auf Berichtigung, Löschung oder Vernichtung von Daten sowie Publikation des Urteils;
- Vermögensrechtliche Klagen: Schadenersatz (Art. 41 OR), Genugtuung (Art. 49 OR) und Herausgabe des Gewinns (Art. 423 OR).

Das Verfahren richtet sich nach der Schweizerischen Zivilprozessordnung (ZPO), in der Regel im vereinfachten Verfahren bei Streitwerten bis CHF 30'000 oder bei nichtvermögensrechtlichen Streitigkeiten.

### Aufsicht durch den EDÖB (Art. 49 ff. DSG) {#aufsicht-edoeb}

Der **Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB)** wacht über die Einhaltung der Datenschutzvorschriften des Bundes. Im revDSG wurden seine Kompetenzen massiv ausgebaut:
- Er eröffnet Untersuchungen von Amtes wegen oder auf Anzeige hin (Art. 49 DSG).
- Er verfügt über weitreichende Auskunfts- und Editionsrechte gegenüber Verantwortlichen (Art. 50 DSG).
- Bei festgestellten Verletzungen kann der EDÖB neu **verbindliche Verfügungen** erlassen (Art. 51 DSG): Er kann anordnen, dass eine Bearbeitung ganz oder teilweise angepasst, unterbrochen oder abgebrochen wird oder dass Personendaten gelöscht werden.

Gegen Verfügungen des EDÖB steht die Beschwerde an das Bundesverwaltungsgericht und anschliessend an das Bundesgericht offen.

Die anzeigende betroffene Person hat jedoch **keine Parteistellung** und **keinen Anspruch auf Erlass einer Verfügung** über die Nichteröffnung einer Untersuchung. Dies stellte das Bundesverwaltungsgericht in [BVGer A-9433/2025 vom 9. Dezember 2026](https://www.entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_A-9433-2025_2026-12-09.pdf) klar (Dispositiv Ziff. 1; Nichteintreten auf das subsidiäre Feststellungsbegehren, E. 1.4.2). Eine betroffene Person hatte den EDÖB wegen der Form der Auskunftserteilung (Art. 25 DSG) durch eine Bank angezeigt und bemängelte nach elektronischer Übermittlung, die Unterlagen seien unstrukturiert und unvollständig; der EDÖB verzichtete per E-Mail auf eine Untersuchung und lehnte den Erlass einer Verfügung ab. Das Gericht hielt fest, dass formlose Vorabklärungen vor einer Untersuchung nach Art. 49 Abs. 1 DSG informelles Verwaltungshandeln darstellen: «Demnach wird weder die Eröffnung noch die Nichteröffnung einer Untersuchung verfügt» (E. 3.2.1; beiläufig erwähnt es die Lehrmeinung, wonach ein Verzicht als Realakt nach Art. 25a VwVG aufgefasst werden kann). Die Mitteilungspflicht nach Art. 49 Abs. 4 DSG gilt sinngemäss auch bei Nichteröffnung, verlangt aber weder eine bestimmte Form noch eine Begründung: «Diese Informationen können allgemein gehalten werden und es besteht keine Begründungspflicht» (E. 3.2.2). «Diese Informationsrechte sind nicht mit der Parteistellung gleichzusetzen, die der betroffenen Person nach Art. 52 Abs. 2 DSG gerade nicht zukommt» (E. 3.2.2). Auch eine separate Verfügung über die fehlende Parteistellung ist nicht geschuldet, weil das VwVG im Stadium der formlosen Vorabklärungen nicht anwendbar ist (E. 3.3); für die Durchsetzung ihrer Ansprüche gegenüber privaten Verantwortlichen bleibt die betroffene Person auf den zivilrechtlichen Klageweg verwiesen (E. 3.2.3 f.).

*Wichtig*: Im Gegensatz zu europäischen Aufsichtsbehörden unter der DSGVO hat der EDÖB **keine Kompetenz zur Verhängung von administrativen Bussen**.

### Strafrechtliche Sanktionen (Art. 60–66 DSG) {#strafbestimmungen}

Ein besonderes Merkmal des schweizerischen Rechts ist das strafrechtliche Sanktionssystem:
- **Bussen bis zu CHF 250'000**: Bestraft werden vorsätzliche Verletzungen von Informations-, Auskunfts- und Meldepflichten (Art. 60 DSG), Verletzungen der beruflichen Schweigepflicht (Art. 62 DSG) sowie die vorsätzliche Missachtung von Verfügungen des EDÖB (Art. 63 DSG).
- **Adressat der Busse**: Bestraft werden grundsätzlich die **verantwortlichen natürlichen Personen** (z.B. Geschäftsführer, Projektleiter, Compliance-Beauftragte) und nicht das Unternehmen selbst.
- **Subsiditäre Unternehmensbusse**: Nur wenn die Ermittlung der handelnden Person unverhältnismässigen Aufwand verursachen würde und die Busse höchstens CHF 50'000 beträgt, kann das Unternehmen direkt gebüsst werden (Art. 64 Abs. 2 DSG).
- **Keine Bestrafung bei Fahrlässigkeit**: Bedingter Vorsatz genügt, Fahrlässigkeit bleibt straffrei.
- Zuständig für die Strafverfolgung sind die kantonalen Staatsanwaltschaften.

---

## Praxishinweise {#praxishinweise}

### Für Unternehmen und Datenbearbeiter {#praxishinweise-unternehmen}

- **Datenschutzerklärung lückenlos halten**: Die Informationspflicht nach Art. 19 DSG ist strafbewehrt (Art. 60 Abs. 1 lit. a DSG). Webseiten und Verträge müssen präzise und transparent über jede Datenbearbeitung, eingesetzte Tracking-Tools und Datenflüsse ins Ausland Auskunft geben.
- **Auftragsbearbeitungsverträge (AVV) abschliessen**: Wer Dienstleister (SaaS, Cloud, Hosting, HR) einbindet, muss sicherstellen, dass schriftliche Vereinbarungen gemäss Art. 9 DSG vorliegen, welche die datenschutzkonforme Bearbeitung und Datensicherheit garantieren.
- **Data-Breach-Prozesse definieren**: Bei Vorfällen mit hohem Risiko für Betroffene tickt die Uhr: Art. 24 DSG verlangt die Meldung an den EDÖB *so rasch als möglich*. Unternehmen benötigen ein Notfallkonzept zur raschen Risikobewertung.
- **Auskunftsbegehren strukturiert behandeln**: Auskunftsbegehren nach Art. 25 DSG müssen in der Regel binnen 30 Tagen beantwortet werden. Die vorsätzliche Erteilung falscher oder unvollständiger Auskunft ist strafbar (Art. 60 Abs. 1 lit. b DSG).
- **Auskunftsbegehren von Organen und juristischen Personen abgrenzen**: Juristische Personen besitzen unter dem revDSG kein datenschutzrechtliches Auskunftsrecht mehr — auch nicht in am 1. September 2023 erstinstanzlich hängigen Zivilverfahren (Art. 70 DSG). Verlangen Geschäftsführer oder Alleingesellschafter Auskunft nach [Art. 25 DSG](/kommentar/dsg/art-025/), beschränkt sich der Anspruch auf Angaben über diese natürliche Person selbst, nicht auf Daten über die Gesellschaft oder deren Personal (BGer 4A_4/2026 E. 4.3).

### Für betroffene Personen {#praxishinweise-betroffene}

- **Formlose Auskunftsbegehren**: Ein Auskunftsbegehren bedarf keiner besonderen Begründung und ist kostenlos. Es genügt ein schriftliches oder elektronisches Gesuch unter Beilage einer Identitätskopie.
- **Auskunft zur Vorbereitung von Ansprüchen**: Das Auskunftsrecht darf zulässigerweise genutzt werden, um Tatsachen für arbeitsrechtliche, versicherungsrechtliche oder haftpflichtrechtliche Streitigkeiten zu beschaffen. Erst wenn das Gesuch rein schikanös oder mutwillig ist, greift der Einwand des Rechtsmissbrauchs.
- **Keine mittelbare Auskunft für Gesellschaften**: Geschäftsführer oder Alleingesellschafter einer AG oder GmbH können über ihr persönliches Auskunftsrecht keine Informationen über den Geschäftsbetrieb der Gesellschaft oder kontrollierte Arbeitnehmende erzwingen (BGer 4A_4/2026 E. 4.3). Hierfür bleiben gesellschafts-, vertrags- oder zivilprozessrechtliche Einsichtsrechte massgebend.
- **Anzeige an den EDÖB**: Bei systematischen Missständen oder verweigerter Zusammenarbeit durch Datenbearbeiter kann jede Person den EDÖB informieren, damit dieser eine aufsichtsrechtliche Untersuchung einleitet. Anzeigeerstatter haben jedoch keine Parteistellung und keinen Anspruch auf eine anfechtbare Verfügung über die Nichteröffnung einer Untersuchung oder über ihre fehlende Parteistellung; der EDÖB informiert formlos ohne Begründungspflicht (Art. 49 Abs. 4, Art. 52 Abs. 2 DSG; BVGer A-9433/2025 E. 3.2.1 f., E. 3.3). Wer eine unvollständige oder verweigerte Auskunft eines privaten Verantwortlichen durchsetzen will, muss den zivilrechtlichen Klageweg beschreiten (BVGer A-9433/2025 E. 3.2.3 f.).

---

## Leitentscheide {#leitentscheide}

| Entscheid | Gegenstand | Kernaussage / Bedeutung für das Datenschutzrecht |
|---|---|---|
| [BGE 147 I 372](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-147-I-372_2021.html#consideration_2.2) | Art. 13 Abs. 2 BV, Art. 8 EMRK, DNA-Profil | Erkennungsdienstliche Erfassung und DNA-Profile berühren das Recht auf informationelle Selbstbestimmung; sie verlangen eine strenge Verhältnismässigkeitsprüfung. |
| [BGE 143 I 253](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-143-I-253_2017.html#consideration_3.2) | Art. 13 Abs. 2 BV, Observation von Versicherten | Von Art. 13 Abs. 2 BV wird jeder Umgang mit Daten erfasst. Verdeckte Überwachung verlangt eine hinreichend bestimmte gesetzliche Grundlage (Anlass zur Schaffung von Art. 43a ATSG). |
| [BGE 140 I 381](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-140-I-381_2014.html#consideration_4.1) | Art. 13 Abs. 2 BV, polizeiliche Datenbanken | Das Recht auf informationelle Selbstbestimmung schützt die Befugnis des Einzelnen, über Preisgabe und Verwendung persönlicher Daten zu entscheiden. |
| [BGE 138 II 346](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-138-II-346_2012.html#consideration_6.1) | Google Street View, Art. 28 ZGB, aDSG | Grundlegendes Urteil zum Begriff der Personendaten bei Bildaufnahmen, zu den Bearbeitungsgrundsätzen und zur Interessenabwägung bei Massendaten im Internet. |
| [BGE 136 II 508](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-136-II-508_2010.html#consideration_3.2) | Logistep, IP-Adressen, Urheberrecht | IP-Adressen sind Personendaten, wenn sie einer Person zugeordnet werden können. Heimliche Datensammlung zur Verfolgung von Urheberrechtsverletzungen war ohne Rechtfertigung unzulässig. |
| [BGE 146 IV 226](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_006_BGE-146-IV-226_2020.html#consideration_3.1) | Dashcam-Aufnahmen, Art. 141 StPO | Heimliche Dashcam-Aufnahmen im öffentlichen Raum verletzen den Transparenzgrundsatz nach DSG und sind im Strafprozess nur unter strengen Voraussetzungen verwertbar. |
| [BGE 144 III 519](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-144-III-519_2018.html#consideration_5.2.1) | Auskunftsrecht, Vorbereitung Zivilprozess | Das datenschutzrechtliche Auskunftsrecht darf grundsätzlich auch zur Vorbereitung eines künftigen Zivilprozesses eingesetzt werden; kein automatischer Rechtsmissbrauch. |
| [BGE 147 III 139](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-147-III-139_2021.html#consideration_1.7.2) | Auskunftsrecht, Beweisausforschung | Das Auskunftsrecht darf nicht zur verpönten Beweisausforschung (*Fishing Expedition*) zweckentfremdet werden; Grenzen der Auskunft über die Datenherkunft. |
| [BGE 142 III 263](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-142-III-263_2016.html#consideration_2.1) | Videoüberwachung in Liegenschaft | Videoüberwachung in Wohnliegenschaften berührt die Privatsphäre; Beseitigung und Unterlassung stützen sich auf das Zusammenspiel von Art. 28 ZGB und DSG. |
| [BGE 138 III 425](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-138-III-425_2012.html#consideration_4.1) | Bonitätsdaten, Wirtschaftsauskunftei | Bearbeitung und Weitergabe von Bonitätsdaten durch Auskunfteien bedürfen eines überwiegenden Interesses und unterliegen strengen Aktualitäts- und Relevanzanforderungen. |
| [BGE 148 II 349](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-148-II-349_2022.html#consideration_4.1) | Informationspflicht, Amtshilfe | Tragweite der behördlichen Informationspflicht bei der Beschaffung und Weitergabe von Personendaten Dritter im internationalen Steueramtshilfeverfahren. |
| [BGer 4A_4/2026 vom 17. November 2026](http://relevancy.bger.ch/cgi-bin/JumpCGI?id=17.11.2026_4A_4/2026) | Art. 5 lit. a/b, Art. 25, Art. 70 DSG, Auskunftsrecht GmbH und Geschäftsführer | Art. 70 DSG gilt auch für am 1. September 2023 in erster Instanz hängige Zivilklagen (Wegfall der Aktivlegitimation juristischer Personen). Daten über die Gesellschaft und deren Arbeiter sind auch bei einer Einpersonengesellschaft keine Personendaten des Geschäftsführers. |
| [BVGer A-9433/2025 vom 9. Dezember 2026](https://www.entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_A-9433-2025_2026-12-09.pdf) | Art. 49, Art. 52 Abs. 2 DSG, Anzeige beim EDÖB, Rechtsverweigerung | Keine Parteistellung und kein Verfügungsanspruch der anzeigenden Person bei Nichteröffnung einer EDÖB-Untersuchung; formlose Information ohne Begründungspflicht genügt (Art. 49 Abs. 4 DSG). Durchsetzung gegenüber Privaten auf dem Zivilweg. |

---

## Literatur {#literatur}

- David Rosenthal / Yvonne Jöhri, Handkommentar zum Datenschutzgesetz, Basel 2008.
- Beat Rudin / David Baeriswyl (Hrsg.), Praxiskommentar zum Schweizerischen Datenschutzgesetz, Zürich/Basel/Genf 2023.
- Adrian Bieri / Julian Powell, Datenschutzgesetz (DSG), Zürcher Kommentar, Zürich 2023.
- Urs Belser / David Rosenthal / Astrid Epiney (Hrsg.), Basler Kommentar zum Datenschutzgesetz und Öffentlichkeitsgesetz, 4. Aufl., Basel 2024.
