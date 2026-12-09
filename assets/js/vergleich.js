/*
 * Zerlegen und Vergleichen zweier Markdown-Fassungen, gemeinsam für die
 * Entwurfsansicht (assets/js/entwurf.js) und «Änderungen hervorheben» auf den
 * Seiten (assets/js/letzte-aenderung.js). Braucht jsdiff (window.Diff) und
 * für html() markdown-it.
 */
(function () {
  'use strict';

  // Platzhalter ohne Leerzeichen: überstehen Tokenisierung und Markdown als ein Wort.
  var PH_WORTLAUT = 'GLENTWURFWORTLAUT';
  var PH_SHORTCODE = 'GLENTWURFSHORTCODE';

  // ---------- Zerlegen ----------
  function teile(text) {
    var m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
    return m ? { fm: m[1], body: text.slice(m[0].length) } : { fm: '', body: text };
  }
  function vorbereiten(md) {
    return md
      .replace(/\{\{[<%]\s*wortlaut\b[\s\S]*?[>%]\}\}/g, PH_WORTLAUT)
      .replace(/\{\{[<%][\s\S]*?[>%]\}\}/g, PH_SHORTCODE)
      .replace(/^(#{1,6}[ \t].*?)[ \t]*\{#[^}]*\}[ \t]*$/gm, '$1');
  }
  function bloecke(body, fein) {
    var bl = vorbereiten(body.replace(/\r\n/g, '\n')).split(/\n[ \t]*\n/)
      .map(function (b) { return b.replace(/^\n+|\s+$/g, ''); })
      .filter(Boolean);
    return fein ? bl.reduce(function (aus, b) { return aus.concat(zeilenbloecke(b)); }, []) : bl;
  }
  // Feiner für die Markierung in der Seite: Überschriften, Absätze,
  // Listenpunkte und Tabellenzeilen einzeln, auch ohne Leerzeile dazwischen,
  // damit ein Block einem Element der Seite (h2…, p, li, tr) entspricht.
  var LISTE = /^\s*(?:[-*+]|\d+\.)\s+/;
  function zeilenbloecke(b) {
    if (/^\s*(```|~~~)/.test(b)) return [b];
    var aus = [], art = null;
    b.split('\n').forEach(function (x) {
      if (/^#{1,6}\s/.test(x)) { aus.push(x); art = 'titel'; }
      else if (/^\s*\|/.test(x)) {
        if (!(/-/.test(x) && /^[\s|:-]*$/.test(x))) aus.push(x);
        art = 'zeile';
      }
      else if (LISTE.test(x)) { aus.push(x); art = 'punkt'; }
      else if ((art === 'punkt' || art === 'absatz') && aus.length) aus[aus.length - 1] += '\n' + x;
      else { aus.push(x); art = 'absatz'; }
    });
    return aus;
  }

  // Markdown-Links bleiben ein Token, sonst landen Tags mitten in [Text](URL);
  // Tabellenstriche sind eigene Tokens, damit Zellen einzeln vergleichbar bleiben.
  function tokens(s) {
    return s.match(/\[[^\]\n]*\]\([^)\s]*\)|\s+|\||[^\s|]+/g) || [];
  }

  function woerter(toks) {
    return toks.filter(function (t) { return /[^\s|]/.test(t); }).length;
  }

  // ---------- Markieren ----------
  function umschliesse(stueck, tag) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(stueck);
    return m[2] ? m[1] + '<' + tag + '>' + m[2] + '</' + tag + '>' + m[3] : stueck;
  }
  // Tags dürfen weder Zeilen noch Tabellenzellen überspannen und keine
  // Zeilenmarker (Liste, Überschrift, Zitat) verschlucken.
  function markiere(text, tag, zeilenanfang) {
    return text.split('\n').map(function (zeile, i) {
      var vorne = '';
      if (i > 0 || zeilenanfang) {
        var m = /^\s*(?:[-*+]\s+|\d+\.\s+|#{1,6}\s+|>\s*)?/.exec(zeile);
        vorne = m[0];
        zeile = zeile.slice(vorne.length);
      }
      // Trennzeile einer Tabelle (|---|:--|): markiert wäre sie keine mehr.
      // Es gilt die neue Fassung, gestrichene Teile entfallen.
      if (/-/.test(zeile) && /^[\s|:-]*$/.test(zeile)) return tag === 'del' ? vorne : vorne + zeile;
      return vorne + zeile.split(/(\|)/).map(function (z) {
        return z === '|' ? z : umschliesse(z, tag);
      }).join('');
    }).join('\n');
  }
  function wortdiff(alt, neu) {
    var a = tokens(alt), n = tokens(neu);
    var stuecke = Diff.diffArrays(a, n);
    // Änderungen, die nur durch Leerzeichen getrennt sind, bilden einen Lauf:
    // erst alles Gestrichene, dann alles Neue — statt Wort um Wort im Wechsel.
    var aus = '', gleich = 0, weg = '', dazu = '', anfang = true;
    function leeren() {
      var rest = /[ \t]*$/.exec(dazu || weg)[0];
      weg = weg.replace(/[ \t]+$/, '');
      dazu = dazu.replace(/[ \t]+$/, '');
      if (weg) aus += markiere(weg, 'del', anfang);
      if (weg && dazu) aus += ' ';
      if (dazu) aus += markiere(dazu, 'ins', anfang && !weg);
      aus += rest;
      weg = dazu = '';
    }
    stuecke.forEach(function (t) {
      var s = t.value.join('');
      if (!weg && !dazu) anfang = aus === '' || aus.slice(-1) === '\n';
      if (t.added) dazu += s;
      else if (t.removed) weg += s;
      else if ((weg || dazu) && /^[ \t]+$/.test(s)) { if (weg) weg += s; if (dazu) dazu += s; }
      else { leeren(); aus += s; gleich += woerter(t.value); }
    });
    leeren();
    var laenge = Math.max(woerter(a), woerter(n)) || 1;
    return { md: aus, aehnlich: gleich / laenge };
  }

  // ---------- Vergleich ----------
  function vergleiche(altText, neuText, fein) {
    var a = bloecke(altText, fein), n = bloecke(neuText, fein);
    var aus = [];
    var weg = [], dazu = [];
    function leeren() {
      var k = Math.min(weg.length, dazu.length);
      for (var i = 0; i < k; i++) {
        var d = wortdiff(weg[i], dazu[i]);
        if (d.aehnlich >= 0.4) aus.push({ art: 'geaendert', md: d.md, alt: weg[i], neu: dazu[i] });
        else { aus.push({ art: 'entfernt', md: weg[i] }); aus.push({ art: 'neu', md: dazu[i] }); }
      }
      weg.slice(k).forEach(function (b) { aus.push({ art: 'entfernt', md: b }); });
      dazu.slice(k).forEach(function (b) { aus.push({ art: 'neu', md: b }); });
      weg = []; dazu = [];
    }
    Diff.diffArrays(a, n).forEach(function (t) {
      if (t.removed) weg = weg.concat(t.value);
      else if (t.added) dazu = dazu.concat(t.value);
      else {
        leeren();
        t.value.forEach(function (b) { aus.push({ art: 'gleich', md: b }); });
      }
    });
    leeren();
    // Kontext für «nur Änderungen»: Nachbarn geänderter Blöcke und alle Überschriften.
    aus.forEach(function (b, i) {
      if (b.art !== 'gleich') return;
      var nachbar = [aus[i - 1], aus[i + 1]].some(function (x) { return x && x.art !== 'gleich'; });
      b.kontext = nachbar || /^#{1,6}\s/.test(b.md);
    });
    return aus;
  }

  var md = null;
  function parser() {
    return (md = md || window.markdownit({ html: true, linkify: false, typographer: false }));
  }
  // `bereinigen`: fremder Text (Entwürfe) läuft durch DOMPurify. Der Text der
  // veröffentlichten Seite stammt aus main und rendert Hugo ohnehin ungefiltert.
  function html(quelle, bereinigen) {
    var h = parser().render(quelle);
    if (bereinigen) h = DOMPurify.sanitize(h);
    return h
      .replace(new RegExp('(<p>)?' + PH_WORTLAUT + '(</p>)?', 'g'),
        '<div class="gl-e-platzhalter">Gesetzeswortlaut — wird beim Build aus der amtlichen Quelle eingesetzt</div>')
      .replace(new RegExp(PH_SHORTCODE, 'g'), '<span class="gl-e-platzhalter">Shortcode</span>');
  }

  window.glVergleich = {
    PH_WORTLAUT: PH_WORTLAUT, PH_SHORTCODE: PH_SHORTCODE,
    teile: teile, bloecke: bloecke, vergleiche: vergleiche, wortdiff: wortdiff, html: html, parser: parser
  };
})();
