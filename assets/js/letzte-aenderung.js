/*
 * «Änderungen hervorheben»: markiert auf einer Kommentar- oder Themenseite,
 * was die letzte Revision geändert hat. Eingebunden in
 * layouts/_partials/custom/head-end.html, Daten aus data/aenderungen.json
 * (scripts/aenderungen.py): Commit der veröffentlichten Fassung (`stand`) und
 * der Fassung vor der letzten Revision (`basis`).
 *
 * Unter dem Titel steht «Zuletzt bearbeitet am …». Erst auf Klick lädt die
 * Seite beide Fassungen von raw.githubusercontent.com, dazu markdown-it und
 * jsdiff, und vergleicht sie mit assets/js/vergleich.js. Geänderte Blöcke
 * (Absatz, Listenpunkt, Tabellenzeile, Überschrift) sucht sie in der Seite über
 * ihren Text: Absätze und Listenpunkte zeigen den Wortvergleich, andere Blöcke
 * einen Rand, gestrichene Blöcke erscheinen durchgestrichen an ihrer Stelle.
 * Was sich nicht zuordnen lässt (z. B. Wortlaut-Kasten), zählt die Bilanz und
 * zeigt der Link «Wort für Wort» (/entwurf/?pfad=…).
 */
(function () {
  'use strict';
  var skript = document.currentScript;
  if (!skript) return;
  var d = skript.dataset;
  var REPO = 'glossagens/glossagens';
  var LIBS = [
    'https://cdnjs.cloudflare.com/ajax/libs/markdown-it/13.0.2/markdown-it.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jsdiff/5.2.0/diff.min.js',
    d.vergleich
  ];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function datum(s) {
    return s ? new Date(s + 'T12:00:00').toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  }
  function laden(src) {
    return new Promise(function (ok, nein) {
      if (document.querySelector('script[src="' + src + '"]')) return ok();
      var s = document.createElement('script');
      s.src = src;
      s.onload = ok;
      s.onerror = function () { nein(new Error('Skript nicht ladbar')); };
      document.head.appendChild(s);
    });
  }
  function roh(sha) {
    if (!sha) return Promise.resolve('');
    var url = 'https://raw.githubusercontent.com/' + REPO + '/' + sha + '/' + d.pfad.split('/').map(encodeURIComponent).join('/');
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    });
  }

  // Vergleichsschlüssel: nur Buchstaben und Ziffern. So stören weder
  // Typografie (Anführungszeichen, Striche) noch Anker, Normlinks oder Leerraum.
  function schluessel(text) {
    return String(text || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  }
  function textVon(markdown, V) {
    var div = document.createElement('div');
    div.innerHTML = V.html(markdown.replace(new RegExp(V.PH_SHORTCODE, 'g'), ''));
    return div.textContent;
  }
  function eigenerText(node) {
    var k = node.cloneNode(true);
    k.querySelectorAll('ul, ol, .gl-ae-weg').forEach(function (x) { x.remove(); });
    return k.textContent;
  }

  // Elemente der Seite, die Markdown-Blöcken entsprechen, in Lesereihenfolge.
  function kandidaten(wurzel) {
    return Array.prototype.filter.call(
      wurzel.querySelectorAll('h2, h3, h4, h5, h6, p, li, tr'),
      function (n) {
        if (n.closest('.wortlaut, .gl-ae-leiste, .gl-entwurf-balken, nav, .gl-ae-weg')) return false;
        if (n.tagName === 'P' && n.closest('li')) return false;
        return true;
      }
    ).map(function (n) { return { el: n, key: schluessel(eigenerText(n)) }; });
  }

  var LISTE = /^\s*(?:[-*+]|\d+\.)\s+/;
  // Inhalt eines Blocks ohne Zeilenmarker (Listenpunkt, Zitat), für das
  // Ersetzen im Element, das den Marker schon darstellt.
  function innen(md) {
    return md.replace(LISTE, '').replace(/^\s*>\s?/gm, '');
  }
  function zellen(md) {
    return md.replace(/^\s*\|\s*|\s*\|\s*$/g, '').replace(/\s*\|\s*/g, ' · ');
  }
  function blockArt(md) {
    if (/^\s*\|/.test(md)) return 'zeile';
    if (LISTE.test(md)) return 'punkt';
    if (/^#{1,6}\s/.test(md)) return 'titel';
    return 'absatz';
  }

  var zustand = null;

  function aufheben() {
    if (!zustand) return;
    zustand.ersetzt.forEach(function (x) { x.el.innerHTML = x.html; });
    document.querySelectorAll('.gl-ae-weg').forEach(function (x) { x.remove(); });
    document.querySelectorAll('.gl-ae-mark').forEach(function (x) { x.classList.remove('gl-ae-mark', 'gl-ae-neu', 'gl-ae-geaendert'); });
    document.querySelectorAll('.gl-ae-aktuell').forEach(function (x) { x.classList.remove('gl-ae-aktuell'); });
    zustand = null;
  }

  function entferntEinfuegen(md, nach, wurzel, V) {
    var art = blockArt(md);
    var neu;
    if (art === 'zeile' && nach && nach.tagName === 'TR') {
      neu = el('tr', 'gl-ae-weg');
      var td = el('td');
      td.colSpan = nach.children.length || 1;
      td.innerHTML = V.parser().renderInline(zellen(md));
      neu.appendChild(td);
    } else if (art === 'punkt' && nach && nach.tagName === 'LI') {
      neu = el('li', 'gl-ae-weg');
      neu.innerHTML = V.parser().renderInline(innen(md));
    } else {
      neu = el('div', 'gl-ae-weg');
      neu.innerHTML = art === 'zeile' ? '<p>' + V.parser().renderInline(zellen(md)) + '</p>' : V.html(md);
      // Ein Absatz gehört nicht in eine Liste oder Tabelle: hinter deren Ende.
      var oben;
      while (nach && nach.parentElement && (oben = nach.parentElement.closest('ul, ol, table')) && wurzel.contains(oben)) nach = oben;
    }
    if (nach) nach.insertAdjacentElement('afterend', neu);
    else wurzel.insertBefore(neu, wurzel.firstChild);
    return neu;
  }

  // Stellen in Lesereihenfolge; unmittelbar aufeinanderfolgende Elemente
  // (Tabellenzeilen, Überschrift samt neuem Absatz, gestrichener Block neben
  // seinem Ersatz) bilden eine Änderung, damit «weiter» nicht jede Zeile einzeln anspringt.
  function gruppieren(stellen) {
    var sortiert = stellen.slice().sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    var gruppen = [];
    sortiert.forEach(function (n) {
      var g = gruppen[gruppen.length - 1];
      var letzte = g && g[g.length - 1];
      if (letzte && letzte.nextElementSibling === n) g.push(n);
      else gruppen.push([n]);
    });
    return gruppen;
  }

  function markieren(alt, neu, wurzel, V) {
    var bl = V.vergleiche(V.teile(alt).body, V.teile(neu).body, true);
    var seite = kandidaten(wurzel);
    var zeiger = 0, letztes = null;
    var bilanz = { markiert: 0, entfernt: 0, ohne: 0 };
    var ersetzt = [], stellen = [];

    function finde(key) {
      if (!key) return null;
      for (var i = zeiger; i < seite.length; i++) {
        if (seite[i].key === key) { zeiger = i + 1; return seite[i].el; }
      }
      return null;
    }

    bl.forEach(function (b) {
      if (b.art === 'entfernt') {
        var w = entferntEinfuegen(b.md, letztes, wurzel, V);
        letztes = w; // Mehrere gestrichene Blöcke in ihrer Reihenfolge
        bilanz.entfernt++;
        stellen.push(w);
        return;
      }
      var quelle = b.art === 'geaendert' ? b.neu : b.md;
      var key = schluessel(textVon(quelle, V));
      if (!key) return; // Trennlinie, Shortcode allein: nichts zu markieren
      var n = finde(key);
      if (!n) {
        if (b.art !== 'gleich') bilanz.ohne++;
        return;
      }
      letztes = n;
      if (b.art === 'gleich') return;
      n.classList.add('gl-ae-mark', b.art === 'neu' ? 'gl-ae-neu' : 'gl-ae-geaendert');
      bilanz.markiert++;
      stellen.push(n);
      // Wortvergleich in Absätzen und einfachen Listenpunkten.
      if (b.art === 'geaendert' && (n.tagName === 'P' || (n.tagName === 'LI' && !n.querySelector('ul, ol')))) {
        ersetzt.push({ el: n, html: n.innerHTML });
        n.innerHTML = V.parser().renderInline(innen(b.md));
      }
    });
    return { bilanz: bilanz, ersetzt: ersetzt, gruppen: gruppieren(stellen), aktuell: -1 };
  }

  // «‹ Änderung 3 von 12 ›»: springt von Änderung zu Änderung, mit
  // Rundlauf: nach der letzten Änderung folgt wieder die erste.
  function navigation(status) {
    var box = el('span', 'gl-ae-nav');
    var zurueck = el('button', 'gl-ae-knopf gl-ae-pfeil', '‹');
    var vor = el('button', 'gl-ae-knopf gl-ae-pfeil', '›');
    var zaehler = el('span', 'gl-ae-zaehler');
    zurueck.type = vor.type = 'button';
    zurueck.setAttribute('aria-label', 'Vorherige Änderung');
    vor.setAttribute('aria-label', 'Nächste Änderung');
    var n = zustand.gruppen.length;
    function zeige() {
      zaehler.textContent = zustand.aktuell < 0 ? n + (n === 1 ? ' Änderung' : ' Änderungen')
        : 'Änderung ' + (zustand.aktuell + 1) + ' von ' + n;
    }
    function gehe(schritt) {
      document.querySelectorAll('.gl-ae-aktuell').forEach(function (x) { x.classList.remove('gl-ae-aktuell'); });
      zustand.aktuell = zustand.aktuell < 0
        ? (schritt > 0 ? 0 : n - 1)
        : (zustand.aktuell + schritt + n) % n;
      var g = zustand.gruppen[zustand.aktuell];
      g.forEach(function (x) { x.classList.add('gl-ae-aktuell'); });
      g[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      zeige();
    }
    zurueck.addEventListener('click', function () { gehe(-1); });
    vor.addEventListener('click', function () { gehe(1); });
    zeige();
    box.appendChild(document.createTextNode(' '));
    box.appendChild(zurueck);
    box.appendChild(zaehler);
    box.appendChild(vor);
    status.appendChild(box);
    return vor;
  }

  function wortFuerWort() {
    var q = new URLSearchParams({ pfad: d.pfad, von: d.basis, bis: d.stand, vonDatum: d.basisDatum || '', bisDatum: d.datum || '' });
    return '/entwurf/?' + q.toString();
  }

  function start() {
    var h1 = document.querySelector('#content h1');
    // Auf Artikelseiten steht der Titel in .content, auf Unterseiten
    // (rechtsprechung.md) davor.
    var wurzel = document.querySelector('#content .content');
    if (!h1 || !wurzel) return;
    var leiste = el('div', 'gl-ae-leiste');
    var info = el('span', null, (d.basis ? 'Zuletzt bearbeitet am ' : 'Angelegt am ') + datum(d.datum) + (d.von ? ' (' + d.von + ')' : ''));
    leiste.appendChild(info);
    // Nach einem allfälligen Balken «Entwurf hängig» bzw. direkt unter dem Titel.
    h1.insertAdjacentElement('afterend', leiste);
    if (!d.basis) return;

    var automatisch = /[?&]aenderungen=1(&|$)/.test(location.search);
    var knopf = el('button', 'gl-ae-knopf', 'Änderungen hervorheben');
    knopf.type = 'button';
    knopf.setAttribute('aria-pressed', 'false');
    var status = el('span', 'gl-ae-status');
    status.setAttribute('aria-live', 'polite');
    leiste.appendChild(document.createTextNode(' · '));
    leiste.appendChild(knopf);
    leiste.appendChild(status);

    knopf.addEventListener('click', function () {
      if (zustand) {
        aufheben();
        knopf.textContent = 'Änderungen hervorheben';
        knopf.setAttribute('aria-pressed', 'false');
        status.textContent = '';
        wurzel.classList.remove('gl-ae-aktiv');
        return;
      }
      knopf.disabled = true;
      status.textContent = ' Lade …';
      LIBS.reduce(function (p, src) { return p.then(function () { return laden(src); }); }, Promise.resolve())
        .then(function () { return Promise.all([roh(d.basis), roh(d.stand)]); })
        .then(function (t) {
          var V = window.glVergleich;
          zustand = markieren(t[0], t[1], wurzel, V);
          wurzel.classList.add('gl-ae-aktiv');
          knopf.textContent = 'Markierung ausblenden';
          knopf.setAttribute('aria-pressed', 'true');
          var b = zustand.bilanz;
          var teile = [];
          if (b.markiert) teile.push(b.markiert + ' geändert oder neu');
          if (b.entfernt) teile.push(b.entfernt + ' gestrichen');
          status.textContent = ' — ' + (teile.length ? teile.join(', ') : 'keine Textänderung gefunden') +
            ', gegenüber der Fassung vom ' + datum(d.basisDatum) + (b.ohne ? '; ' + b.ohne + ' Stelle(n) nur ' : '. ');
          var a = el('a', null, b.ohne ? 'Wort für Wort' : 'Wort für Wort ansehen');
          a.href = wortFuerWort();
          status.appendChild(a);
          if (b.ohne) status.appendChild(document.createTextNode(' sichtbar.'));
          var vor = zustand.gruppen.length ? navigation(status) : null;
          // Link aus «Kürzlich geändert» (?aenderungen=1): gleich zur ersten Änderung.
          if (vor && automatisch) vor.click();
        })
        .catch(function (e) {
          status.textContent = ' — Die Fassungen konnten nicht geladen werden (' + e.message + '). ';
          var a = el('a', null, 'Wort für Wort versuchen');
          a.href = wortFuerWort();
          status.appendChild(a);
        })
        .then(function () { knopf.disabled = false; });
    });
    if (automatisch) knopf.click();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
