---
title: "Kindesschutzrecht: Grundlagen, Massnahmensystem und Verfahren"
date: 2026-10-26
lastmod: 2026-12-31
description: "Umfassende systematische Darstellung des schweizerischen Kindesschutzrechts (ZGB): Verfassungs- und völkerrechtliche Grundlagen, Leitprinzipien (Kindeswohl, Subsidiarität, Verhältnismässigkeit), Gefährdungstatbestand, Massnahmensystem (Art. 307–312 ZGB), Behördenorganisation (KESB), Verfahrensgrundsätze sowie das Verhältnis zum Zivilgericht."
tags: ["Kindesschutz", "Kindesschutzrecht", "Kindeswohl", "KESB", "Familienrecht", "ZGB", "Beistandschaft", "Obhutsentzug", "Fremdplatzierung", "elterliche Sorge", "Kindesanhörung", "Gefährdungsmeldung"]
typ: grundlage
kurz: "Das schweizerische Kindesschutzrecht schützt Minderjährige vor Gefährdungen ihrer körperlichen, geistigen oder seelischen Entwicklung, wenn die Eltern nicht selbst für Abhilfe sorgen können. Gesteuert von den Maximen des Kindeswohls, der Subsidiarität und der Verhältnismässigkeit reicht das gesetzliche Massnahmensystem von niederschwelligen Weisungen (Art. 307 ZGB) über Beistandschaften (Art. 308 ZGB) und den Obhutsentzug (Art. 310 ZGB) bis zur Ultima Ratio des Sorgerechtsentzugs (Art. 311 ZGB). Angeordnet werden die Massnahmen durch die interdisziplinäre Kindes- und Erwachsenenschutzbehörde (KESB) oder im Rahmen von Eheschutz- und Scheidungsverfahren durch das Zivilgericht."
sachgebiete: [familienrecht.kinder, zivilprozess]
normen:
  - { gesetz: bv, art: art-011 }
  - { gesetz: zgb, art: art-307 }
  - { gesetz: zgb, art: art-308 }
  - { gesetz: zgb, art: art-310 }
  - { gesetz: zgb, art: art-311 }
  - { gesetz: zgb, art: art-312 }
  - { gesetz: zgb, art: art-314a }
  - { gesetz: zgb, art: art-314c }
  - { gesetz: zgb, art: art-314d }
  - { gesetz: zgb, art: art-315a }
  - { gesetz: zgb, art: art-440 }
  - { gesetz: zgb, art: art-445 }
  - { gesetz: zgb, art: art-446 }
  - { gesetz: zgb, art: art-450 }
stichworte: ["Kindesschutz", "Kindeswohl", "bonum infantis", "KESB", "Kindesschutzbehörde", "Subsidiarität", "Verhältnismässigkeit", "Erziehungsbeistandschaft", "Besuchsbeistandschaft", "Obhutsentzug", "Aufenthaltsbestimmungsrecht", "Fremdplatzierung", "Sorgerechtsentzug", "elterliche Sorge", "Kindesanhörung", "Kindesvertretung", "Gefährdungsmeldung", "Meldepflicht", "Melderecht", "Offizialmaxime", "Untersuchungsmaxime", "vorsorgliche Massnahmen", "Superprovisorium", "Pflegefamilie", "Heimunterbringung"]
revisions:
  - date: 2026-12-31
    by: "Claude Code"
    model: "claude-sonnet-5-6"
    note: "Aussage zur Zusammensetzung der KESB belegt und berichtigt: Das Gesetz verlangt keine bestimmten Ausbildungen (Botschaft BBl 2006 7001, S. 7073; BGE 148 I 251 E. 3.6.4.1). Übriger Text nicht geprüft."
  - date: 2026-10-26
    by: "Antigravity"
    model: "gemini-3.8-flash"
    note: "Erstfassung Querschnittsthema Kindesschutzrecht nach Skill glossagens-themen (Typ grundlage). Verfassungs- und Gesetzesnormen per {{< wortlaut >}} aus der Fedlex-Konsolidierung (scripts/wortlaut.py). 15 Leitentscheide als Volltext von entscheidsuche.ch geladen; Erwägungsnummern, Anker und Zitate maschinell abgeglichen (pruefen.py)."
---

## Überblick {#ueberblick}

Das schweizerische Kindesschutzrecht bildet den rechtlichen Rahmen für den Schutz von Minderjährigen vor Gefährdungen ihrer körperlichen, geistigen, psychischen oder sozialen Entwicklung. Es greift ein, wenn die sorge- und obhutsberechtigten Eltern nicht gewillt oder nicht in der Lage sind, eine dem Kind drohende oder bereits eingetretene Beeinträchtigung eigenständig abzuwenden. Das Kindesschutzrecht bewegt sich im verfassungsrechtlichen Spannungsfeld zwischen dem elementaren Schutzanspruch des Kindes ([Art. 11 BV](/kommentar/bv/art-011/)), dem grundrechtlichen Schutz des Familienlebens der Eltern (Art. 13 Abs. 1 BV, Art. 8 EMRK) und dem Primat der privaten Elternverantwortung.

Systematisch ist der zivilrechtliche Kindesschutz im Zivilgesetzbuch (ZGB, SR 210) im Dritten Titel des Zweiten Teils geregelt (Art. 307–327c ZGB). Das behördliche Verfahren und die behördliche Organisation richten sich nach den Bestimmungen des Erwachsenenschutzrechts (Art. 440 ff. ZGB), welche gemäss Art. 314 Abs. 1 ZGB für das Kindesschutzverfahren vor der Kindes- und Erwachsenenschutzbehörde (KESB) sinngemäss gelten. Hängt das Schutzbedürfnis mit einer elterlichen Trennung oder Scheidung zusammen, liegt die Entscheidzuständigkeit für Kindesschutzmassnahmen primär beim zuständigen Zivilgericht (Art. 315a ZGB; Art. 271 ff., Art. 295 ff. ZPO).

Das materielle Kindesschutzrecht beruht auf einem **gestuften Massnahmensystem (Kaskadenprinzip)**: Die Eingriffsintensität reicht von niederschwelligen Weisungen bis zur Trennung des Kindes von seinen Eltern oder dem vollständigen Entzug der elterlichen Sorge.

