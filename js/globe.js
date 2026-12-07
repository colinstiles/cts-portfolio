/* Interactive globe: drag to rotate, click a pin or list item to open a map collection. */
(function () {
    'use strict';

    var GALLERY = 'map-gallery.html?collection=';
    var WORLD_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json';
    var STATES_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3.0.1/states-10m.json';
    var TN_FIPS = '47';
    var CHALLENGE = 'https://challenge.colinstiles.com/2026/';

    function dayMap(day, file) {
        var nn = (day < 10 ? '0' : '') + day;
        return CHALLENGE + 'day-' + nn + '/' + file;
    }

    // lon/lat are study-area centers (WGS84 degrees), taken from the 2026 challenge maps.
    // Days 10 and 22 are the fictional world Vael, day 14 is a 1:1 photograph with no coordinates,
    // day 21 is a world choropleth, and day 30 is the hand-drawn map, so those have no globe pin.
    // statewide pins are scattered inside Tennessee instead of stacked on the state center.
    // image/alt/count: the map snippet shown when a project is selected (thumbnails live in images/work/)
    var CHALLENGE_PINS = [
        { day: 1, short: 'Mars Caves', title: 'Mars Caves', place: 'Mars · Tharsis', body: 'mars', lon: -118.61, lat: -5.53, href: dayMap(1, 'day-01.png') },
        { day: 2, short: 'Cumberland Trail', title: 'Cumberland Trail Contours', place: 'Eastern Tennessee', tn: true, lon: -84.2, lat: 36.35, href: dayMap(2, 'day-02.png') },
        { day: 3, short: 'Nested Watersheds', title: 'North Chickamauga Watersheds', place: 'North Chickamauga Creek, Tennessee', tn: true, lon: -85.278, lat: 35.25, href: dayMap(3, 'day-03.jpg') },
        { day: 4, short: 'Fire Hotspots', title: 'Tennessee Fire Incident Hotspots', place: 'Tennessee', tn: true, statewide: true, lon: -88.351, lat: 35.386, href: dayMap(4, 'day-04.html') },
        { day: 5, short: 'Cherokee Tower', title: 'View from the Cherokee Fire Tower', place: 'Cherokee National Forest, Tennessee', tn: true, lon: -82.3706, lat: 36.21712, href: dayMap(5, 'day-05.html') },
        { day: 6, short: 'Then and Now', title: 'Chattanooga Then & Now', place: 'Chattanooga, Tennessee', tn: true, lon: -85.312, lat: 35.06, href: dayMap(6, 'day-06.html') },
        { day: 7, short: 'Chimney Tops', title: 'Chimney Tops 2 Pixel Fire', place: 'Sevier County, Tennessee', tn: true, lon: -83.4778, lat: 35.6308, href: dayMap(7, 'day-07.html') },
        { day: 8, short: 'Tallulah Rapids', title: 'Hidden Rapids of the Tallulah River', place: 'Tallulah River, Georgia', lon: -83.36, lat: 34.733, href: dayMap(8, 'day-08.html') },
        { day: 9, short: 'Hamilton WUI', title: 'WUI Structures in Hamilton County', place: 'Hamilton County, Tennessee', tn: true, lon: -85.209, lat: 35.221, href: dayMap(9, 'day-09.png') },
        { day: 11, short: 'Campaign Cannons', title: 'Cannons of the Chattanooga Campaign', place: 'Chattanooga Campaign', tn: true, lon: -85.27, lat: 35.05, href: dayMap(11, 'day-11-decibels.png') },
        { day: 12, short: 'Ukraine', title: 'Year 5 for the Struggle over Ukraine', place: 'Ukraine', lon: 34.8, lat: 48.0, href: dayMap(12, 'day-12.html') },
        { day: 13, short: 'European Conflicts', title: 'Movements from European Conflicts', place: 'Europe', lon: 17.0, lat: 52.5, href: dayMap(13, 'day-13.html') },
        { day: 15, short: 'Inverted Gorge', title: 'Inverted North Chickamauga Gorge', place: 'North Chickamauga Creek Gorge, Tennessee', tn: true, lon: -85.278, lat: 35.25, href: dayMap(15, 'day-15.png') },
        { day: 16, short: 'Konar Valley', title: "Afghanistan's Konar Valley", place: 'Konar Valley, Afghanistan', lon: 71.08, lat: 34.92, href: dayMap(16, 'day-16.html') },
        { day: 17, short: 'Queens Race', title: 'Self-Transcendence 3100 Mile Race', place: 'Queens, New York', lon: -73.7994, lat: 40.7162, href: dayMap(17, 'day-17.html') },
        { day: 18, short: 'Sahara Route', title: '1994 Null route, Marathon des Sables', place: 'Morocco and Algeria', lon: -7.22, lat: 29.02, href: dayMap(18, 'day-18.png') },
        { day: 19, short: 'Ponderosa Pine', title: "Ponderosa Pine's Scent", place: 'Western North America', lon: -111.0, lat: 39.5, href: dayMap(19, 'day-19.png') },
        { day: 20, short: 'Wildfire Hazard', title: 'Tennessee Wildfire Hazard Potential', place: 'Tennessee', tn: true, statewide: true, lon: -86.832, lat: 36.305, href: dayMap(20, 'day-20.png') },
        { day: 23, short: 'Spirit Exports', title: 'Tennessee Distilled Spirits Exports', place: 'Lynchburg to Cascade Hollow, Tennessee', tn: true, lon: -86.307, lat: 35.361, href: dayMap(23, 'day-23.png') },
        { day: 24, short: 'Crypto Flows', title: 'Crypto Flow Networks to and from the US', place: 'United States', lon: -97.5, lat: 38.5, href: dayMap(24, 'day-24.html') },
        { day: 25, short: 'County Elevation', title: 'Hamilton County Elevation in Notion', place: 'Hamilton County, Tennessee', tn: true, lon: -85.209, lat: 35.221, href: dayMap(25, 'day-25.html') },
        { day: 26, short: 'Creek Watershed', title: 'Middle Tennessee-Chickamauga Watershed', place: 'Tennessee, Georgia, and Alabama', tn: true, lon: -85.105, lat: 35.162, href: dayMap(26, 'day-26.png') },
        { day: 27, short: 'Watershed Remake', title: 'Watershed Re-made', place: 'Middle Tennessee-Chickamauga', tn: true, lon: -85.105, lat: 35.162, href: dayMap(27, 'day-27.html') },
        { day: 28, short: 'Nepal Floods', title: '2026 Floods in Nepal', place: 'Central Nepal', lon: 85.44, lat: 28.28, href: dayMap(28, 'day-28.html') },
        { day: 29, short: 'Future Wildfire', title: 'Tennessee Wildfire Models, 2047', place: 'Tennessee', tn: true, statewide: true, lon: -84.257, lat: 35.875, href: dayMap(29, 'day-29.html') }
    ];
    window.PortfolioChallengeMars = CHALLENGE_PINS.filter(function (p) { return p.body === 'mars'; });

    var PROJECTS = [
        {
            title: '30 Day Map Challenge', place: '30 maps · 2026', challenge: true,
            href: 'https://challenge.colinstiles.com', lon: -86.1, lat: 35.85,
            embed: 'https://challenge.colinstiles.com/2026/day-04/day-04.html?embed=1',
            alt: 'Tennessee fire hotspot timelapse',
            caption: 'Day 4 · Tennessee fire hotspots'
        },
        { title: 'Tennessee State Forests', place: 'Tennessee, USA', tn: true, statewide: true, lon: -85.729, lat: 35.513, collection: 'state-forests', count: 6, alt: 'Bledsoe State Forest public use map' },
        { title: 'Hydrologic Subbasins', place: 'Various locations', lon: -80.6, lat: 38.6, collection: 'terrain-hydrology', count: 6, alt: 'Hydrologic subbasin map' },
        { title: 'Viewshed & Site Planning', place: 'Georgia & West Virginia, USA', lon: -83.4, lat: 32.7, collection: 'forestry-planning', count: 9, alt: 'Prioritized tree-trimming site plan' },
        { title: 'Ogallala Aquifer', place: 'Nebraska, USA', lon: -100.3, lat: 41.2, collection: 'ogallala', count: 19, alt: 'Ogallala Aquifer groundwater map of Nebraska' },
        { title: 'Clearwater Remote Sensing', place: 'Idaho, USA', lon: -115.8, lat: 46.6, collection: 'remote-sensing', count: 3, alt: 'Tree species map of Clearwater, Idaho' },
        { title: 'Philippines Geohazards', place: 'Philippine Islands', lon: 122.0, lat: 12.9, collection: 'philippines', count: 13, alt: 'Earthquake map of the Philippine Islands' },
        // body: 'mars' projects are drawn on the Mars globe (js/mars.js) and carry an embeddable app instead of a map collection
        {
            title: 'Mars Planetary Mapping', place: 'Mars · Aram Chaos', body: 'mars', lon: -21.0, lat: 2.6,
            app: { url: 'https://experience.arcgis.com/experience/ded16d793dd6417d8e379103ad1439b5', title: 'Mars Planetary Mapping – Web Application' },
            image: 'images/work/aram-chaos.jpg', alt: 'Cost-distance routes and contour lines across Aram Chaos on Mars',
            blurb: 'A fictional marathon on Mars: a proof of concept for cost-distance analysis, built as an interactive web application.'
        }
    ];
    window.PortfolioProjects = PROJECTS;     // read by mars.js

    var host = document.getElementById('globe');
    var list = document.getElementById('project-list');
    var tip = document.getElementById('globe-tip');
    if (!host || !list) { return; }

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var NS = 'http://www.w3.org/2000/svg';
    var SIZE = 600;

    function url(p) { return p.href ? p.href : (p.app ? p.app.url : GALLERY + p.collection); }
    function open(p) { window.open(url(p), '_blank', 'noopener'); }

    // ---- Project list (works even if the globe fails to load) ----
    // Selecting a row expands a snippet of one of its maps; the globe flies there once it has loaded.
    var listButtons = [];
    var previews = [];
    var pinRecords = [];
    var activeIndex = -1;
    var onSelect = null;                    // set to flyTo when the globe is ready
    var onDeselect = null;                  // set when the globe is ready; returns the Earth to its idle spin

    function setActive(i) {
        activeIndex = i;
        listButtons.forEach(function (b, j) {
            b.classList.toggle('active', j === i);
            b.setAttribute('aria-expanded', String(j === i));
        });
        previews.forEach(function (pv, j) {
            pv.classList.toggle('open', j === i);
            if (pv._frame && j === i && !pv._frame.getAttribute('src')) { pv._frame.src = pv._src; }
            if (pv._frame && pv._frame.contentWindow) {
                pv._frame.contentWindow.postMessage({ type: 'cts-embed-visible', visible: j === i }, '*');
            }
        });
        pinRecords.forEach(function (pin) { pin.el.classList.toggle('active', pin.projectIndex === i); });
        // let the Mars globe (mars.js) react to the selection
        document.dispatchEvent(new CustomEvent('globeselect', { detail: { index: i, project: PROJECTS[i] } }));
    }

    PROJECTS.forEach(function (p, i) {
        var li = document.createElement('li');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'project-btn-' + i;
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'project-preview-' + i);
        btn.innerHTML = '<span><span class="p-title"></span><span class="p-place"></span></span>';
        btn.querySelector('.p-title').textContent = p.title;
        btn.querySelector('.p-place').textContent = p.place;
        var a = document.createElement('a');
        a.className = 'p-open';
        a.href = url(p);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Open ↗';

        var preview = document.createElement('div');
        preview.className = 'p-preview';
        preview.id = 'project-preview-' + i;
        preview.setAttribute('role', 'region');
        preview.setAttribute('aria-labelledby', btn.id);
        var inner = document.createElement('div');
        if (p.app) {
            // app project: thumbnail, blurb, and a button that opens the embedded app (see main.js)
            var card = document.createElement('div');
            card.className = 'p-app';
            var aimg = document.createElement('img');
            aimg.src = p.image;
            aimg.alt = p.alt;
            aimg.loading = 'lazy';
            aimg.width = 395;
            aimg.height = 551;
            var text = document.createElement('div');
            text.className = 'p-app-text';
            var blurb = document.createElement('p');
            blurb.textContent = p.blurb;
            var launch = document.createElement('button');
            launch.type = 'button';
            launch.className = 'btn btn-small';
            launch.textContent = 'Launch app here';
            launch.setAttribute('data-app-url', p.app.url);
            launch.setAttribute('data-app-title', p.app.title);
            var credit = document.createElement('span');
            credit.className = 'p-count';
            credit.textContent = 'Globe surface: NASA MOLA';
            text.appendChild(blurb);
            text.appendChild(launch);
            text.appendChild(credit);
            card.appendChild(aimg);
            card.appendChild(text);
            inner.appendChild(card);
        } else if (p.embed) {
            var frame = document.createElement('iframe');
            frame.className = 'p-embed';
            frame.title = p.alt;
            frame.loading = 'lazy';
            var capLink = document.createElement('a');
            capLink.className = 'p-count';
            capLink.href = p.embed.replace('?embed=1', '');
            capLink.target = '_blank';
            capLink.rel = 'noopener noreferrer';
            capLink.textContent = p.caption;
            inner.appendChild(frame);
            inner.appendChild(capLink);
            preview._frame = frame;
            preview._src = p.embed;
        } else {
            var thumb = document.createElement('a');
            thumb.className = 'p-thumb';
            thumb.href = url(p);
            thumb.target = '_blank';
            thumb.rel = 'noopener noreferrer';
            var img = document.createElement('img');
            img.src = p.image || ('images/work/gallery-' + p.collection + '.jpg');
            img.alt = p.alt;
            img.loading = 'lazy';
            img.width = 1200;
            img.height = p.image ? 750 : 744;
            var cap = document.createElement('span');
            cap.className = 'p-count';
            cap.textContent = p.caption || (p.count + ' maps in this collection');
            thumb.appendChild(img);
            thumb.appendChild(cap);
            inner.appendChild(thumb);
        }
        preview.appendChild(inner);

        li.appendChild(btn);
        li.appendChild(a);
        li.appendChild(preview);
        list.appendChild(li);
        listButtons[i] = btn;
        previews[i] = preview;
        btn.addEventListener('click', function () {
            if (activeIndex === i) {                        // clicking the open card closes it and returns to the default view
                setActive(-1);
                if (onDeselect) { onDeselect(); }
                return;
            }
            setActive(i);
            if (onSelect && !p.body) { onSelect(i); }       // other bodies are handled by their own globe
        });
    });

    if (!window.d3 || !window.d3.geoOrthographic || !window.topojson) {
        host.textContent = 'The globe could not load. Use the project list instead.';
        return;
    }

    var d3 = window.d3;
    var BASE_SCALE = SIZE / 2 - 8;
    var TN_SCALE = 2400;                         // close enough that Tennessee's maps separate
    var TN_VIEW = { lon: -84.6, lat: 35.7 };     // frames the Cumberland Plateau through the Smokies
    var projection = d3.geoOrthographic().scale(BASE_SCALE).translate([SIZE / 2, SIZE / 2]).clipAngle(90);
    var path = d3.geoPath(projection);
    var graticule = d3.geoGraticule10();
    var rotation = [96, -36];               // start centered on the central U.S.
    var land = null;
    var tennessee = null;
    var dragging = false;
    var hovering = false;
    var autoRotate = !reduceMotion;
    var flight = null;
    var tnOpen = false;                          // Tennessee maps are one pin until this opens

    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + SIZE + ' ' + SIZE);
    svg.setAttribute('aria-hidden', 'true');
    host.appendChild(svg);

    function el(name, cls, parent) {
        var n = document.createElementNS(NS, name);
        if (cls) { n.setAttribute('class', cls); }
        (parent || svg).appendChild(n);
        return n;
    }

    var sphereEl = el('path', 'sphere');
    var gratEl = el('path', 'graticule');
    var landEl = el('path', 'land');
    var stateEl = el('path', 'state');
    var pinLayer = el('g');

    function addPin(spec) {
        var g = el('g', 'pin', pinLayer);
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', spec.cluster ? 'button' : 'link');
        g.setAttribute('aria-label', spec.aria);
        el('circle', 'halo', g).setAttribute('r', '5');
        el('circle', 'dot', g).setAttribute('r', '3.5');
        g.addEventListener('click', function (e) {
            e.stopPropagation();
            if (spec.cluster) { openTennessee(false); return; }
            open(spec);
        });
        g.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (spec.cluster) { openTennessee(false); return; }
                open(spec);
            }
        });
        g.addEventListener('mouseenter', function () { showPinTip(spec); });
        g.addEventListener('mouseleave', hideTip);
        g.addEventListener('focus', function () { showPinTip(spec); });
        g.addEventListener('blur', hideTip);
        pinRecords.push(spec);
        spec.el = g;
    }

    var challengeIndex = PROJECTS.findIndex(function (p) { return p.challenge; });
    PROJECTS.forEach(function (p, i) {
        if (p.body || p.challenge) { return; }            // other bodies have their own globe; the challenge uses one pin per map
        addPin({
            lon: p.lon, lat: p.lat, title: p.title, href: url(p), projectIndex: i, tn: !!p.tn,
            aria: p.title + ', ' + p.place + '. Opens the map collection.'
        });
    });
    CHALLENGE_PINS.forEach(function (p) {
        if (p.body) { return; }                           // Mars is drawn by mars.js
        addPin({
            lon: p.lon, lat: p.lat, href: p.href, projectIndex: challengeIndex, tn: !!p.tn,
            title: p.short,
            aria: p.short + '. Opens the map.'
        });
    });
    addPin({
        cluster: true, lon: -85.8, lat: 35.85, title: 'Tennessee Maps', projectIndex: -1,
        aria: 'Tennessee Maps. Zooms to Tennessee and shows each map.'
    });

    function showTipAt(x, y, title) {
        var box = host.getBoundingClientRect();
        tip.textContent = title;
        tip.style.left = (x / SIZE * box.width) + 'px';
        tip.style.top = (y / SIZE * box.height) + 'px';
        tip.hidden = false;
    }
    function showPinTip(pin) {
        if (pin.sx == null) { return; }
        showTipAt(pin.sx, pin.sy, pin.title);
    }
    function hideTip() { tip.hidden = true; }

    // Dot radius 3.5 plus a 2px stroke, so centers closer than this overlap.
    var PIN_GAP = 16;
    function spreadPins(visible) {
        visible.forEach(function (pin, i) {
            var angle = i * 2.399963;
            pin.x += Math.cos(angle) * 0.4;
            pin.y += Math.sin(angle) * 0.4;
        });
        var iter, i, j, a, b, dx, dy, dist, push;
        for (iter = 0; iter < 80; iter++) {
            var hit = false;
            for (i = 0; i < visible.length; i++) {
                for (j = i + 1; j < visible.length; j++) {
                    a = visible[i];
                    b = visible[j];
                    dx = b.x - a.x;
                    dy = b.y - a.y;
                    dist = Math.hypot(dx, dy);
                    if (dist >= PIN_GAP) { continue; }
                    if (dist < 0.01) {
                        var nudge = (i + 1) * 2.399963;
                        dx = Math.cos(nudge);
                        dy = Math.sin(nudge);
                        dist = 1;
                    }
                    push = (PIN_GAP - dist) / 2;
                    a.x -= dx / dist * push;
                    a.y -= dy / dist * push;
                    b.x += dx / dist * push;
                    b.y += dy / dist * push;
                    hit = true;
                }
            }
            if (!hit) { break; }
        }
    }

    function pinShown(pin) {
        if (pin.cluster) { return !tnOpen; }
        return pin.tn ? tnOpen : !tnOpen;
    }

    // Screen-space copy of the state polygon, so a dot that spread apart still lands inside the line.
    var PIN_PAD = 5;
    function stateScreen() {
        var geom = tennessee.geometry;
        var polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
        var screen = [];
        var cx = 0, cy = 0, n = 0;
        polys.forEach(function (poly) {
            var rings = poly.map(function (ring) {
                var pts = [];
                ring.forEach(function (coord) {
                    var pt = projection(coord);
                    if (pt) { pts.push(pt); }
                });
                return pts;
            });
            screen.push(rings);
        });
        var hub = projection([-86.0, 35.65]);
        if (hub) { cx = hub[0]; cy = hub[1]; n = 1; }
        return { polys: screen, cx: n ? cx : SIZE / 2, cy: n ? cy : SIZE / 2 };
    }
    function ringHas(x, y, ring) {
        var inside = false;
        for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            var xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
            if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-12) + xi)) { inside = !inside; }
        }
        return inside;
    }
    function stateHas(x, y, polys) {
        var inside = false;
        polys.forEach(function (poly) {
            poly.forEach(function (ring) {
                if (ring.length > 2 && ringHas(x, y, ring)) { inside = !inside; }
            });
        });
        return inside;
    }
    function dotInside(x, y, polys) {
        if (!stateHas(x, y, polys)) { return false; }
        for (var k = 0; k < 8; k++) {
            var angle = k * Math.PI / 4;
            if (!stateHas(x + Math.cos(angle) * PIN_PAD, y + Math.sin(angle) * PIN_PAD, polys)) { return false; }
        }
        return true;
    }
    function pullInside(pin, shape) {
        if (dotInside(pin.x, pin.y, shape.polys)) { return; }
        var x0 = pin.x, y0 = pin.y, lo = 0, hi = 1, t;
        for (var n = 0; n < 16; n++) {
            t = (lo + hi) / 2;
            if (dotInside(x0 + (shape.cx - x0) * t, y0 + (shape.cy - y0) * t, shape.polys)) { hi = t; }
            else { lo = t; }
        }
        pin.x = x0 + (shape.cx - x0) * hi;
        pin.y = y0 + (shape.cy - y0) * hi;
    }
    function separateInside(visible) {
        var shape = stateScreen();
        if (!shape.polys.length) { spreadPins(visible); return; }
        function fits(pin, x, y) { return !pin.tn || dotInside(x, y, shape.polys); }
        function relax() {
            var iter, i, j, a, b, dx, dy, dist, ux, uy, need, lo, hi, t, best, ax, ay, bx, by;
            for (iter = 0; iter < 40; iter++) {
                var hit = false;
                for (i = 0; i < visible.length; i++) {
                    for (j = i + 1; j < visible.length; j++) {
                        a = visible[i];
                        b = visible[j];
                        dx = b.x - a.x;
                        dy = b.y - a.y;
                        dist = Math.hypot(dx, dy);
                        if (dist >= PIN_GAP) { continue; }
                        if (dist < 0.01) {
                            var nudge = (i * 3 + j + 1) * 2.399963;
                            dx = Math.cos(nudge);
                            dy = Math.sin(nudge);
                            dist = 1;
                        }
                        ux = dx / dist;
                        uy = dy / dist;
                        need = PIN_GAP - Math.min(dist, PIN_GAP);
                        lo = 0;
                        hi = need;
                        best = 0;
                        ax = a.x;
                        ay = a.y;
                        bx = b.x;
                        by = b.y;
                        for (var n = 0; n < 10; n++) {
                            t = (lo + hi) / 2;
                            var tax = a.x - ux * t / 2, tay = a.y - uy * t / 2;
                            var tbx = b.x + ux * t / 2, tby = b.y + uy * t / 2;
                            var aOk = fits(a, tax, tay), bOk = fits(b, tbx, tby);
                            if (!aOk && fits(b, b.x + ux * t, b.y + uy * t)) {
                                tax = a.x; tay = a.y; tbx = b.x + ux * t; tby = b.y + uy * t; aOk = true; bOk = true;
                            } else if (!bOk && fits(a, a.x - ux * t, a.y - uy * t)) {
                                tbx = b.x; tby = b.y; tax = a.x - ux * t; tay = a.y - uy * t; aOk = true; bOk = true;
                            }
                            if (aOk && bOk) { best = t; lo = t; ax = tax; ay = tay; bx = tbx; by = tby; }
                            else { hi = t; }
                        }
                        if (best > 0.3) { a.x = ax; a.y = ay; b.x = bx; b.y = by; hit = true; }
                    }
                }
                if (!hit) { break; }
            }
        }
        visible.forEach(function (pin, index) {
            var angle = index * 2.399963;
            pin.x += Math.cos(angle) * 0.4;
            pin.y += Math.sin(angle) * 0.4;
        });
        relax();
        visible.forEach(function (pin) { if (pin.tn) { pullInside(pin, shape); } });
        relax();
    }

    function draw() {
        projection.rotate([rotation[0], rotation[1]]);
        sphereEl.setAttribute('d', path({ type: 'Sphere' }));
        gratEl.setAttribute('d', path(graticule));
        if (land) { landEl.setAttribute('d', path(land)); }
        stateEl.setAttribute('d', tennessee && tnOpen ? path(tennessee) : '');
        var center = [-rotation[0], -rotation[1]];
        var visible = [];
        pinRecords.forEach(function (pin) {
            if (!pinShown(pin)) { pin.el.style.display = 'none'; pin.sx = null; return; }
            var onFront = d3.geoDistance([pin.lon, pin.lat], center) < Math.PI / 2 - 0.08;
            var pt = onFront ? projection([pin.lon, pin.lat]) : null;
            if (!pt || pt[0] < -20 || pt[0] > SIZE + 20 || pt[1] < -20 || pt[1] > SIZE + 20) {
                pin.el.style.display = 'none';
                pin.sx = null;
                return;
            }
            pin.x = pt[0];
            pin.y = pt[1];
            visible.push(pin);
        });
        if (tnOpen && tennessee) { separateInside(visible); }
        else if (visible.length > 1) { spreadPins(visible); }
        visible.forEach(function (pin) {
            pin.sx = pin.x;
            pin.sy = pin.y;
            pin.el.style.display = '';
            pin.el.setAttribute('transform', 'translate(' + pin.x.toFixed(1) + ',' + pin.y.toFixed(1) + ')');
        });
    }

    // ---- Interaction ----
    var last = null;
    var origin = null;
    var moved = false;
    svg.addEventListener('pointerdown', function (e) {
        if (e.target.closest && e.target.closest('.pin')) { return; }
        dragging = true;
        moved = false;
        flight = null;
        autoRotate = false;
        origin = [e.clientX, e.clientY];
        last = [e.clientX, e.clientY];
        svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', function (e) {
        if (!dragging) { return; }
        if (origin && Math.hypot(e.clientX - origin[0], e.clientY - origin[1]) > 4) { moved = true; }
        var k = 0.28 * (BASE_SCALE / projection.scale());
        rotation[0] += (e.clientX - last[0]) * k;
        rotation[1] = Math.max(-70, Math.min(70, rotation[1] - (e.clientY - last[1]) * k));
        last = [e.clientX, e.clientY];
        draw();
    });
    function endDrag(e) {
        var wasClick = dragging && !moved;
        dragging = false;
        var onPin = e.target && e.target.closest && e.target.closest('.pin');
        if (wasClick && tnOpen && !onPin) { zoomOut(); }
    }
    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);
    host.addEventListener('mouseenter', function () { hovering = true; });
    host.addEventListener('mouseleave', function () { hovering = false; });

    function fly(rotLon, rotLat, scale, tipAt, resume) {
        autoRotate = false;
        var from = rotation.slice();
        flight = {
            t0: null, from: from,
            dl: ((rotLon - from[0] + 540) % 360) - 180,
            dp: rotLat - from[1],
            scale0: projection.scale(), scale1: scale,
            dur: reduceMotion ? 1 : 900,
            tipAt: tipAt || null,
            resume: !!resume
        };
    }
    function openTennessee(keepList) {
        tnOpen = true;
        hideTip();
        if (!keepList) { setActive(-1); }
        fly(-TN_VIEW.lon, -TN_VIEW.lat, TN_SCALE, null, false);
    }
    function zoomOut() {
        tnOpen = false;
        hideTip();
        fly(rotation[0], rotation[1], BASE_SCALE, null, true);
    }
    function flyTo(i) {
        var p = PROJECTS[i];
        if (p.tn) { openTennessee(true); return; }
        tnOpen = false;
        fly(-p.lon, -p.lat * 0.8, BASE_SCALE, [p.lon, p.lat, p.title], false);
    }
    onSelect = flyTo;
    onDeselect = function () {
        if (tnOpen || projection.scale() !== BASE_SCALE) { zoomOut(); return; }
        flight = null;
        hideTip();
        autoRotate = !reduceMotion;
    };
    if (activeIndex >= 0 && !PROJECTS[activeIndex].body) { setActive(activeIndex); flyTo(activeIndex); }   // a row was picked before the globe was ready

    function tick(now) {
        if (flight) {
            if (flight.t0 === null) { flight.t0 = now; }
            var t = Math.min(1, (now - flight.t0) / flight.dur);
            var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            rotation[0] = flight.from[0] + flight.dl * e;
            rotation[1] = flight.from[1] + flight.dp * e;
            projection.scale(flight.scale0 + (flight.scale1 - flight.scale0) * e);
            if (t >= 1) {
                var tipAt = flight.tipAt;
                var resume = flight.resume;
                flight = null;
                if (tipAt) {
                    var pt = projection([tipAt[0], tipAt[1]]);
                    if (pt) { showTipAt(pt[0], pt[1], tipAt[2]); }
                }
                if (resume) { autoRotate = !reduceMotion; }
            }
            draw();
        } else if (autoRotate && !dragging && !hovering && !tnOpen && !document.hidden) {
            rotation[0] -= 0.12;
            draw();
        }
        requestAnimationFrame(tick);
    }

    // ---- Load world data, then start ----
    draw();
    function loadTopo(url) {
        return fetch(url).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); });
    }
    loadTopo(WORLD_URL)
        .then(function (topo) {
            land = window.topojson.feature(topo, topo.objects.countries);
            draw();
        })
        .catch(function () { /* the sphere and pins still render without land */ });
    loadTopo(STATES_URL)
        .then(function (topo) {
            var states = window.topojson.feature(topo, topo.objects.states);
            tennessee = states.features.filter(function (f) { return String(f.id) === TN_FIPS; })[0] || null;
            draw();
        })
        .catch(function () { /* the zoom still works without the state line */ });
    requestAnimationFrame(tick);
})();
