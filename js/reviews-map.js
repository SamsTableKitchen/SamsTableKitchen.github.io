/* Reviews map: pins every restaurant (and event) Sam reviewed. Places come from data/places.js
   (entries with a "review" link), plus the BBQ festival venue, geocoded with OpenStreetMap Nominatim. */
(function () {
  var el = document.getElementById('reviews-map');
  if (!el || typeof L === 'undefined') return;
  var extra = [
    { name: 'Las Vegas BBQ Festival', city: 'Las Vegas', region: 'Nevada, USA',
      address: 'Red Rock Harley-Davidson, 2260 S Rainbow Blvd, Las Vegas, NV 89146',
      lat: 36.14672, lng: -115.24110, review: 'posts/las-vegas-bbq-festival.html', event: true }
  ];
  var list = (typeof PLACES !== 'undefined' ? PLACES.filter(function (p) { return p.review && typeof p.lat === 'number'; }) : []).concat(extra);
  // Only pin reviews that are actually linked from the Reviews page.
  var linked = {};
  [].forEach.call(document.querySelectorAll('.grid a.card[href^="posts/"]'), function (a) { linked[a.getAttribute('href')] = 1; });
  list = list.filter(function (p) { return linked[p.review]; });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
  var icon = L.divIcon({ className: 'pin', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
  list.forEach(function (p) {
    L.marker([p.lat, p.lng], { icon: icon, title: p.name, alt: p.name }).addTo(map)
      .bindPopup('<b>' + esc(p.name) + '</b><br>' + esc(p.address || (p.city + ', ' + p.region)) + '<br><a href="' + esc(p.review) + '">' + (p.event ? 'Read post' : 'Read review') + '</a>');
  });
  if (list.length) map.fitBounds(L.latLngBounds(list.map(function (p) { return [p.lat, p.lng]; })).pad(0.15));
  else map.setView([39.5, -98.35], 3);
  var n = document.getElementById('reviews-map-count');
  if (n) n.textContent = list.length + ' places pinned';
  var ul = document.getElementById('reviews-map-list');
  if (ul) ul.innerHTML = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (p) {
    return '<li><a href="' + esc(p.review) + '">' + esc(p.name) + '</a> <span>' + esc(p.city) + '</span></li>';
  }).join('');
})();