| Massnahmenstufe | Gesetzliche Norm | Typischer Regelungsgehalt | Eingriffsintensität | Typische Anwendungsfälle |
|---|---|---|---|---|
| **Geeignete Massnahmen** | [Art. 307 ZGB](/kommentar/zgb/art-307/) | Ermahnung, Erziehungsweisungen, Verpflichtung zur Therapie/Beratung, Aufsichtsperson | Gering bis mittel | Uneinigkeit über Schutzimpfungen, Schulpflichtverletzungen, Festlegung von Verhaltensregeln beim Kontakt |
| **Beistandschaft für Kinder** | [Art. 308 ZGB](/kommentar/zgb/art-308/) | Beratung und Hilfe (Abs. 1), Besuchsüberwachung / Besuchsregelung (Abs. 2), Vertretung (Abs. 3) | Mittel bis intensiv | Komplexe Erziehungsdefizite, hochstrittiges Besuchsrecht, Vertretung bei Vaterschafts- und Unterhaltsfragen |
| **Entzug des Aufenthaltsbestimmungsrechts** | Art. 310 ZGB | Trennung von den Eltern, Fremdplatzierung in Pflegefamilie oder Heim | Schwerer Eingriff | Schwere Verwahrlosung, Misshandlung, akute elterliche Sucht- oder Geisteskrankheit, dauerhafte Obhutsunfähigkeit |
| **Entzug der elterlichen Sorge** | [Art. 311/312 ZGB](/kommentar/zgb/art-311/) | Vollständiger Verlust der Sorgebefugnisse; Ernennung eines Vormunds (Art. 327a ZGB) | Ultima Ratio (schwerster Eingriff) | Dauerhafte Vernachlässigung, schwerer Missbrauch, Totalausfall der Eltern, Freigabe zur Adoption |
| **Kindesvermögensschutz** | Art. 318 ff., Art. 324 f. ZGB | Weisungen, Rechnungslegung, Entzug der Vermögensverwaltung, Vermögensbeistandschaft | Variabel | Gefährdung von Kindeserbschaften oder Schenkungen durch elterliche Zweckentfremdung |

## Verfassungs- und völkerrechtliche Grundlagen {#grundlagen}

### Schutz der Kinder und Jugendlichen (Art. 11 BV) {#art-11-bv}

{{< wortlaut gesetz="bv" art="art-011" >}}

[Art. 11 BV](/kommentar/bv/art-011/) statuiert ein eigenständiges Grundrecht von Kindern und Jugendlichen auf besonderen Schutz ihrer körperlichen und geistigen Unversehrtheit sowie auf Förderung ihrer Entwicklung. Die Norm richtet sich sowohl als verfassungsrechtlicher Schutzauftrag an den Gesetzgeber als auch als unmittelbar anwendbares Grundrecht an Behörden und Gerichte. Die Bestimmung bildet das verfassungsrechtliche Fundament für das Eingreifen des Staates im Falle eines Versagens der primär verantwortlichen Eltern.

### UN-Kinderrechtskonvention (KRK) {#un-krk}

Die Schweiz hat das Übereinkommen über die Rechte des Kindes vom 20. November 1989 (KRK; SR 0.107) ratifiziert. Zwei Grundsätze der Konvention prägen das schweizerische Kindesschutzrecht unmittelbar:

1. **Vorrang des Kindeswohls (Art. 3 Abs. 1 KRK)**: Bei allen Massnahmen, die Kinder betreffen, gleichviel ob sie von öffentlichen oder privaten Einrichtungen der sozialen Fürsorge, Gerichten, Verwaltungsbehörden oder Gesetzgebungsorganen getroffen werden, ist das Wohl des Kindes ein Gesichtspunkt, der vorrangig zu berücksichtigen ist (*the best interests of the child shall be a primary consideration*).
2. **Recht auf Anhörung und Gehör (Art. 12 KRK)**: Dem Kind, das fähig ist, sich eine eigene Meinung zu bilden, wird das Recht zugesichert, diese Meinung in allen das Kind berührenden Angelegenheiten frei zu äussern; die Meinung des Kindes muss angemessen und entsprechend seinem Alter und seiner Reife berücksichtigt werden.

### Schutz des Familienlebens (Art. 8 EMRK) {#art-8-emrk}

Kindesschutzmassnahmen — namentlich die Trennung eines Kindes von seinen Eltern oder der Entzug elterlicher Befugnisse — berühren stets das in Art. 8 Ziff. 1 EMRK und Art. 13 Abs. 1 BV garantierte Recht auf Achtung des Familienlebens.

