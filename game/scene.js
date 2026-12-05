// Tense & Consequence — the harbour, drawn entirely in code as inline SVG.
// renderScene(el, state): state = { lamp, ship, fog, bell, bridge, dawn, windows }
//   lamp: "lit" | "dim" | "dark"      ship: "approach" | "safe" | "home" | "wreck" | "gone"
//   fog: 0 | 1 | 2                     bell / bridge / dawn / windows: booleans
(function () {
  "use strict";

  function stars(dawn) {
    var out = "", i, x, y, r, o;
    for (i = 0; i < 110; i++) {
      x = (i * 97 + 31) % 800;
      y = (i * 57 + 13) % 270;
      r = (i % 3) * 0.55 + 0.7;
      o = dawn ? 0.12 : 0.35 + (i % 5) * 0.13;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + r.toFixed(1) + '" fill="#f4ecd8" opacity="' + o.toFixed(2) + '"/>';
    }
    return out;
  }

  function waves() {
    var out = "", row, y, d, x;
    for (row = 0; row < 5; row++) {
      y = 392 + row * 34;
      d = "M-20 " + y;
      for (x = 0; x < 9; x++) d += " q 50 " + (row % 2 ? 9 : -9) + " 100 0";
      out += '<path class="wave" d="' + d + '" fill="none" stroke="#7fd4d9" stroke-width="2.4" opacity="' + (0.34 - row * 0.045).toFixed(2) + '"/>';
    }
    return out;
  }

  function bridge(whole) {
    // A plank causeway arcing from the town pier to the lighthouse island.
    var out = "", i, t, x, y, ang;
    for (i = 0; i < 15; i++) {
      t = i / 14;
      if (!whole && i > 5 && i < 10) continue; // the storm took the middle
      x = 96 + t * 452;
      y = 452 - Math.sin(t * Math.PI) * 34;
      ang = Math.cos(t * Math.PI) * -13;
      out += '<rect x="-17" y="-4" width="34" height="8" rx="3" fill="#8a5a33" stroke="#5d3a1e" stroke-width="1.4" transform="translate(' + x.toFixed(0) + " " + y.toFixed(0) + ") rotate(" + ang.toFixed(1) + ')"/>';
    }
    out += '<path d="M96 458 Q322 398 548 458" fill="none" stroke="#5d3a1e" stroke-width="5" opacity="0.75"/>';
    if (!whole) {
      out += '<rect x="-17" y="-4" width="34" height="8" rx="3" fill="#8a5a33" transform="translate(322 486) rotate(24)"/>' +
             '<rect x="-17" y="-4" width="34" height="8" rx="3" fill="#75502c" transform="translate(368 502) rotate(-16)"/>';
    }
    return out;
  }

  function ship(state) {
    var pos = {
      approach: [205, 382, 0], safe: [318, 398, 0], home: [372, 404, 0],
      wreck: [248, 424, 17], gone: [205, 382, 0]
    }[state.ship] || [205, 382, 0];
    var wreck = state.ship === "wreck";
    var sail = wreck ? "#b9ac93" : "#f4ecd8";
    var port = (state.ship === "safe" || state.ship === "home") ? "#ffc45e" : "#39597f";
    var out = '<g transform="translate(' + pos[0] + " " + pos[1] + ") rotate(" + pos[2] + ')"><g class="' + (wreck ? "" : "bob") + '">';
    out += '<ellipse cx="0" cy="34" rx="96" ry="9" fill="#0a2c46" opacity="0.55"/>';
    if (!wreck) out += '<path d="M-108 36 q40 8 76 2 M28 40 q44 6 84 -3" stroke="#a8e6e3" stroke-width="2.4" fill="none" opacity="0.5"/>';
    // hull
    out += '<path d="M-84 0 L84 0 L60 30 L-52 30 Z" fill="' + (wreck ? "#4c3423" : "#6e4525") + '" stroke="#3c2413" stroke-width="2.5"/>';
    out += '<rect x="-84" y="-9" width="168" height="10" rx="4" fill="#8a5a33"/>';
    if (wreck) out += '<path d="M-6 2 l14 12 l-10 14" stroke="#241408" stroke-width="3.4" fill="none"/>';
    // portholes
    [-48, -18, 12, 42].forEach(function (px) {
      out += '<circle cx="' + px + '" cy="14" r="5" fill="' + port + '" stroke="#3c2413" stroke-width="1.6"/>';
    });
    // masts and sails
    out += '<g transform="rotate(' + (wreck ? 13 : 0) + ' -18 0)">' +
      '<rect x="-20" y="-118" width="5" height="118" fill="#4c3423"/>' +
      '<path d="M-14 -114 L44 -34 L-14 -34 Z" fill="' + sail + '" opacity="0.96"/>' +
      '<path d="M-25 -104 L-66 -34 L-25 -34 Z" fill="' + sail + '" opacity="0.82"/>' +
      '<path d="M-18 -118 l30 7 l-30 8 Z" fill="#ff7a6b"/></g>';
    out += '<rect x="46" y="-84" width="4" height="84" fill="#4c3423"/>' +
      '<path d="M52 -80 L88 -26 L52 -26 Z" fill="' + sail + '" opacity="0.9"/>';
    out += "</g></g>";
    return state.ship === "gone" ? "" : out;
  }

  function houses(windows) {
    var out = "", spots = [[26, 486, 54, 44], [88, 498, 44, 34], [694, 490, 50, 42], [748, 502, 42, 32]];
    spots.forEach(function (s, hi) {
      out += '<rect x="' + s[0] + '" y="' + s[1] + '" width="' + s[2] + '" height="' + s[3] + '" fill="#10263f"/>' +
        '<path d="M' + (s[0] - 4) + " " + s[1] + " L" + (s[0] + s[2] / 2) + " " + (s[1] - 20) + " L" + (s[0] + s[2] + 4) + " " + s[1] + ' Z" fill="#1b3d63"/>';
      for (var w = 0; w < 3; w++) {
        out += '<rect x="' + (s[0] + 8 + w * 15) + '" y="' + (s[1] + 12) + '" width="8" height="10" rx="1.5" fill="' +
          (windows ? "#ffc45e" : "#2a4a73") + '"/>';
      }
      void hi;
    });
    return out;
  }

  function lighthouse(state) {
    var lit = state.lamp === "lit", dim = state.lamp === "dim";
    var glass = lit ? "#ffd97a" : dim ? "#c98f3d" : "#22364f";
    var out = "";
    // island
    out += '<path d="M512 470 L560 414 L668 414 L716 470 L700 512 L536 512 Z" fill="#16283e"/>' +
      '<path d="M536 512 L700 512 L688 540 L548 540 Z" fill="#0f1f33"/>';
    // tower with bands, clipped to the tapered silhouette
    out += '<clipPath id="towerClip"><path d="M596 416 L608 196 L652 196 L664 416 Z"/></clipPath>' +
      '<g clip-path="url(#towerClip)">' +
      '<rect x="592" y="192" width="76" height="228" fill="#f0e3c8"/>' +
      '<rect x="592" y="238" width="76" height="42" fill="#e05a4a"/>' +
      '<rect x="592" y="322" width="76" height="42" fill="#e05a4a"/>' +
      '<rect x="640" y="192" width="28" height="228" fill="#000" opacity="0.14"/></g>' +
      '<path d="M596 416 L608 196 L652 196 L664 416" fill="none" stroke="#0b1e38" stroke-width="3"/>';
    // door and windows up the tower
    out += '<path d="M620 416 v-30 a10 10 0 0 1 20 0 v30 Z" fill="#3c2413"/>';
    [300, 356].forEach(function (wy) {
      out += '<rect x="622" y="' + wy + '" width="16" height="22" rx="7" fill="' + (lit ? "#ffc45e" : "#22364f") + '" stroke="#0b1e38" stroke-width="2.4"/>';
    });
    // gallery, lamp room, roof
    out += '<rect x="598" y="182" width="64" height="14" rx="4" fill="#22364f"/>';
    for (var i = 0; i < 6; i++) out += '<rect x="' + (604 + i * 11) + '" y="168" width="3" height="15" fill="#22364f"/>';
    out += '<rect x="610" y="132" width="40" height="38" rx="5" fill="' + glass + '" stroke="#0b1e38" stroke-width="3.4"/>' +
      '<line x1="630" y1="132" x2="630" y2="170" stroke="#0b1e38" stroke-width="3"/>' +
      '<path d="M604 134 L630 104 L656 134 Z" fill="#c74334" stroke="#0b1e38" stroke-width="3"/>' +
      '<circle cx="630" cy="100" r="5" fill="#22364f"/>';
    if (lit) out += '<circle cx="630" cy="151" r="13" fill="#fff3cf"/>';
    // bell on its post, left of the tower
    out += '<rect x="556" y="330" width="6" height="88" fill="#3c2413"/>' +
      '<rect x="540" y="322" width="40" height="7" rx="3" fill="#3c2413"/>' +
      '<g class="' + (state.bell ? "swing" : "") + '">' +
      '<path d="M559 329 q-13 16 -11 30 l22 0 q2 -14 -11 -30 Z" fill="#d9a441" stroke="#8a5f16" stroke-width="2"/>' +
      '<circle cx="559" cy="363" r="4.4" fill="#8a5f16"/></g>';
    if (state.bell) {
      out += '<path d="M528 338 a34 34 0 0 0 0 26 M590 338 a34 34 0 0 1 0 26" stroke="#ffc45e" stroke-width="3" fill="none" opacity="0.85"/>' +
        '<path d="M516 330 a48 48 0 0 0 0 42 M602 330 a48 48 0 0 1 0 42" stroke="#ffc45e" stroke-width="2.4" fill="none" opacity="0.45"/>';
    }
    return out;
  }

  function fogBands(level) {
    if (!level) return "";
    var out = '<g filter="url(#fogBlur)" fill="#cfdce9">';
    var bands = [[180, 330, 230, 26], [520, 368, 280, 30], [300, 432, 340, 30], [640, 300, 200, 22], [120, 462, 260, 26]];
    var n = level === 1 ? 3 : 5, op = level === 1 ? 0.20 : 0.36;
    for (var i = 0; i < n; i++) {
      out += '<ellipse cx="' + bands[i][0] + '" cy="' + bands[i][1] + '" rx="' + bands[i][2] + '" ry="' + bands[i][3] + '" opacity="' + op + '"/>';
    }
    return out + "</g>";
  }

  window.renderScene = function (el, state) {
    var s = { lamp: "dim", ship: "approach", fog: 0, bell: false, bridge: true, dawn: false, windows: false };
    Object.keys(state || {}).forEach(function (k) { s[k] = state[k]; });
    var lit = s.lamp === "lit";
    var skyTop = s.dawn ? "#3d5a8a" : "#0a1c38";
    var skyMid = s.dawn ? "#c97a5a" : "#123058";
    var skyLow = s.dawn ? "#ffc45e" : "#1b4a6b";

    var svg = '<svg viewBox="0 0 800 540" preserveAspectRatio="xMidYMid slice" role="img" ' +
      'aria-label="A lighthouse harbour at night: ship ' + s.ship + ", lamp " + s.lamp + '">' +
      "<defs>" +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + skyTop + '"/><stop offset="0.62" stop-color="' + skyMid + '"/>' +
      '<stop offset="1" stop-color="' + skyLow + '"/></linearGradient>' +
      '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#17506e"/><stop offset="1" stop-color="#08263f"/></linearGradient>' +
      '<linearGradient id="beam" x1="1" y1="0" x2="0" y2="0">' +
      '<stop offset="0" stop-color="#ffe9ad" stop-opacity="0.85"/><stop offset="1" stop-color="#ffe9ad" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="glow"><stop offset="0" stop-color="#ffe9ad" stop-opacity="0.9"/>' +
      '<stop offset="1" stop-color="#ffe9ad" stop-opacity="0"/></radialGradient>' +
      '<filter id="fogBlur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="13"/></filter>' +
      "<style>" +
      ".bob{animation:bob 3.6s ease-in-out infinite}@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}" +
      ".swing{transform-origin:559px 329px;animation:swing 1.1s ease-in-out infinite}" +
      "@keyframes swing{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}" +
      ".beamSway{transform-origin:630px 151px;animation:sway 7s ease-in-out infinite}" +
      "@keyframes sway{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}" +
      "</style></defs>";

    svg += '<rect width="800" height="540" fill="url(#sky)"/>' + stars(s.dawn);
    if (s.dawn) {
      svg += '<circle cx="150" cy="356" r="42" fill="#ffd97a"/><circle cx="150" cy="356" r="74" fill="url(#glow)"/>';
    } else {
      svg += '<circle cx="112" cy="86" r="30" fill="#f4ecd8"/><circle cx="128" cy="76" r="26" fill="' + skyTop + '"/>';
    }
    // distant headlands
    svg += '<path d="M0 368 L120 300 L250 352 L360 318 L470 368 L800 368 L800 400 L0 400 Z" fill="#0e2a47" opacity="0.9"/>';
    // sea
    svg += '<rect y="366" width="800" height="174" fill="url(#sea)"/>' + waves();
    if (lit) svg += '<path d="M560 392 q70 10 140 0 l-14 90 q-56 12 -112 0 Z" fill="#ffc45e" opacity="0.13"/>';
    // rocks the ship must miss
    svg += '<path d="M120 452 L168 408 L214 452 L196 478 L138 478 Z" fill="#132a42"/>' +
      '<path d="M404 470 L438 436 L474 470 L458 490 L420 490 Z" fill="#132a42"/>';
    svg += bridge(s.bridge);
    svg += ship(s);
    // lamp beams over the water
    if (lit) {
      svg += '<g class="beamSway"><polygon points="626,140 40,300 40,392 626,164" fill="url(#beam)"/>' +
        '<polygon points="634,140 800,196 800,268 634,164" fill="url(#beam)" opacity="0.55"/></g>' +
        '<circle cx="630" cy="151" r="72" fill="url(#glow)"/>';
    } else if (s.lamp === "dim") {
      svg += '<circle cx="630" cy="151" r="34" fill="url(#glow)" opacity="0.55"/>';
    }
    svg += lighthouse(s);
    svg += houses(s.windows);
    svg += fogBands(s.fog);
    svg += "</svg>";
    el.innerHTML = svg;
  };
})();
