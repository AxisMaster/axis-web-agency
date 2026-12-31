/* Axis Web Agency — shared interactions (nav, motion, plot, icons, generated covers) */
(function () {
  'use strict';

  var html = document.documentElement;
  var cfg = window.AXIS_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------------------------------------------------------------
     Icons (inline SVG, stroke/fill inherit currentColor)
     --------------------------------------------------------------------- */
  var ICONS = {
    arrow: '<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-down': '<path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-left': '<path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-right': '<path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    external: '<path d="M6 3.5h6.5V10M12.5 3.5 4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    mail: '<rect x="2" y="4" width="12" height="8" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m2.8 5 5.2 4 5.2-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="m3 8.4 3.2 3.1L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    whatsapp:
      '<path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.78-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4Z"/>',
  };

  // Icons are drawn on a 16-unit grid, except the official WhatsApp glyph (24).
  var ICON_VIEWBOX = { whatsapp: '0 0 24 24' };

  function iconSvg(name, size) {
    var s = size || 16;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="' + (ICON_VIEWBOX[name] || '0 0 16 16') + '" aria-hidden="true" focusable="false">' +
      (ICONS[name] || '') +
      '</svg>'
    );
  }

  function waUrl(text) {
    var digits = String(cfg.whatsappNumber || '').replace(/\D/g, '');
    var msg = text || cfg.whatsappMessage || '';
    return 'https://wa.me/' + digits + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  /* ---------------------------------------------------------------------
     Generated cover artwork for portfolio items without a real image.
     Each category gets its own composition; `variant` (0,1,2) changes the
     layout so a project can show distinct "screenshots" for its case study.
     --------------------------------------------------------------------- */
  var C = {
    paper: '#ECEAE4',
    paper2: '#F3F2EE',
    ink: '#111214',
    ink2: '#1C1E23',
    cobalt: '#2B3BFF',
    white: '#F7F6F2',
  };

  function coverGrid(dark) {
    var s = '';
    var stroke = dark ? 'rgba(242,241,236,.07)' : 'rgba(17,18,20,.06)';
    var x, y;
    for (x = 32; x < 512; x += 48) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="320" stroke="' + stroke + '" stroke-width="1"/>';
    for (y = 16; y < 320; y += 48) s += '<line x1="0" y1="' + y + '" x2="512" y2="' + y + '" stroke="' + stroke + '" stroke-width="1"/>';
    return s;
  }

  function browserMock(x, y, w, h, mode) {
    var pad = Math.round(w * 0.07);
    var out = '';
    out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + C.ink + '"/>';
    out += '<circle cx="' + (x + pad + 2) + '" cy="' + (y + 20) + '" r="3" fill="rgba(242,241,236,.32)"/>';
    out += '<circle cx="' + (x + pad + 13) + '" cy="' + (y + 20) + '" r="3" fill="rgba(242,241,236,.32)"/>';
    out += '<circle cx="' + (x + pad + 24) + '" cy="' + (y + 20) + '" r="3" fill="rgba(242,241,236,.32)"/>';
    out += '<rect x="' + (x + pad + 42) + '" y="' + (y + 13) + '" width="' + Math.round(w * 0.34) + '" height="14" rx="7" fill="rgba(242,241,236,.1)"/>';
    out += '<line x1="' + x + '" y1="' + (y + 38) + '" x2="' + (x + w) + '" y2="' + (y + 38) + '" stroke="rgba(242,241,236,.14)" stroke-width="1"/>';
    var cy = y + 38;
    var ch = h - 38;
    if (mode === 'shop') {
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 24) + '" width="' + Math.round(w * 0.4) + '" height="16" rx="6" fill="' + C.white + '"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 48) + '" width="' + Math.round(w * 0.28) + '" height="10" rx="5" fill="rgba(242,241,236,.34)"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 72) + '" width="' + Math.round(w * 0.24) + '" height="24" rx="12" fill="' + C.cobalt + '"/>';
      out += '<rect x="' + (x + w - pad - Math.round(w * 0.36)) + '" y="' + (cy + 18) + '" width="' + Math.round(w * 0.36) + '" height="' + Math.round(ch * 0.6) + '" rx="12" fill="' + C.white + '"/>';
      out += '<circle cx="' + (x + w - pad - Math.round(w * 0.2)) + '" cy="' + (cy + 18 + ch * 0.26) + '" r="' + Math.round(w * 0.06) + '" fill="' + C.cobalt + '"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (y + h - 34) + '" width="' + (w - pad * 2) + '" height="1" fill="rgba(242,241,236,.14)"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (y + h - 26) + '" width="' + Math.round(w * 0.18) + '" height="8" rx="4" fill="rgba(242,241,236,.26)"/>';
      out += '<rect x="' + (x + pad + Math.round(w * 0.22)) + '" y="' + (y + h - 26) + '" width="' + Math.round(w * 0.18) + '" height="8" rx="4" fill="rgba(242,241,236,.26)"/>';
    } else if (mode === 'editorial') {
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 26) + '" width="' + Math.round(w * 0.52) + '" height="22" rx="7" fill="' + C.white + '"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 56) + '" width="' + Math.round(w * 0.34) + '" height="22" rx="7" fill="' + C.cobalt + '"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 94) + '" width="' + Math.round(w * 0.3) + '" height="9" rx="4" fill="rgba(242,241,236,.34)"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 112) + '" width="' + Math.round(w * 0.42) + '" height="9" rx="4" fill="rgba(242,241,236,.2)"/>';
      out += '<circle cx="' + (x + w - pad - 46) + '" cy="' + (cy + ch * 0.46) + '" r="40" fill="none" stroke="' + C.cobalt + '" stroke-width="3"/>';
      out += '<circle cx="' + (x + w - pad - 46) + '" cy="' + (cy + ch * 0.46) + '" r="18" fill="' + C.white + '"/>';
    } else {
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 24) + '" width="' + Math.round(w * 0.42) + '" height="16" rx="6" fill="' + C.white + '"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 48) + '" width="' + Math.round(w * 0.3) + '" height="10" rx="5" fill="rgba(242,241,236,.34)"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (cy + 72) + '" width="' + Math.round(w * 0.24) + '" height="24" rx="12" fill="' + C.cobalt + '"/>';
      out += '<rect x="' + (x + w - pad - Math.round(w * 0.36)) + '" y="' + (cy + 18) + '" width="' + Math.round(w * 0.36) + '" height="' + Math.round(ch * 0.6) + '" rx="12" fill="rgba(242,241,236,.14)"/>';
      out += '<path d="M' + (x + w - pad - Math.round(w * 0.3)) + ' ' + (cy + 18 + ch * 0.5) + ' l' + Math.round(w * 0.08) + ' -' + Math.round(ch * 0.16) + ' l' + Math.round(w * 0.08) + ' ' + Math.round(ch * 0.1) + ' l' + Math.round(w * 0.1) + ' -' + Math.round(ch * 0.2) + '" fill="none" stroke="' + C.cobalt + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (y + h - 34) + '" width="' + (w - pad * 2) + '" height="1" fill="rgba(242,241,236,.14)"/>';
      out += '<rect x="' + (x + pad) + '" y="' + (y + h - 26) + '" width="' + Math.round(w * 0.18) + '" height="8" rx="4" fill="rgba(242,241,236,.26)"/>';
      out += '<rect x="' + (x + pad + Math.round(w * 0.22)) + '" y="' + (y + h - 26) + '" width="' + Math.round(w * 0.18) + '" height="8" rx="4" fill="rgba(242,241,236,.26)"/>';
    }
    return out;
  }

  function phoneMock(cx, cy, w, h, accentMode) {
    var x = cx - w / 2;
    var y = cy - h / 2;
    var s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="22" fill="' + C.ink + '"/>';
    s += '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="16" fill="' + C.paper2 + '"/>';
    s += '<rect x="' + (cx - 16) + '" y="' + (y + 13) + '" width="32" height="5" rx="2.5" fill="' + C.ink + '" opacity=".25"/>';
    var ix = x + 18;
    var iw = w - 36;
    s += '<rect x="' + ix + '" y="' + (y + 32) + '" width="' + Math.round(iw * 0.7) + '" height="11" rx="4" fill="' + C.ink + '"/>';
    s += '<rect x="' + ix + '" y="' + (y + 50) + '" width="' + Math.round(iw * 0.5) + '" height="7" rx="3.5" fill="rgba(17,18,20,.35)"/>';
    s += '<rect x="' + ix + '" y="' + (y + 70) + '" width="' + iw + '" height="' + Math.round(h * 0.26) + '" rx="10" fill="' + (accentMode === 'cobalt' ? C.cobalt : C.ink) + '"/>';
    if (accentMode === 'cobalt') {
      s += '<circle cx="' + (ix + iw * 0.5) + '" cy="' + (y + 70 + h * 0.13) + '" r="14" fill="none" stroke="' + C.white + '" stroke-width="3"/>';
    } else {
      s += '<rect x="' + (ix + 12) + '" y="' + (y + 82) + '" width="' + Math.round(iw * 0.5) + '" height="9" rx="4" fill="rgba(242,241,236,.8)"/>';
      s += '<rect x="' + (ix + 12) + '" y="' + (y + 98) + '" width="' + Math.round(iw * 0.34) + '" height="7" rx="3.5" fill="rgba(242,241,236,.4)"/>';
    }
    s += '<rect x="' + ix + '" y="' + (y + 70 + h * 0.26 + 16) + '" width="' + Math.round(iw * 0.46) + '" height="7" rx="3.5" fill="rgba(17,18,20,.55)"/>';
    s += '<rect x="' + ix + '" y="' + (y + 70 + h * 0.26 + 32) + '" width="' + iw + '" height="7" rx="3.5" fill="rgba(17,18,20,.14)"/>';
    s += '<rect x="' + ix + '" y="' + (y + 70 + h * 0.26 + 46) + '" width="' + Math.round(iw * 0.8) + '" height="7" rx="3.5" fill="rgba(17,18,20,.14)"/>';
    s += '<rect x="' + ix + '" y="' + (y + h - 48) + '" width="' + iw + '" height="26" rx="13" fill="' + C.cobalt + '"/>';
    return s;
  }

  function websiteCover(variant) {
    var s = '<rect width="512" height="320" fill="' + C.paper + '"/>' + coverGrid(false);
    if (variant === 2) {
      // mobile view
      s += phoneMock(256, 164, 146, 268, 'cobalt');
      s += '<circle cx="98" cy="104" r="34" fill="none" stroke="' + C.cobalt + '" stroke-width="2.5"/>';
      s += '<circle cx="98" cy="104" r="8" fill="' + C.cobalt + '"/>';
      s += '<rect x="380" y="188" width="74" height="10" rx="5" fill="rgba(17,18,20,.22)"/>';
      s += '<rect x="366" y="206" width="100" height="10" rx="5" fill="rgba(17,18,20,.12)"/>';
    } else if (variant === 1) {
      // editorial / portfolio view
      s += browserMock(38, 52, 380, 222, 'editorial');
      s += '<rect x="396" y="150" width="86" height="122" rx="14" fill="' + C.cobalt + '"/>';
      s += '<rect x="414" y="172" width="50" height="9" rx="4.5" fill="rgba(255,255,255,.85)"/>';
      s += '<rect x="414" y="190" width="34" height="7" rx="3.5" fill="rgba(255,255,255,.5)"/>';
      s += '<rect x="414" y="236" width="50" height="18" rx="9" fill="' + C.white + '"/>';
    } else {
      // storefront / home view
      s += browserMock(52, 46, 408, 234, 'shop');
      s += '<circle cx="430" cy="262" r="26" fill="' + C.cobalt + '"/>';
      s += '<path d="M420 262h20m-8-8 8 8-8 8" fill="none" stroke="' + C.white + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return s;
  }

  function appCover(variant) {
    var s = '<rect width="512" height="320" fill="' + C.ink + '"/>' + coverGrid(true);
    if (variant === 2) {
      s += phoneMock(256, 164, 146, 268, 'ink');
      s += '<rect x="366" y="96" width="96" height="48" rx="12" fill="' + C.paper2 + '"/>';
      s += '<circle cx="386" cy="112" r="6" fill="' + C.cobalt + '"/>';
      s += '<rect x="398" y="108" width="46" height="7" rx="3.5" fill="rgba(17,18,20,.4)"/>';
      s += '<rect x="378" y="128" width="70" height="6" rx="3" fill="rgba(17,18,20,.16)"/>';
      s += '<rect x="52" y="180" width="96" height="48" rx="12" fill="none" stroke="rgba(242,241,236,.28)" stroke-width="1.4"/>';
      s += '<rect x="66" y="196" width="54" height="7" rx="3.5" fill="rgba(242,241,236,.6)"/>';
      s += '<rect x="66" y="210" width="38" height="6" rx="3" fill="rgba(242,241,236,.3)"/>';
    } else if (variant === 1) {
      // detail view
      s += '<rect x="44" y="42" width="424" height="236" rx="18" fill="' + C.paper2 + '"/>';
      s += '<rect x="44" y="42" width="108" height="236" rx="18" fill="' + C.ink2 + '"/>';
      s += '<rect x="60" y="62" width="54" height="10" rx="5" fill="rgba(242,241,236,.8)"/>';
      var rows = 0;
      for (rows = 0; rows < 5; rows++) {
        s += '<rect x="60" y="' + (92 + rows * 26) + '" width="' + (rows === 1 ? 68 : 54) + '" height="8" rx="4" fill="' + (rows === 1 ? C.cobalt : 'rgba(242,241,236,.26)') + '"/>';
      }
      s += '<rect x="176" y="64" width="112" height="14" rx="6" fill="' + C.ink + '"/>';
      s += '<rect x="176" y="94" width="270" height="62" rx="12" fill="rgba(17,18,20,.06)"/>';
      s += '<rect x="190" y="108" width="72" height="9" rx="4.5" fill="rgba(17,18,20,.6)"/>';
      s += '<rect x="190" y="126" width="120" height="8" rx="4" fill="rgba(17,18,20,.18)"/>';
      s += '<rect x="352" y="106" width="76" height="26" rx="13" fill="' + C.cobalt + '"/>';
      var cols = 0;
      for (cols = 0; cols < 4; cols++) {
        s += '<rect x="176" y="' + (172 + cols * 24) + '" width="270" height="14" rx="6" fill="rgba(17,18,20,.06)"/>';
        s += '<rect x="186" y="' + (176 + cols * 24) + '" width="' + (90 + cols * 14) + '" height="6" rx="3" fill="rgba(17,18,20,.3)"/>';
        s += '<circle cx="428" cy="' + (179 + cols * 24) + '" r="3.5" fill="' + (cols === 0 ? C.cobalt : 'rgba(17,18,20,.22)') + '"/>';
      }
    } else {
      // dashboard view
      s += '<rect x="46" y="42" width="420" height="236" rx="18" fill="' + C.paper2 + '"/>';
      s += '<rect x="46" y="42" width="98" height="236" rx="18" fill="' + C.ink2 + '"/>';
      s += '<circle cx="72" cy="68" r="7" fill="' + C.cobalt + '"/>';
      s += '<rect x="86" y="64" width="36" height="8" rx="4" fill="rgba(242,241,236,.8)"/>';
      var r = 0;
      for (r = 0; r < 5; r++) {
        s += '<rect x="64" y="' + (98 + r * 25) + '" width="' + (r === 0 ? 62 : 48) + '" height="8" rx="4" fill="' + (r === 0 ? 'rgba(242,241,236,.8)' : 'rgba(242,241,236,.24)') + '"/>';
      }
      // stat tiles
      var t = 0;
      for (t = 0; t < 3; t++) {
        var tx = 164 + t * 98;
        s += '<rect x="' + tx + '" y="60" width="86" height="48" rx="10" fill="rgba(17,18,20,.055)"/>';
        s += '<rect x="' + (tx + 12) + '" y="72" width="34" height="6" rx="3" fill="rgba(17,18,20,.36)"/>';
        s += '<rect x="' + (tx + 12) + '" y="86" width="48" height="11" rx="5" fill="' + (t === 1 ? C.cobalt : C.ink) + '"/>';
      }
      // chart panel
      s += '<rect x="164" y="120" width="282" height="142" rx="12" fill="rgba(17,18,20,.045)"/>';
      s += '<path d="M182 236 C 214 232 220 204 256 198 C 292 192 300 164 338 166 C 372 168 392 132 430 140 L 430 248 L 182 248 Z" fill="rgba(43,59,255,.12)"/>';
      s += '<path d="M182 236 C 214 232 220 204 256 198 C 292 192 300 164 338 166 C 372 168 392 132 430 140" fill="none" stroke="' + C.cobalt + '" stroke-width="3" stroke-linecap="round"/>';
      s += '<line x1="182" y1="248" x2="430" y2="248" stroke="rgba(17,18,20,.18)" stroke-width="1"/>';
      s += '<circle cx="430" cy="140" r="5" fill="' + C.cobalt + '" stroke="' + C.paper2 + '" stroke-width="2.5"/>';
      s += '<rect x="178" y="132" width="52" height="7" rx="3.5" fill="rgba(17,18,20,.5)"/>';
    }
    return s;
  }

  function autoCover(variant) {
    var s = '<rect width="512" height="320" fill="' + C.paper + '"/>' + coverGrid(false);
    function node(x, y, w, h, kind) {
      var fill = kind === 'cobalt' ? C.cobalt : kind === 'ink' ? C.ink : C.paper2;
      var stroke = kind === 'outline' ? C.ink : 'none';
      var fg = kind === 'outline' ? C.ink : kind === 'ink' || kind === 'cobalt' ? C.white : C.ink;
      var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '"' + (stroke !== 'none' ? ' stroke="' + C.ink + '" stroke-width="1.6"' : '') + '/>';
      o += '<circle cx="' + (x + 20) + '" cy="' + (y + h / 2) + '" r="6" fill="' + fg + '" opacity="' + (kind === 'outline' ? '.85' : '.9') + '"/>';
      o += '<rect x="' + (x + 34) + '" y="' + (y + h / 2 - 9) + '" width="' + Math.round(w * 0.42) + '" height="7" rx="3.5" fill="' + fg + '" opacity=".85"/>';
      o += '<rect x="' + (x + 34) + '" y="' + (y + h / 2 + 3) + '" width="' + Math.round(w * 0.28) + '" height="6" rx="3" fill="' + fg + '" opacity=".4"/>';
      return o;
    }
    if (variant === 2) {
      // chat / assistant view
      s += '<rect x="84" y="48" width="272" height="56" rx="18" fill="' + C.paper2 + '" stroke="' + C.ink + '" stroke-width="1.6"/>';
      s += '<rect x="104" y="66" width="180" height="8" rx="4" fill="rgba(17,18,20,.55)"/>';
      s += '<rect x="104" y="82" width="120" height="7" rx="3.5" fill="rgba(17,18,20,.24)"/>';
      s += '<rect x="156" y="122" width="272" height="70" rx="18" fill="' + C.cobalt + '"/>';
      s += '<circle cx="184" cy="144" r="7" fill="none" stroke="' + C.white + '" stroke-width="2.4"/>';
      s += '<rect x="200" y="140" width="150" height="8" rx="4" fill="rgba(255,255,255,.9)"/>';
      s += '<rect x="182" y="160" width="206" height="7" rx="3.5" fill="rgba(255,255,255,.55)"/>';
      s += '<rect x="182" y="174" width="132" height="7" rx="3.5" fill="rgba(255,255,255,.35)"/>';
      s += '<rect x="84" y="210" width="212" height="54" rx="18" fill="' + C.ink + '"/>';
      s += '<rect x="104" y="228" width="140" height="8" rx="4" fill="rgba(242,241,236,.8)"/>';
      s += '<rect x="104" y="244" width="88" height="7" rx="3.5" fill="rgba(242,241,236,.34)"/>';
      s += '<circle cx="436" cy="248" r="30" fill="' + C.cobalt + '"/>';
      s += '<path d="M424 248h24m-10-10 10 10-10 10" fill="none" stroke="' + C.white + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
      return s;
    }
    var dy = variant === 1 ? 18 : 0;
    // flow view
    s += '<path d="M184 80 C 240 80 232 160 292 160" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>';
    s += '<path d="M352 160 C 410 160 410 80 470 80" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>';
    s += '<path d="M352 160 C 410 160 410 240 470 240" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>';
    s += '<path d="M52 80 C 96 80 96 ' + (240 + dy) + ' 156 ' + (240 + dy) + ' C 216 ' + (240 + dy) + ' 224 190 290 162" fill="none" stroke="' + C.cobalt + '" stroke-width="2.4" stroke-dasharray="1 0"/>';
    s += node(52, 54 + dy, 132, 52, 'ink');
    s += node(156, 212 + dy, 140, 52, 'outline');
    s += node(292, 134 + dy, 122, 52, 'cobalt');
    s += node(370, 54 + dy, 118, 52, 'outline');
    s += node(370, 214 + dy, 118, 52, 'outline');
    s += '<circle cx="270" cy="160" r="5" fill="' + C.cobalt + '"/>';
    s += '<circle cx="142" cy="' + (240 + dy) + '" r="5" fill="' + C.cobalt + '"/>';
    s += '<circle cx="412" cy="160" r="5" fill="' + C.ink + '"/>';
    return s;
  }

  function coverSVG(project, variant) {
    var v = variant || 0;
    var inner =
      project.category === 'applications' ? appCover(v) : project.category === 'automations' ? autoCover(v) : websiteCover(v);
    return (
      '<svg class="cover" viewBox="0 0 512 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' +
      esc((project.placeholder ? 'Placeholder visual for ' : 'Cover visual for ') + project.title) +
      '" focusable="false">' +
      inner +
      '</svg>'
    );
  }

  var revealIO = null;

  /** Inject icons inside dynamically rendered markup. */
  function hydrateIcons(root) {
    $$('svg[data-icon]', root).forEach(function (svg) {
      var name = svg.getAttribute('data-icon');
      if (ICONS[name]) {
        svg.setAttribute('viewBox', ICON_VIEWBOX[name] || '0 0 16 16');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.innerHTML = ICONS[name];
      }
    });
  }

  /** Start observing reveal elements added after page load. */
  function observeReveals(elements) {
    if (!elements || !elements.length) return;
    if (reduceMotion || !('IntersectionObserver' in window) || !revealIO) {
      elements.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    elements.forEach(function (el) { revealIO.observe(el); });
  }

  window.AXIS = {
    icons: ICONS,
    icon: iconSvg,
    waUrl: waUrl,
    coverSVG: coverSVG,
    esc: esc,
    $: $,
    $$: $$,
    clamp: clamp,
    hydrateIcons: hydrateIcons,
    observeReveals: observeReveals,
  };

  /* ---------------------------------------------------------------------
     Fonts gate for entrance animations
     --------------------------------------------------------------------- */
  function fontsReady() {
    html.classList.add('fonts-ready');
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fontsReady).catch(fontsReady);
  } else {
    fontsReady();
  }
  window.setTimeout(fontsReady, 1300);

  /* ---------------------------------------------------------------------
     Inject icons
     --------------------------------------------------------------------- */
  hydrateIcons(document);

  /* ---------------------------------------------------------------------
     Config-driven links and values
     --------------------------------------------------------------------- */
  $$('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waUrl(el.getAttribute('data-wa-text') || ''));
    if (el.tagName === 'A') {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });
  $$('[data-config-whatsapp-display]').forEach(function (el) {
    el.textContent = cfg.whatsappDisplay || '';
  });
  $$('[data-config-email]').forEach(function (el) {
    el.textContent = cfg.email || '';
    if (cfg.emailIsPlaceholder) {
      el.appendChild(document.createTextNode(' '));
      var tag = document.createElement('span');
      tag.className = 'placeholder-tag';
      tag.textContent = 'Placeholder';
      el.appendChild(tag);
    }
  });
  $$('[data-config-email-link]').forEach(function (el) {
    el.setAttribute('href', 'mailto:' + (cfg.email || ''));
  });
  $$('[data-socials]').forEach(function (list) {
    list.innerHTML = (cfg.socials || [])
      .map(function (s) {
        var attrs = s.placeholder
          ? ' data-placeholder-link aria-disabled="true" title="Placeholder social link — add the real URL in assets/js/config.js"'
          : ' target="_blank" rel="noopener noreferrer"';
        return (
          '<li><a href="' + esc(s.url || '#') + '"' + attrs + '>' + esc(s.label) +
          (s.placeholder ? ' <span class="placeholder-tag">Placeholder</span>' : '') +
          '</a></li>'
        );
      })
      .join('');
  });
  $$('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
  $$('[data-placeholder-link]').forEach(function (el) {
    el.setAttribute('aria-disabled', 'true');
    el.setAttribute('title', 'Placeholder link — add the real URL in assets/js/config.js');
    el.addEventListener('click', function (e) {
      e.preventDefault();
    });
  });
  $$('[data-demo-note]').forEach(function (el) {
    if (cfg.showPlaceholderNote === false) el.hidden = true;
  });
  $$('[data-demo-note-text]').forEach(function (el) {
    el.innerHTML =
      '<strong>Still to replace:</strong> the email address and social links below are placeholders. ' +
      'WhatsApp (+91 74087 75410) is live. Update the remaining details in <code>assets/js/config.js</code> before launch.';
  });

  /* ---------------------------------------------------------------------
     Header state on scroll
     --------------------------------------------------------------------- */
  var header = $('.site-header');
  if (header) {
    var onHeaderScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onHeaderScroll();
    window.addEventListener('scroll', onHeaderScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------- */
  var menu = $('#mobile-menu');
  var menuToggle = $('#nav-toggle');
  var menuClose = $('#menu-close');
  var lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.hidden = false;
    window.requestAnimationFrame(function () {
      menu.classList.add('is-open');
    });
    document.body.classList.add('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    var first = $('a, button', menu);
    if (first) first.focus();
  }
  function closeMenu(restoreFocus) {
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    window.setTimeout(function () {
      menu.hidden = true;
    }, 360);
    if (restoreFocus !== false) {
      var target = menuToggle || lastFocus;
      if (target && target.focus) target.focus();
    }
  }
  if (menu && menuToggle) {
    menuToggle.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', function () { closeMenu(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) closeMenu(true);
      if (e.key === 'Tab' && !menu.hidden) {
        var focusables = $$('a[href], button:not([disabled])', menu).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !menu.hidden) closeMenu(false);
    });
  }

  /* ---------------------------------------------------------------------
     Viewport reveals
     --------------------------------------------------------------------- */
  $$('[data-stagger]').forEach(function (group) {
    var step = parseFloat(group.getAttribute('data-stagger')) || 100;
    var base = parseFloat(group.getAttribute('data-stagger-base')) || 0;
    $$('[data-reveal]', group).forEach(function (el, i) {
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', base + i * step + 'ms');
    });
  });
  var revealEls = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------------------------------------------------------------------
     Scroll-linked word reveal (manifesto)
     --------------------------------------------------------------------- */
  var wordBlocks = $$('[data-words]');
  wordBlocks.forEach(function (block) {
    var words = block.textContent.trim().split(/\s+/);
    block.innerHTML = words
      .map(function (w) {
        return '<span class="word">' + esc(w) + '</span>';
      })
      .join(' ');
  });
  function updateWords() {
    wordBlocks.forEach(function (block) {
      var words = $$('.word', block);
      if (reduceMotion) {
        words.forEach(function (w) { w.style.opacity = ''; });
        return;
      }
      var rect = block.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var start = vh * 0.82;
      var span = rect.height + vh * 0.42;
      var progress = clamp((start - rect.top) / span, 0, 1);
      var n = words.length;
      var soft = 3;
      for (var i = 0; i < n; i++) {
        var t = clamp((progress * (n + soft) - i) / soft, 0, 1);
        words[i].style.opacity = (0.2 + 0.8 * t).toFixed(3);
      }
    });
  }

  /* ---------------------------------------------------------------------
     Process progress
     --------------------------------------------------------------------- */
  var processTrack = $('[data-process]');
  var processSteps = processTrack ? $$('.process-step', processTrack) : [];
  function updateProcess() {
    if (!processTrack || !processSteps.length) return;
    if (reduceMotion) {
      processTrack.style.setProperty('--progress', '1');
      processSteps.forEach(function (s) { s.classList.add('is-active'); });
      return;
    }
    var vh = window.innerHeight || 800;
    var active = 0;
    processSteps.forEach(function (step, i) {
      var r = step.getBoundingClientRect();
      var isOn = r.top < vh * 0.74;
      step.classList.toggle('is-active', isOn);
      if (isOn) active = i + 1;
    });
    processTrack.style.setProperty('--progress', String(active / processSteps.length));
  }

  /* ---------------------------------------------------------------------
     Axis plot pointer crosshair
     --------------------------------------------------------------------- */
  $$('[data-plot]').forEach(function (plot) {
    var svg = $('.plot__svg', plot);
    var cross = $('.plot__cross', plot);
    var coords = $('.plot__coords', plot);
    if (!svg || !cross) return;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || reduceMotion) return;
    var bounds = { x0: 56, x1: 512, y0: 44, y1: 430 };
    svg.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect();
      var sx = ((e.clientX - r.left) / r.width) * 560;
      var sy = ((e.clientY - r.top) / r.height) * 480;
      var px = clamp(sx, bounds.x0, bounds.x1);
      var py = clamp(sy, bounds.y0, bounds.y1);
      cross.setAttribute('transform', 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')');
      plot.classList.add('is-live');
      if (coords) {
        var nx = ((px - bounds.x0) / (bounds.x1 - bounds.x0)).toFixed(2);
        var ny = ((bounds.y1 - py) / (bounds.y1 - bounds.y0)).toFixed(2);
        coords.textContent = 'X ' + nx + ' / Y ' + ny;
      }
    });
    svg.addEventListener('pointerleave', function () {
      plot.classList.remove('is-live');
      if (coords) coords.textContent = 'X 0.00 / Y 0.00';
    });
  });

  /* ---------------------------------------------------------------------
     Single rAF-throttled scroll loop for all scroll-linked effects
     --------------------------------------------------------------------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateWords();
      updateProcess();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateWords();
  updateProcess();
})();