Jeder Eingriff bedarf daher einer gesetzlichen Grundlage im formellen Recht, eines legitimen Eingriffszwecks und der Verhältnismässigkeit (Art. 8 Ziff. 2 EMRK, Art. 36 BV). Das Bundesgericht hielt im Grundsatzurteil [BGE 120 II 384](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-120-II-384_1994-11-21.html#consideration_5.) (E. 5) fest: «Die gesetzliche Grundlage für diesen schweren Eingriff in die Rechte der Eltern ist in der Schweiz durch Art. 310 ff. ZGB gegeben.» Die Rechtsprechung unterstreicht, dass die Aufhebung der Obhut und die Fremdplatzierung einen schweren Eingriff darstellen, der einer sorgfältigen Interessenabwägung und fortlaufenden Überprüfung bedarf, sobald sich die häuslichen Verhältnisse stabilisieren.

## Die Leitprinzipien des Kindesschutzrechts {#leitprinzipien}

Das gesamte materielle und formelle Kindesschutzrecht wird von fünf fundamentalen Dogmen und Auslegungsregeln beherrscht:

### Das Kindeswohl (bonum infantis) {#kindeswohl}

Das Kindeswohl ist die oberste Maxime, Richtschnur und Schranke jeglichen kindesschutzrechtlichen Handelns. Es ist ein unbestimmter Rechtsbegriff, der im Einzelfall unter Berücksichtigung sämtlicher tatsächlicher, psychologischer, entwicklungsbiologischer und sozialer Umstände konkretisiert werden muss. Das Bundesgericht verlangt eine ganzheitliche Betrachtung: Massgeblich sind unter anderem die körperliche Sicherheit, eine stabile emotionale Bindung zu verlässlichen Bezugspersonen, eine altersgerechte Förderung der intellektuellen und sozialen Fähigkeiten sowie der Schutz vor schädlichen Einflüssen und Loyalitätskonflikten.

### Subsidiarität {#subsidiaritaet}

Der Grundsatz der Subsidiarität regelt das Verhältnis zwischen der Familie und dem Staat. Die Erziehung und Pflege des Kindes obliegt primär den Eltern (Art. 301 Abs. 1 ZGB). Der Staat darf im Bereich des Kindesschutzes erst und nur insoweit eingreifen, als die Eltern nicht von sich aus für Abhilfe sorgen können oder wollen ([Art. 307 Abs. 1 ZGB](/kommentar/zgb/art-307/)). Staatliche Zwangsmassnahmen sind zudem subsidiär gegenüber freiwilligen Hilfs- und Beratungsangeboten (z. B. Mütter- und Väterberatung, Erziehungsberatung, Familienbegleitung).

### Komplementarität {#komplementaritaet}

Kindesschutzmassnahmen sind komplementärer Natur: Sie sollen die Eltern in ihrer Erziehungsfunktion nicht verdrängen, sondern unterstützen, ergänzen und befähigen. Die behördliche Hilfe hat dort anzusetzen, wo die Ressourcen der Familie versagen, und soll den Eltern ermöglichen, ihre elterliche Verantwortung baldmöglichst wieder vollumfänglich autonom wahrzunehmen.

### Verhältnismässigkeit {#verhaeltnismaessigkeit}

Der verfassungs- und zivilrechtliche Grundsatz der Verhältnismässigkeit (Art. 5 Abs. 2 BV; Art. 389 Abs. 2 i.V.m. Art. 440 Abs. 3 ZGB) verlangt, dass jede Massnahme:
1. **geeignet** ist, um die drohende Gefährdung des Kindes effektiv abzuwenden;
2. **erforderlich** ist, mithin die mildeste wirksame Schutzmassnahme gewählt wird;
3. **angemessen (proportional)** ist, sodass der Eingriffszweck in einem vernünftigen Verhältnis zur Schwere des Grundrechtseingriffs bei Kind und Eltern steht.

Wie das Bundesgericht in [BGE 146 III 313](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-313_2020.html#consideration_6.2.7) (E. 6.2.7) klarstellte: «Der Grundsatz der Verhältnismässigkeit, der das gesamte Kindesschutzrecht beherrscht, verlangt sodann, dass die verfügte Massnahme zur Abwendung der Kindeswohlgefährdung geeignet und erforderlich ist».

### Kaskadenprinzip (Stufenfolge der Massnahmen) {#kaskadenprinzip}

Das Gesetz sieht eine hierarchische Stufenleiter von Massnahmen vor. Wie das Bundesgericht im Grundsatzentscheid [BGE 141 III 472](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-141-III-472_2015.html#consideration_4.5) (E. 4.5) darlegte:
> «Bei den Kindesschutzmassnahmen geht es nämlich um das von Amtes wegen erfolgende Eingreifen der Kindesschutzbehörde bei einer Gefährdung des Kindes, wobei je nach Gefährdungsgrad eine Stufenfolge vorgesehen ist. Kann der Gefährdung des Kindes nicht anders begegnet werden, d.h. sind Massnahmen nach Art. 307 f. ZGB ungenügend, ist das Kind gemäss Art. 310 ZGB den Eltern wegzunehmen und angemessen unterzubringen (sog. Fremdplatzierung). Wenn selbst diese einschneidende Massnahme zur Wahrung des Kindeswohls nicht ausreicht, kann den Eltern unter den in Art. 311 Abs. 1 ZGB genannten Bedingungen das Sorgerecht entzogen werden.» Es handelt sich dabei um eine *ultima ratio*, welche nur Platz greift, wenn alle anderen Massnahmen keinen Erfolg versprechen (Prinzip der Subsidiarität).

## Der Eingriffstatbestand: Gefährdung des Kindeswohls {#eingriffstatbestand}

### Begriff der Kindeswohlgefährdung {#begriff-gefaehrdung}

Sämtliche zivilrechtlichen Kindesschutzmassnahmen (Art. 307–312 ZGB) setzen tatbeständlich voraus, dass das Wohl des Kindes **gefährdet** ist.

Die gefestigte bundesgerichtliche Leitformel lautet ([BGE 150 III 49](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-150-III-49_2024.html#consideration_3.3.3) E. 3.3.3):
> «Das Wohl des Kindes ist nach überkommener Rechtsprechung gefährdet, sobald nach den Umständen die ernstliche Möglichkeit einer Beeinträchtigung des körperlichen, sittlichen oder geistigen Wohls des Kindes vorauszusehen ist. Die Gefährdung kann nur in jedem einzelnen Fall unter Berücksichtigung der Gesamtheit aller Umstände bestimmt werden. Sie muss einigermassen konkret sein, auch wenn regelmässig prognostische Elemente miteinzubeziehen sind. Dabei ist unerheblich, worauf die Gefährdung zurückzuführen ist; auch auf ein Verschulden der Eltern kommt es nicht an.»

### Prognosecharakter und Verschuldensunabhängigkeit {#prognose-verschulden}

Kindesschutz ist präventiv und zukunftsorientiert:
- **Prognose**: Der behördliche Entscheid verlangt eine fundierte Risikoprognose über die weitere Entwicklung des Kindes ([BGE 120 II 384](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-120-II-384_1994-11-21.html#consideration_4.) E. 4d).
- **Verschuldensunabhängigkeit**: Kindesschutzmassnahmen sind keine strafrechtlichen Sanktionen gegen Eltern. Ob die Gefährdung auf einem elterlichen Fehlverhalten, einer psychischen Erkrankung, einer geistigen Behinderung, einer Überforderung oder auf äusseren Faktoren gründet, spielt für die Anordnung keine Rolle ([BGE 144 III 442](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-144-III-442_2018.html#consideration_4.3) E. 4.3). Massgeblich ist ausschliesslich die objektive Schutzbedürftigkeit des Kindes.

### Typische Gefährdungslagen in der Praxis {#typsiche-gefaehrdungslagen}

1. **Körperliche und sexuelle Integritätsverletzungen**: Körperliche Züchtigung, Misshandlung, Vernachlässigung der Ernährung oder medizinischen Pflege, sexueller Missbrauch.
2. **Psychische und seelische Gefährdung**: Chronische emotionale Kälte, ständige Demütigungen, schwere Verwahrlosung des häuslichen Umfelds.
3. **Destruktive Elternkonflikte (Hochstrittigkeit)**: Extreme Loyalitätskonflikte nach Trennung oder Scheidung, Instrumentalisierung des Kindes gegen den anderen Elternteil, systematische Verweigerung des persönlichen Verkehrs, schwere Entfremdungsdynamiken.
4. **Medizinische Schutzverweigerung**: Uneinigkeit oder beharrliche Verweigerung lebensnotwendiger oder fachlich dringend empfohlener medizinischer Behandlungen oder Schutzimpfungen ([BGE 146 III 313](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-313_2020.html)).
5. **Schulversäumnisse und Ausbildungsgefährdung**: Chronischer Schulabschnitt, beharrliche Verweigerung der Schulpflicht durch Eltern oder Jugendliche.

## Das zivilrechtliche Massnahmensystem (Art. 307–312 ZGB) {#massnahmensystem}

### Geeignete Massnahmen (Art. 307 ZGB) {#art-307-zgb}

{{< wortlaut gesetz="zgb" art="art-307" >}}

[Art. 307 ZGB](/kommentar/zgb/art-307/) bildet die Generalklausel für den niederschwelligen Kindesschutz:
- **Ermahnung (Abs. 3)**: Formelle Rüge der Behörde an die Eltern mit der Aufforderung, ein bestimmtes Verhalten zu ändern oder zu unterlassen.
- **Weisungen (Abs. 3)**: Verbindliche Handlungs-, Duldungs- oder Unterlassungspflichten bezüglich Pflege, Erziehung, Ausbildung oder Gesundheit. Beispiele: Verpflichtung zur Teilnahme an einer Erziehungsberatung, Auflage zur Durchführung einer Psychotherapie, Weisungen über das Aufsuchen eines Schulpsychologischen Dienstes oder die Durchführung von Schutzimpfungen ([BGE 146 III 313](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-313_2020.html)). Auch das Verbot, mit dem Kind ins Ausland umzuziehen, kann bei drohender Gefährdung Gegenstand einer Weisung sein ([BGE 136 III 353](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-136-III-353_2010.html#consideration_3.3) E. 3.3).
- **Aufsichtsperson (Abs. 3)**: Bestimmung einer Fachperson oder Stelle (z. B. Sozialdienst, Jugendberatung), der die Eltern periodisch Einblick und Auskunft geben müssen.

Weisungen können unter der Strafdrohung von Art. 292 StGB (Ungehorsam gegen amtliche Verfügungen) erlassen werden.

### Beistandschaft für Kinder (Art. 308 ZGB) {#art-308-zgb}

{{< wortlaut gesetz="zgb" art="art-308" >}}

Reichen die Massnahmen nach Art. 307 ZGB nicht aus, ernennt die Behörde gemäss [Art. 308 ZGB](/kommentar/zgb/art-308/) einen Beistand oder eine Beiständin. Das Gesetz unterscheidet drei Ausgestaltungen:

1. **Erziehungsbeistandschaft (Art. 308 Abs. 1 ZGB)**: Der Beistand unterstützt die Eltern mit Rat und Tat bei der Erziehung und Pflege. Die elterliche Sorge verbleibt vollumfänglich bei den Eltern; der Beistand hat keine Vertretungsmacht gegen den Willen der Eltern.
2. **Besondere Befugnisse, namentlich Besuchsbeistandschaft (Art. 308 Abs. 2 ZGB)**: Dem Beistand werden konkrete Befugnisse übertragen, typischerweise die Organisation, Überwachung und Begleitung des persönlichen Verkehrs ([Art. 273 f. ZGB](/kommentar/zgb/art-273/)). Der Beistand vermittelt bei Übergaben, organisiert begleitete Besuchstage und legt bei Uneinigkeit Termine fest.
   - *Schranke*: Die Beistandschaft darf nicht eingesetzt werden, um einen Kontakt gegen das Kindeswohl oder gegen den nachdrücklichen Willen heranwachsender Kinder zu erzwingen ([BGE 126 III 219](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-126-III-219_2000-04-07.html#consideration_2.) E. 2). Ist die Erziehungsfähigkeit der Eltern im Übrigen intakt, darf die Behörde keine allgemeine Erziehungsbeistandschaft anordnen, sondern muss sich auf die Besuchsbeistandschaft nach Abs. 2 beschränken ([BGE 140 III 241](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-140-III-241_2014.html#consideration_4.2) E. 4.2).
3. **Vertretungsbeistandschaft und Beschränkung der elterlichen Sorge (Art. 308 Abs. 3 ZGB)**: Die Kindesschutzbehörde kann den Eltern die Vertretungsbefugnis für bestimmte Angelegenheiten entziehen und diese dem Beistand exklusiv übertragen (z. B. Geltendmachung des Kindesunterhalts, Vaterschaftsklage, Wahrnehmung von Rechten in Schul- oder Strafverfahren).

### Entzug des Aufenthaltsbestimmungsrechts und Fremdplatzierung (Art. 310 ZGB) {#art-310-zgb}

{{< wortlaut gesetz="zgb" art="art-310" >}}

Kann der Gefährdung des Kindes nicht mit ambulanten Massnahmen (Art. 307, 308 ZGB) begegnet werden, entzieht die Behörde den Eltern das Recht, den Aufenthaltsort des Kindes zu bestimmen (sog. Obhutsentzug nach Art. 310 Abs. 1 ZGB), und platziert das Kind bei Pflegeeltern oder in einem geeigneten Heim.

- **Rechtsnatur**: Es handelt sich um eine einschneidende Massnahme, bei der das Kind aus seinem häuslichen Umfeld herausgerissen wird. Die übrigen Teilgehalte der elterlichen Sorge (z. B. Namensgebung, religiöse Erziehung, gesetzliche Vertretung in Vermögensfragen) verbleiben bei den Eltern ([BGE 128 III 9](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-128-III-9_2002.html) E. 4).
- **Rücknahmeverbot (Art. 310 Abs. 3 ZGB)**: Hat ein Kind längere Zeit bei Pflegeeltern gelebt, kann die Behörde den Eltern die Rücknahme untersagen, wenn der Beziehungsabbruch und die Umplatzierung die seelische und geistige Entwicklung des Kindes ernstlich gefährden würden ([BGE 111 II 119](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-111-II-119_1985-08-27.html#consideration_5.) E. 5; [BGE 144 III 442](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-144-III-442_2018.html#consideration_4.3) E. 4.3).

### Entzug der elterlichen Sorge (Art. 311 und 312 ZGB) {#art-311-312-zgb}

{{< wortlaut gesetz="zgb" art="art-311" >}}

{{< wortlaut gesetz="zgb" art="art-312" >}}

Der Entzug der elterlichen Sorge ([Art. 311 ZGB](/kommentar/zgb/art-311/)) ist die *ultima ratio* des Kindesschutzrechts. Er greift nur Platz, wenn alle milderen Massnahmen — einschliesslich einer Fremdplatzierung — erfolglos geblieben sind oder von vornherein aussichtslos erscheinen ([BGE 141 III 472](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-141-III-472_2015.html#consideration_4.5) E. 4.5).

- **Voraussetzungen (Art. 311 Abs. 1 ZGB)**:
  1. Dauerndes Unvermögen der Eltern zur Ausübung der elterlichen Sorge (z. B. infolge schwerer geistiger Behinderung, chronischer Psychose oder langjähriger Inhaftierung); oder
  2. Schwere Vernachlässigung des Kindes, beharrliche Verletzung der elterlichen Pflichten oder Verwahrlosung.
- **Rechtsfolgen**: Den Eltern werden sämtliche Sorgebefugnisse entzogen. Wird beiden Eltern die Sorge entzogen, ernennt die Kindesschutzbehörde dem Kind gemäss Art. 327a ZGB einen Vormund.
- **Einvernehmlicher Entzug (Art. 312 ZGB)**: Die Eltern können den Entzug selbst beantragen, wenn wichtige Gründe vorliegen (Ziff. 1) oder wenn sie in die künftige Adoption des Kindes einwilligen (Ziff. 2).

### Kindesvermögensschutz (Art. 318 ff. ZGB) {#kindesvermoegensschutz}

Verwalten die Eltern ein Kindesvermögen (z. B. aus Erbschaften oder Schenkungen) nicht ordnungsgemäss, trifft die Kindesschutzbehörde Massnahmen zum Vermögensschutz:
- Weisungen über die Anlage und Berichterstattung (Art. 324 Abs. 1 ZGB);
- Verpflichtung zur Sicherheitsleistung oder Hinterlegung (Art. 324 Abs. 2 ZGB);
- Entzug der elterlichen Vermögensverwaltung und Errichtung einer Beistandschaft (Art. 325 ZGB).

## Behördenorganisation und Verfahrensrecht {#organisation-und-verfahren}

### Die Fachbehörde KESB (Art. 440 ZGB) {#kesb}

{{< wortlaut gesetz="zgb" art="art-440" >}}

Mit dem Inkrafttreten des revidierten Kindes- und Erwachsenenschutzrechts am 1. Januar 2013 wurden die früheren vormundschaftlichen Laienbehörden durch professionelle, interdisziplinäre Fachbehörden abgelöst. Die KESB ist eine behördliche Fachinstanz, die zwingend aus mindestens drei Mitgliedern besteht (Art. 440 Abs. 2 ZGB). Die Interdisziplinarität war eines der Hauptziele der Revision ([BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.6.4.1) E. 3.6.4.1). Das Gesetz schreibt den einzelnen Mitgliedern keine bestimmte Ausbildung vor; nach der Botschaft muss eine Juristin oder ein Jurist für die korrekte Rechtsanwendung verantwortlich sein, und je nach Fall sollen Personen mit psychologischer, sozialer, pädagogischer, treuhänderischer, versicherungsrechtlicher oder medizinischer Ausbildung mitwirken ([Botschaft vom 28. Juni 2006, BBl 2006 7001, S. 7073](https://www.fedlex.admin.ch/eli/fga/2006/899/de)).

Entscheide über gravierende Eingriffe — wie der vorsorgliche oder definitive Entzug des Aufenthaltsbestimmungsrechts (Art. 310 ZGB) — müssen zwingend von der **Kollegialbehörde** gefällt werden; kantonale Einzelrichterkompetenzen für solche Massnahmen verletzen den Grundsatz der derogatorischen Kraft des Bundesrechts ([Art. 49 BV](/kommentar/bv/art-011/); [BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.8) E. 3.8).

### Zuständigkeitsabgrenzung: KESB und Zivilgericht (Art. 315a ZGB) {#zustaendigkeit-gericht-kesb}

{{< wortlaut gesetz="zgb" art="art-315a" >}}

Befinden sich die Eltern in einem gerichtlichen Verfahren (Eheschutz, Scheidung, Abänderung), gilt der Grundsatz der **Gerichtsattraktion** (Art. 315a Abs. 1 ZGB):
1. **Zivilgericht**: Das Gericht, bei dem das Eheschutz- oder Scheidungsverfahren hängig ist, ist sachlich ausschliesslich zuständig, um sämtliche erforderlichen Kindesschutzmassnahmen anzuordnen ([BGE 125 III 401](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-125-III-401_1999-10-18.html#consideration_2.) E. 2b).
2. **Fortführung durch die KESB (Abs. 2 Ziff. 1)**: Wurde ein Kindesschutzverfahren vor Anhängigmachung des Gerichtsverfahrens bereits bei der KESB eingeleitet, führt die KESB das Verfahren weiter, wenn das Gericht das Einverständnis dazu erteilt.
3. **Dringliche Massnahmen der KESB (Abs. 2 Ziff. 2)**: Bei akuter Dringlichkeit bleibt die KESB zum Erlass unaufschiebbarer Sofortmassnahmen zuständig, wenn das Gericht voraussichtlich nicht rechtzeitig handeln kann.

### Melderechte und Meldepflichten (Art. 314c–314e ZGB) {#melderechte-meldepflichten}

{{< wortlaut gesetz="zgb" art="art-314c" >}}

{{< wortlaut gesetz="zgb" art="art-314d" >}}

Per 1. Januar 2019 wurden die bundesrechtlichen Meldevorschriften grundlegend harmonisiert:
- **Jedermann-Melderecht (Art. 314c Abs. 1 ZGB)**: Jede Person darf der KESB Meldung erstatten, wenn die körperliche, psychische oder sexuelle Integrität eines Kindes gefährdet scheint.
- **Berufliche Meldepflicht (Art. 314d ZGB)**: Fachpersonen aus den Bereichen Medizin, Psychologie, Pflege, Betreuung, Erziehung, Bildung, Sozialhilfe, Religion und Sport, die beruflich regelmässig mit Kindern Kontakt haben, sind gesetzlich verpflichtet, der KESB Meldung zu erstatten, wenn konkrete Hinweise auf eine Gefährdung der Integrität vorliegen und der Gefährdung nicht im Rahmen der eigenen Tätigkeit abgeholfen werden kann.
- **Durchbrechung von Geheimnispflichten**: Die bundesrechtliche Meldepflicht entbindet Fachpersonen von der beruflichen Schweigepflicht nach Art. 321 StGB und verdrängt entgegenstehendes kantonales Berufs- und Amtsgeheimnis.

### Verfahrensgrundsätze vor der KESB {#verfahrensgrundsaetze}

{{< wortlaut gesetz="zgb" art="art-446" >}}

Das behördliche Verfahren vor der KESB wird durch drei Maximen geprägt:
1. **Untersuchungsgrundsatz von Amtes wegen ([Art. 446 Abs. 1 ZGB](/kommentar/zgb/art-446/))**: Die KESB erforscht den Sachverhalt von Amtes wegen. Sie holt Berichte ein, ordnet Abklärungen durch Fachdienste an und kann sozialpädagogische oder psychiatrische Gutachten in Auftrag geben.
2. **Offizialmaxime ([Art. 446 Abs. 3 ZGB](/kommentar/zgb/art-446/))**: Die Behörde ist nicht an Parteianträge gebunden. Sie trifft die Massnahmen, die nach objektivem Ermessen zum Schutz des Kindeswohls nötig sind.
3. **Rechtliches Gehör und Verhandlungsführung**: Den betroffenen Eltern steht der verfassungs- und konventionsmässige Anspruch auf Akteneinsicht und Äusserung zu. Vor der KESB und im Rechtsmittelverfahren besteht grundsätzlich ein Anspruch auf persönliche Anhörung, der durch eine Delegation wahrgenommen werden kann ([BGE 142 I 188](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-142-I-188_2016.html#consideration_3.3.2) E. 3.3.2).

### Partizipationsrechte des Kindes {#partizipation-kind}

#### Kindesanhörung (Art. 314a ZGB) {#kindesanhoerung}

{{< wortlaut gesetz="zgb" art="art-314a" >}}

Das Kind ist im Kindesschutzverfahren grundsätzlich persönlich durch die Behörde oder eine beauftragte Fachperson anzuhören (Art. 314a Abs. 1 ZGB; analog Art. 298 ZPO).
- **Altersgrenze**: Nach ständiger bundesgerichtlicher Praxis ist die Kindesanhörung im Sinne einer Richtlinie **ab dem vollendeten sechsten Altersjahr** durchzuführen ([BGE 131 III 553](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-131-III-553_2005.html#consideration_1.1) E. 1.1).
- **Doppelfunktion**: Die Anhörung ist einerseits höchstpersönlicher Ausfluss der Persönlichkeit des Kindes und dient andererseits von Amtes wegen der Sachverhaltsabklärung ([BGE 146 III 203](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-203_2020.html#consideration_3.3.2) E. 3.3.2).
- **Ausnahmen**: Von einer Anhörung darf nur ausnahmsweise abgesehen werden, wenn eine schwerwiegende Beeinträchtigung der physischen oder psychischen Gesundheit des Kindes zu befürchten ist. Ein blosser elterlicher Loyalitätskonflikt rechtfertigt den Verzicht nicht ([BGE 131 III 553](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-131-III-553_2005.html#consideration_1.3.3) E. 1.3.3).

#### Kindesvertretung / Verfahrensbeistandschaft (Art. 314a bis ZGB) {#kindesvertretung}

Wenn nötig, ordnet die Behörde dem Kind einen Beistand bei, der im Verfahren die Interessen des Kindes vertritt (Art. 314a^bis^ ZGB; Art. 299 ZPO). Eine Vertretung drängt sich namentlich auf bei hochgradig verfeindeten Eltern, bei divergierenden Anträgen über Obhut und Sorgerecht sowie bei drohendem Obhutsentzug ([BGE 142 III 153](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-142-III-153_2016.html#consideration_5.1.1) E. 5.1.1). Verlangt das urteilsfähige Kind selbst eine Vertretung, muss diese zwingend angeordnet werden.

### Vorsorgliche Massnahmen (Art. 445 ZGB) {#vorsorgliche-massnahmen}

{{< wortlaut gesetz="zgb" art="art-445" >}}

Erscheint das Kindeswohl akut gefährdet und kann der Ausgang des ordentlichen Verfahrens nicht abgewartet werden, trifft die KESB sofort vorsorgliche Massnahmen ([Art. 445 Abs. 1 ZGB](/kommentar/zgb/art-445/)):
- **Superprovisorium (Abs. 2)**: Bei besonderer Dringlichkeit (z. B. Entführung ins Ausland, akute Misshandlung) kann die Massnahme ohne vorgängige Anhörung der Eltern sofort angeordnet werden. Den Eltern ist unmittelbar danach das rechtliche Gehör zu gewähren.
- **Kollegialität**: Superprovisorische Notmassnahmen dürfen vom Präsidium oder einem Einzelmitglied getroffen werden. Sobald über die Bestätigung als vorsorgliche Massnahme entschieden wird, verlangt das Bundesrecht zwingend einen Entscheid der dreiköpfigen Kollegialbehörde ([BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.8) E. 3.8).

### Rechtsmittel und gerichtlicher Instanzenzug (Art. 450 ZGB) {#rechtsmittelzug}

{{< wortlaut gesetz="zgb" art="art-450" >}}

Gegen Entscheide der KESB steht die Beschwerde an das zuständige kantonale Gericht (in der Regel Verwaltungsgericht oder Obergericht/Kantonsgericht) offen (Art. 450 Abs. 1 ZGB):
- **Frist**: 30 Tage ab Eröffnung des Entscheids (Art. 450b Abs. 1 ZGB); bei vorsorglichen Massnahmen 10 Tage (Abs. 2).
- **Legitimation**: Zur Beschwerde befugt sind die Eltern, das betroffene urteilsfähige Kind sowie Personen, die dem Kind nahestehen und ein schutzwürdiges Interesse haben (Art. 450 Abs. 2 ZGB).
- **Weiterzug an das Bundesgericht**: Gegen den kantonalen Gerichtsentscheid steht die Beschwerde in Zivilsachen an das Bundesgericht offen (Art. 72 Abs. 2 lit. b Ziff. 6 BGG). Bei vorsorglichen Massnahmen können vor Bundesgericht nur verfassungsmässige Rechte gerügt werden (Art. 98 BGG).

## Praxisfragen und Spannungsfelder {#praxisfragen}

### 1. Kindeswille versus Kindeswohl bei älteren Kindern {#kindeswille-vs-kindeswohl}

In der Praxis entsteht regelmässig ein Konflikt zwischen dem geäusserten Willen des Kindes und dem objektiv definierten Kindeswohl — insbesondere bei der Ausübung des Besuchsrechts oder der Schulwahl:
- **Urteilsfähigkeit**: Mit zunehmendem Alter gewinnt der Kindeswille an Gewicht. Bei Jugendlichen ab etwa 12 bis 14 Jahren nähert sich die Bindungswirkung des Kindeswillens der Selbstbestimmung an.
- **Besuchsrechtsverweigerung**: Verweigert ein heranwachsendes Kind (ab ca. 12 Jahren) den Kontakt zu einem Elternteil beharrlich und nachdrücklich, kann dieser Kontakt nicht mit Zwangsmitteln durchgesetzt werden ([BGE 126 III 219](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-126-III-219_2000-04-07.html#consideration_2.) E. 2b). Die Behörde muss prüfen, ob der Wille autonom gebildet wurde oder Ausdruck einer elterlichen Beeinflussung (Parental Alienation) ist. Auch bei manipuliertem Willen verbietet sich der physische Zwang gegen das Kind, wenn dieser zu weiteren Traumatisierungen führen würde.

### 2. Sofortmassnahmen und Organisation: Kollegialität bei Wochenend- und Notfalldiensten {#notfallkompetenz-kollegialitaet}

In vielen Kantonen wurde die Zuständigkeit für Sofortplatzierungen an Wochenenden oder nachts delegiert:
- Das Bundesgericht stellte in [BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.8) (E. 3.8) klar, dass kantonale Bestimmungen, die den Entzug des Aufenthaltsbestimmungsrechts und die Fremdplatzierung im vorsorglichen Verfahren dem Einzelrichter zuweisen, bundesrechtswidrig sind.
- Ausserhalb von superprovisorischen Notverfügungen ([Art. 445 Abs. 2 ZGB](/kommentar/zgb/art-445/)) muss zwingend das Dreiergremium entscheiden. Die Kantone mussten ihre Notfallstrukturen entsprechend anpassen, um sicherzustellen, dass die interdisziplinäre Kollegialbehörde auch im Massnahmeverfahren zeitgerecht zusammentreten kann.

### 3. Kosten von Schutzmassnahmen und Rückgriff auf die Eltern {#kosten-kindesschutz}

Fremdplatzierungen in Heimen oder sozialpädagogischen Einrichtungen verursachen oft monatliche Kosten von mehreren tausend bis zehntausend Franken.
- **Unterhaltsanspruch**: Die Kosten einer Massnahme nach Art. 310 ZGB gehören gemäss Art. 276 Abs. 2 ZGB zum zivilrechtlichen Unterhaltsanspruch des Kindes und sind primär von den Eltern zu tragen ([BGE 151 III 249](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-151-III-249_2025.html#consideration_4.1) E. 4.1).
- **Subrogation des Gemeinwesens**: Bevorschusst das Gemeinwesen die Kosten, geht der Unterhaltsanspruch gestützt auf Art. 289 Abs. 2 ZGB auf das Gemeinwesen über. Der Rückgriff auf die Eltern ist im Streitfall auf dem Zivilweg (Unterhaltsklage vor den Zivilgerichten) durchzusetzen, sofern das kantonale Recht die Massnahme nicht als endgültige öffentlich-rechtliche Leistung ausgestaltet hat ([BGE 151 III 249](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-151-III-249_2025.html#consideration_4.1) E. 4.1 f.).

## Abgrenzung zu verwandten Rechtsfiguren {#abgrenzungen}

| Kriterium | Kindesschutzrecht (Art. 307 ff. ZGB) | Zuteilung elterliche Sorge (Art. 298 ff. ZGB) | Fürsorgerische Unterbringung (Art. 426 ff. ZGB) | Jugendstrafrecht (Art. 12 ff. JStG) |
|---|---|---|---|---|
| **Eingriffsgrund** | Gefährdung des Kindeswohls; elterliches Unvermögen | Trennung/Scheidung der Eltern; Zuteilung bei Konflikt | Schwächezustand (Geisteskrankheit, Verwahrlosung) Volljähriger | Begehung einer Straftat durch Jugendliche (10–18 Jahre) |
| **Zuständige Behörde** | KESB oder Zivilgericht (Art. 315a ZGB) | Zivilgericht (Scheidungs-/Eheschutzgericht) | KESB oder berechtigte Ärzte | Jugendanwaltschaft / Jugendgericht |
| **Zweck der Massnahme** | Abwendung von Entwicklungsgefährdungen | Dauerhafte Zuteilung der elterlichen Befugnisse | Schutz und Behandlung der betroffenen Person selbst | Erziehung und Besserung; Ahndung delinquenten Verhaltens |
| **Eingriffsschwelle** | Gefährdungstatbestand ([BGE 141 III 472](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-141-III-472_2015.html)) | Kindeswohlüberlegungen bei Elternstreit | Ernsthafte Gefährdung der eigenen Person | Vorliegen schuldhaften Unrechts |

Wie das Bundesgericht in [BGE 141 III 472](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-141-III-472_2015.html#consideration_4.5) (E. 4.5) festhielt, sind die Voraussetzungen für die Alleinzuteilung der elterlichen Sorge im Scheidungsverfahren (Art. 298 Abs. 1 ZGB) und für den Sorgerechtsentzug als Kindesschutzmassnahme ([Art. 311 ZGB](/kommentar/zgb/art-311/)) grundverschieden: Eine Alleinzuteilung im Scheidungsurteil setzt keine Kindeswohlgefährdung im Sinne von Art. 311 ZGB voraus, sondern greift bereits bei chronischer Kooperationsunfähigkeit der Eltern, wenn die Alleinsorge die Belastung für das Kind lindert.

## Würdigung {#wuerdigung}

Das schweizerische Kindesschutzrecht hat mit der KESB-Reform von 2013 und der Revision des Melderechts von 2019 eine tiefgreifende Professionalisierung erfahren. Durch die Einführung interdisziplinärer Fachbehörden wurde das Vormundschaftswesen von einer laiengeprägten Milizverwaltung zu einer spezialisierten Entscheidinstanz transformiert. 

Gleichzeitig bleibt der Kindesschutz eine der sensibelsten Schnittstellen des Rechtsstaates: Jede behördliche Intervention greift tief in das durch Verfassung und EMRK geschützte Familiengefüge ein. Das Bundesgericht sorgt durch eine strenge Handhabung der Subsidiarität und des Verhältnismässigkeitsprinzips dafür, dass staatliche Zwangsmassnahmen auf das unerlässliche Minimum beschränkt bleiben und das Primat der Elternverantwortung gewahrt wird. Wo Eltern jedoch versagen oder das Kind misshandeln, garantiert das Gesetz der staatlichen Gemeinschaft die rechtlichen Instrumente, um das Wohl und die Zukunft der schwächsten Gesellschaftsmitglieder wirksam zu sichern.

## Praxishinweise {#praxishinweise}

- **Für betroffene Eltern**:
  - *Kooperationsbereitschaft dokumentieren*: Zeigen Sie gegenüber der KESB frühzeitig Einsicht und die Bereitschaft, freiwillige Hilfen (z. B. Familienbegleitung, Erziehungsberatung) in Anspruch zu nehmen. Das Prinzip der Subsidiarität verpflichtet die Behörde, mildere und freiwillige Massnahmen zwingend vorzuziehen.
  - *Fristen wahren*: Gegen vorsorgliche Massnahmen der KESB läuft eine verkürzte Beschwerdefrist von lediglich **10 Tagen** (Art. 450b Abs. 2 ZGB); bei Endentscheiden beträgt die Frist **30 Tage** (Abs. 1). Ein Rechtsmittel hat von Gesetzes wegen keine aufschiebende Wirkung, es sei denn, die Rechtsmittelinstanz gewährt diese auf Gesuch hin (Art. 450c ZGB).
- **Für Beistände und Fachpersonen**:
  - *Gefährdungsmeldung präzise begründen*: Eine Gefährdungsmeldung nach Art. 314d ZGB muss konkrete, beobachtbare Tatsachen enthalten (z. B. konkrete Verletzungsspuren, dokumentierte Fehlzeiten, Äusserungen des Kindes) und keine blossen Werturteile. Zudem ist darzulegen, weshalb die Gefährdung im eigenen Handlungsrahmen nicht abgewendet werden konnte.
  - *Kindeswille erheben, aber Kind nicht instrumentalisieren*: Die Anhörung des Kindes erfordert eine vertrauensvolle Umgebung ausserhalb des elterlichen Streitfeldes. Das Kind darf niemals gezwungen werden, sich zwischen Mutter und Vater zu entscheiden.
- **Für anwaltliche Rechtsvertreter**:
  - *Kollegialität der KESB rügen*: Prüfen Sie bei vorsorglichem Obhutsentzug (Art. 310 Abs. 1 ZGB) genau, ob der Entscheid von der Dreierkammer der KESB gefällt wurde. Ein Einzelrichterentscheid im summarischen Massnahmeverfahren ist bundesrechtswidrig ([BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.8)).
  - *Kindesvertretung beantragen*: In hochstrittigen Scheidungsverfahren oder bei drohender Fremdplatzierung sollte frühzeitig die Bestellung eines unabhängigen Kindesanwalts / Verfahrensbeistands nach Art. 314a^bis^ ZGB bzw. Art. 299 ZPO beantragt werden ([BGE 142 III 153](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-142-III-153_2016.html#consideration_5.1.1)).

## Leitentscheide {#leitentscheide}

| Entscheid | Gegenstand | Bedeutung für das Kindesschutzrecht |
|---|---|---|
| [BGE 150 III 49](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-150-III-49_2024.html#consideration_3.3.3) | Tatbestand der Kindeswohlgefährdung ([Art. 307 Abs. 1 ZGB](/kommentar/zgb/art-307/)); Weisungsbefugnis (Abs. 3) | Grundsatzurteil zur Begriffsbestimmung der Kindeswohlgefährdung: Ernstliche Möglichkeit einer Beeinträchtigung; Verschuldensunabhängigkeit; Schranken behördlicher Weisungen in private Erziehungsrechte. |
| [BGE 146 III 313](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-313_2020.html#consideration_6.2.7) | Weisung zur Masernimpfung ([Art. 307 Abs. 1 ZGB](/kommentar/zgb/art-307/)); Verhältnismässigkeit | Feststellung, dass der Verhältnismässigkeitsgrundsatz das gesamte Kindesschutzrecht beherrscht. Bei Uneinigkeit sorgeberechtigter Eltern entscheidet die Behörde nach den Empfehlungen des BAG. |
| [BGE 141 III 472](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-141-III-472_2015.html#consideration_4.5) | Stufenfolge der Kindesschutzmassnahmen; Abgrenzung zur Alleinsorge (Art. 298 ZGB) | Dogmatisches Grundsatzurteil zur Kaskade der Schutzmassnahmen (Art. 307 f. → Art. 310 → Art. 311 ZGB als *ultima ratio*); Sorgerechtsentzug erfordert Gefährdung, die Alleinzuteilung bei Scheidung nicht. |
| [BGE 148 I 251](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-148-I-251_2022.html#consideration_3.8) | Vorsorglicher Obhutsentzug (Art. 310 Abs. 1 ZGB); Kollegialitätsgebot der KESB | Bundesrechtswidrigkeit kantonaler Einzelrichterzuständigkeiten für vorsorgliche Obhutsentzüge (Art. 440 Abs. 2, [Art. 445 Abs. 1 ZGB](/kommentar/zgb/art-445/)); Zwingende Kollegialität wegen schwerer Grundrechtseingriffe. |
| [BGE 144 III 442](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-144-III-442_2018.html#consideration_4.3) | Entzug des Aufenthaltsbestimmungsrechts (Art. 310 ZGB); Tod eines Elternteils | Kriterien für den Obhutsentzug zur Erhaltung bestehender Pflegeverhältnisse; Abwägung zwischen elterlichem Betreuungsanspruch und kindlichem Stabilitätsinteresse; Irrelevanz elterlichen Verschuldens. |
| [BGE 142 I 188](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_001_BGE-142-I-188_2016.html#consideration_3.1.2) | Obhutsentzug (Art. 310 ZGB); EMRK 6; Anspruch auf mündliche Anhörung | Fremdplatzierung als Verfahren zwischen Staat und Privaten; Zulässigkeit des Ausschlusses der Publikumsöffentlichkeit zum Schutz beeinträchtigter Kinder; Wahrung des Gehörsanspruchs durch Richterdelegation. |
| [BGE 140 III 241](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-140-III-241_2014.html#consideration_4.2) | Erziehungsbeistandschaft ([Art. 308 Abs. 1](/kommentar/zgb/art-308/)) vs. Besuchsüberwachung (Abs. 2) | Subsidiarität innerhalb von Art. 308 ZGB: Bei isolierten Besuchsrechtsschwierigkeiten und intakter Erziehungsfähigkeit darf keine umfassende Erziehungsbeistandschaft angeordnet werden. |
| [BGE 136 III 353](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-136-III-353_2010.html#consideration_3.3) | Weisungsrecht bei Wegzug des Kindes ins Ausland ([Art. 307 Abs. 3 ZGB](/kommentar/zgb/art-307/)) | Schranken des Weisungsrechts; Subsidiarität, Komplementarität und Proportionalität; Untersagung des Wegzugs nur bei ernsthafter Gefährdung des Kindeswohls gerechtfertigt. |
| [BGE 131 III 553](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-131-III-553_2005.html#consideration_1.1) | Persönliche Kindesanhörung (Art. 314a ZGB); Altersgrenze | Grundsatzentscheid zur Kinderanhörung: Richtlinie ab vollendetem sechstem Altersjahr; höchstpersönliches Recht und Beweismittel von Amtes wegen; blosser Loyalitätskonflikt begründet keine Ausnahme. |
| [BGE 146 III 203](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-146-III-203_2020.html#consideration_3.3.2) | Kindesanhörung und antizipierte Beweiswürdigung | Voraussetzungen für den Verzicht auf wiederholte Kinderanhörung; Aktualitätsgebot der Anhörungsergebnisse bei heranwachsenden Kindern. |
| [BGE 142 III 153](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-142-III-153_2016.html#consideration_5.1.1) | Kindesvertretung / Verfahrensbeistandschaft (Art. 314a^bis^ ZGB) | Funktion und Aufgaben der Kindesvertretung im Konfliktfall; besondere richterliche Verantwortung für das Kindeswohl; Voraussetzungen für die Einsetzung. |
| [BGE 151 III 249](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-151-III-249_2025.html#consideration_4.1) | Kosten von Kindesschutzmassnahmen (Art. 310 ZGB); Subrogation | Platzierungskosten gehören zum zivilrechtlichen Unterhalt (Art. 276 ZGB) und sind primär von den Eltern zu tragen; Übergang auf das Gemeinwesen nach Art. 289 Abs. 2 ZGB; Zivilklageweg für Rückgriff. |
| [BGE 126 III 219](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-126-III-219_2000-04-07.html#consideration_2.) | Schranken der Beistandschaft ([Art. 308 ZGB](/kommentar/zgb/art-308/)); Besuchsrechtsverweigerung | Keine Errichtung einer Beistandschaft zur Anbahnung von Kontakten gegen den Willen heranwachsender Kinder, wenn der persönliche Verkehr wegen Gefährdung verweigert wurde. |
| [BGE 120 II 384](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_004_BGE-120-II-384_1994-11-21.html#consideration_5.) | Obhutsentzug (Art. 310 ZGB) und EMRK 8; Prognosecharakter | Aufhebung der Obhut als schwerer Eingriff in das Familienleben nach Art. 8 EMRK; Prognosecharakter von Schutzmassnahmen; Pflicht zur Wiederherstellung bei Stabilisierung. |
| [BGE 125 III 401](https://entscheidsuche.ch/docs/CH_BGE/CH_BGE_005_BGE-125-III-401_1999-10-18.html#consideration_2.) | Gerichtsattraktion im Kindesschutz (Art. 315a ZGB) | Vorrang des Scheidungsrichters bei hängigem Prozess; Befugnis zur Abänderung bestehender KESB-Massnahmen bei veränderten Verhältnissen. |

## Literatur {#literatur}

- Kurt Affolter / Peter Vogel, Berner Kommentar, Band II/2/2: Die Wirkungen des Kindesverhältnisses, Art. 310–317 ZGB, Bern 2016.
- Peter Breitschmid, in: Basler Kommentar, Zivilgesetzbuch I (Art. 1–456 ZGB), 7. Aufl., Basel 2022, N. 1 ff. zu Art. 307–315b ZGB.
- Yvo Biderbost, Die Erziehungsbeistandschaft (Art. 308 ZGB), Diss. Freiburg, Freiburg 1996.
- Simone Gerber, Kindesschutzmassnahmen im "niederschwelligen" Bereich — Möglichkeiten und Grenzen, in: Zeitschrift für Kindes- und Erwachsenenschutz (ZKE) 2019, S. 275–293.
- Christoph Häfeli, Die Aufhebung der elterlichen Obhut nach Art. 310 ZGB, in: Zeitschrift für Vormundschaftswesen (ZVW) 2001, S. 111–134.
- Philippe Meier / Martin Stettler, Droit de la filiation, 6. Aufl., Zürich/Basel/Genf 2019.
- Daniel Rosch / Christa Liniger (Hrsg.), Handbuch Kindes- und Erwachsenenschutz: Recht und Methodik für Fachleute, 3. Aufl., Bern 2022.
