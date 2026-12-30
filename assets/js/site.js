// Uutiset ja kumppanit luetaan tiedostoista /data/uutiset.json ja /data/kumppanit.json.
// Sisältöä muutetaan niissä tiedostoissa, ei tässä.
(function () {
  var en = document.documentElement.lang === 'en';
  var months = en
    ? ['January','February','March','April','May','June','July','August','September','October','November','December']
    : ['Tammikuu','Helmikuu','Maaliskuu','Huhtikuu','Toukokuu','Kesäkuu','Heinäkuu','Elokuu','Syyskuu','Lokakuu','Marraskuu','Joulukuu'];
  var types = { ottelu: ['Ottelu', 'Fight'], leiri: ['Leiri', 'Camp'], uutinen: ['Uutinen', 'News'] };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dateLabel(d) {
    var p = d.split('-');
    if (p.length === 2) return months[+p[1] - 1] + ' ' + p[0];
    return (+p[2]) + '.' + (+p[1]) + '.' + p[0];
  }
  function newsCard(n) {
    var t = types[n.tyyppi] ? types[n.tyyppi][en ? 1 : 0] : '';
    var title = en ? (n.otsikko_en || n.otsikko) : n.otsikko;
    var text = en ? (n.teksti_en || n.teksti) : n.teksti;
    var img = n.kuva ? '<img src="' + esc(n.kuva) + '" alt="' + esc(title) + '" loading="lazy" style="object-position:' + esc(n.kuvan_kohta || '50% 50%') + '">' : '';
    var more = n.linkki ? '<span class="more">' + (en ? 'Read the article' : 'Lue uutinen') + ' <span aria-hidden="true">→</span></span>' : '';
    var tag = n.linkki ? 'a href="' + esc(n.linkki) + '"' : 'div';
    return '<' + tag + ' class="card">' + img + '<div class="card-body"><div class="eyebrow">' + esc(t) + ' · ' + esc(dateLabel(n.pvm)) + '</div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + more + '</div></' + tag.split(' ')[0] + '>';
  }
  var newsEl = document.getElementById('news');
  if (newsEl) {
    fetch('/data/uutiset.json').then(function (r) { return r.json(); }).then(function (list) {
      list.sort(function (a, b) { return a.pvm < b.pvm ? 1 : -1; });
      var limit = +newsEl.getAttribute('data-limit') || list.length;
      newsEl.innerHTML = list.slice(0, limit).map(newsCard).join('');
    });
  }
  var partEl = document.getElementById('partners');
  if (partEl) {
    fetch('/data/kumppanit.json').then(function (r) { return r.json(); }).then(function (list) {
      var order = { paakumppani: 0, kumppani: 1, tukija: 2, lahipiiri: 3 };
      list.sort(function (a, b) { return (order[a.taso] || 9) - (order[b.taso] || 9); });
      partEl.innerHTML = list.map(function (p) {
        var inner = p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.nimi) + '">' : esc(p.nimi);
        var cls = 'partner' + (p.taso === 'paakumppani' ? ' main' : '');
        return p.url ? '<a class="' + cls + '" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="' + cls + '">' + inner + '</div>';
      }).join('');
      partEl.hidden = list.length === 0;
    });
  }
})();
