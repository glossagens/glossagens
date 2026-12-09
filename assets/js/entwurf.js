/*
 * Entwurfsansicht (/entwurf/?pr=123), siehe layouts/entwurf/list.html.
 *
 * Ablauf: Daten laden (entwurfLaden) → je Datei Frontmatter abtrennen, Text in
 * Blöcke (Leerzeile) teilen → Blöcke vergleichen; geänderte Blöcke Wort für
 * Wort vergleichen und <ins>/<del> in den Markdown-Quelltext setzen → mit
 * markdown-it rendern, mit DOMPurify bereinigen. Zerlegen und Vergleichen:
 * assets/js/vergleich.js (auch für «Änderungen hervorheben» auf den Seiten).
 */
(function () {
  'use strict';

  var wurzel = document.getElementById('gl-entwurf');
  if (!wurzel) return;
  var repo = wurzel.getAttribute('data-repo');
  var API = 'https://api.github.com/repos/' + repo;

  // ---------- Datenquelle ----------
  // Einzige Stelle, die GitHub kennt. Für Variante C durch einen Abruf beim
  // Worker ersetzen, der dasselbe Objekt liefert.
  function json(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) {
      if (r.ok) return r.json();
      var e = new Error('HTTP ' + r.status);
      e.status = r.status;
      e.limit = r.headers.get('x-ratelimit-remaining') === '0';
      throw e;
    });
  }
  function roh(quelle, sha, pfad) {
    var url = 'https://raw.githubusercontent.com/' + quelle + '/' + sha + '/' +
      pfad.split('/').map(encodeURIComponent).join('/');
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('Datei nicht lesbar: ' + pfad + ' (' + r.status + ')');
      return r.text();
    });
  }
  function entwurfLaden(nr) {
    return json(API + '/pulls/' + nr).then(function (pr) {
      return json(API + '/compare/' + pr.base.sha + '...' + pr.head.sha).then(function (cmp) {
        var basis = cmp.merge_base_commit.sha;
        var kopf = (pr.head.repo && pr.head.repo.full_name) || repo;
        var dateien = cmp.files.filter(function (f) {
          return /^content\/.*\.md$/.test(f.filename);
        });
        var istUebernommen = Boolean(pr.merged_at || (pr.labels && pr.labels.some(function (l) { return l.name === 'übernommen'; })));
        return Promise.all(dateien.map(function (f) {
          return Promise.all([
            f.status === 'added' ? '' : roh(repo, basis, f.previous_filename || f.filename),
            f.status === 'removed' ? '' : roh(kopf, pr.head.sha, f.filename)
          ]).then(function (t) {
            return { pfad: f.filename, status: f.status, alt: t[0], neu: t[1] };
          });
        })).then(function (geladen) {
          return {
            nummer: pr.number,
            titel: pr.title,
            url: pr.html_url,
            zustand: istUebernommen ? 'übernommen' : (pr.state === 'open' ? (pr.draft ? 'Entwurf' : 'offen') : 'geschlossen'),
            uebernommen: istUebernommen,
            geschlossen: pr.state === 'closed' && !istUebernommen,
            weitere: cmp.files.length - dateien.length,
            dateien: geladen
          };
        });
      });
    });
  }

  // Zwei Fassungen einer veröffentlichten Seite (/entwurf/?pfad=…&von=…&bis=…),
  // verlinkt von «Änderungen hervorheben» (assets/js/letzte-aenderung.js).
  // Nur raw.githubusercontent.com, keine API.
  function fassungenLaden(pfad, von, bis) {
    return Promise.all([von ? roh(repo, von, pfad) : '', roh(repo, bis, pfad)]).then(function (t) {
      return {
        vergleich: true,
        von: von, bis: bis,
        dateien: [{ pfad: pfad, status: von ? 'modified' : 'added', alt: t[0], neu: t[1] }],
        weitere: 0
      };
    });
  }

  // ---------- Darstellung ----------
  var V = window.glVergleich;
  var teile = V.teile, vergleiche = V.vergleiche;
  function html(quelle) { return V.html(quelle, true); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function seitenUrl(pfad) {
    var p = pfad.replace(/^content/, '').replace(/(_index|index)\.md$/, '').replace(/\.md$/, '/');
    return p.replace(/\/+$/, '/') || '/';
  }
  function fmDiff(alt, neu) {
    if (alt === neu) return null;
    var box = el('details', 'gl-e-fm');
    var n = 0;
    var pre = el('pre');
    Diff.diffLines(alt, neu).forEach(function (t) {
      if (!t.added && !t.removed) return;
      n += t.count || 1;
      var zeilen = t.value.replace(/\n$/, '').split('\n');
      zeilen.forEach(function (z) {
        pre.appendChild(el('span', t.added ? 'gl-e-fm-neu' : 'gl-e-fm-alt', (t.added ? '+ ' : '− ') + z + '\n'));
      });
    });
    box.appendChild(el('summary', null, 'Frontmatter: ' + n + ' Zeile' + (n === 1 ? '' : 'n') + ' geändert'));
    box.appendChild(pre);
    return box;
  }
  function zeigeDatei(d, uebernommen) {
    var sec = el('section', 'gl-e-datei');
    var kopf = el('div', 'gl-e-kopf');
    var art = { added: 'neu', removed: 'gelöscht', renamed: 'umbenannt', modified: 'geändert' }[d.status] || d.status;
    kopf.appendChild(el('span', 'gl-e-status gl-e-status-' + d.status, art));
    kopf.appendChild(el('code', 'gl-e-pfad', d.pfad));
    if (d.status !== 'removed' && (d.status !== 'added' || uebernommen)) {
      var a = el('a', null, 'veröffentlichte Fassung');
      a.href = seitenUrl(d.pfad);
      kopf.appendChild(a);
    }
    sec.appendChild(kopf);

    var alt = teile(d.alt), neu = teile(d.neu);
    var fm = fmDiff(alt.fm, neu.fm);
    if (fm) sec.appendChild(fm);

    var bl = vergleiche(alt.body, neu.body);
    var zahl = { geaendert: 0, neu: 0, entfernt: 0 };
    var text = el('div', 'gl-e-text');
    bl.forEach(function (b) {
      if (zahl[b.art] != null) zahl[b.art]++;
      var div = el('div', 'gl-e-block gl-e-' + b.art + (b.kontext ? ' gl-e-kontext' : ''));
      div.innerHTML = html(b.md);
      text.appendChild(div);
    });
    var bilanz = [];
    if (zahl.geaendert) bilanz.push(zahl.geaendert + ' geändert');
    if (zahl.neu) bilanz.push(zahl.neu + ' neu');
    if (zahl.entfernt) bilanz.push(zahl.entfernt + ' entfernt');
    kopf.appendChild(el('span', 'gl-e-bilanz',
      bilanz.length ? 'Absätze: ' + bilanz.join(', ') : 'Text unverändert'));
    sec.appendChild(text);
    return sec;
  }
  // Titel und Hinweis nach dem Stand des PR: Ist er übernommen, ist es kein
  // Entwurf mehr, sondern die eingereichte Fassung neben der veröffentlichten.
  function rahmen(e) {
    var titel = document.getElementById('gl-e-titel');
    var banner = document.getElementById('gl-e-banner');
    if (e.vergleich) {
      titel.textContent = 'Letzte Änderung';
      banner.textContent = 'Veröffentlichte Fassung, verglichen mit der Fassung vor der letzten Revision: ' +
        'eingefügte Wörter grün, gestrichene rot.';
      document.getElementById('gl-e-form').hidden = true;
      document.title = 'Letzte Änderung – Glossagens';
    } else if (e.uebernommen) {
      var tag = new Date(e.uebernommen).toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' });
      titel.textContent = 'Eingereichte Fassung';
      banner.textContent = 'Dieser Beitrag wurde nach Prüfung durch die Redaktion am ' + tag +
        ' in den Kommentar übernommen. Gezeigt sind die Änderungen aus dem Pull Request, einschliesslich' +
        ' allfälliger Korrekturen der Redaktion vor der Übernahme. Massgebend ist die veröffentlichte' +
        ' Fassung; sie kann seither weiterbearbeitet worden sein.';
      document.title = 'Eingereichte Fassung #' + e.nummer + ' – Glossagens';
    } else if (e.geschlossen) {
      titel.textContent = 'Nicht übernommener Entwurf';
      banner.textContent = 'Dieser Pull Request wurde geschlossen, ohne dass der Beitrag in den Kommentar' +
        ' übernommen wurde. Der Text ist nicht Teil des Kommentars.';
    }
  }
  function zeige(e) {
    rahmen(e);
    wurzel.textContent = '';
    var kopf = el('div', 'gl-e-pr');
    if (e.vergleich) {
      var q = new URLSearchParams(location.search);
      var datum = function (d) { return d ? new Date(d).toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };
      kopf.appendChild(el('span', null, 'Fassung ' + (q.get('vonDatum') ? 'vom ' + datum(q.get('vonDatum')) : e.von.slice(0, 7)) +
        ' → ' + (q.get('bisDatum') ? 'vom ' + datum(q.get('bisDatum')) : e.bis.slice(0, 7))));
    } else {
      kopf.appendChild(el('span', 'gl-pr-badge', e.zustand));
      var a = el('a', null, '#' + e.nummer + ' ' + e.titel);
      a.href = e.url;
      a.rel = 'noopener';
      kopf.appendChild(a);
    }
    wurzel.appendChild(kopf);

    var schalter = el('label', 'gl-e-schalter');
    var cb = el('input');
    cb.type = 'checkbox';
    cb.addEventListener('change', function () { wurzel.classList.toggle('gl-e-nur', cb.checked); });
    schalter.appendChild(cb);
    schalter.appendChild(document.createTextNode(' Nur Änderungen mit Kontext'));
    wurzel.appendChild(schalter);

    if (!e.dateien.length) wurzel.appendChild(el('p', null, 'Der Pull Request ändert keine Inhalte unter content/.'));
    e.dateien.forEach(function (d) { wurzel.appendChild(zeigeDatei(d, !!e.uebernommen)); });
    if (e.weitere) {
      wurzel.appendChild(el('p', 'gl-e-hinweis', e.weitere + ' weitere Datei' + (e.weitere === 1 ? '' : 'en') +
        ' ausserhalb von content/ (z. B. Wortlaut-Daten) sind hier nicht dargestellt.'));
    }
  }
  function fehler(err) {
    var t = err.limit ? 'Die Abfragegrenze von GitHub ist erreicht (60 pro Stunde). Bitte später erneut versuchen.'
      : err.status === 404 ? 'Diesen Pull Request gibt es nicht.'
      : /^Datei nicht lesbar/.test(err.message) ? 'Die Fassung konnte nicht geladen werden (' + err.message + ').'
      : 'Der Entwurf konnte nicht geladen werden (' + err.message + ').';
    wurzel.textContent = '';
    wurzel.appendChild(el('p', 'gl-e-fehler', t));
  }

  function start() {
    var q = new URLSearchParams(location.search);
    var pfad = q.get('pfad'), von = q.get('von') || '', bis = q.get('bis');
    var sha = /^[0-9a-f]{40}$/;
    if (pfad && /^content\/[^?#]*\.md$/.test(pfad) && !/\.\./.test(pfad) && bis && sha.test(bis) && (!von || sha.test(von))) {
      wurzel.textContent = 'Lade die Fassungen …';
      fassungenLaden(pfad, von, bis).then(zeige, fehler);
      return;
    }
    var nr = q.get('pr');
    if (!nr || !/^\d+$/.test(nr)) return;
    document.getElementById('gl-e-pr').value = nr;
    document.title = 'Entwurf #' + nr + ' – Glossagens';
    wurzel.textContent = 'Lade Pull Request #' + nr + ' …';
    entwurfLaden(nr).then(zeige, fehler);
  }
  // Skripte sind defer: beim Ausführen ist das DOM fertig und die Bibliotheken geladen.
  start();
})();
