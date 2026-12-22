/* Shared Tsagaan Sar artwork for the sample invitation pages. */
(function (global) {
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  /* Continuous n=3 ulzii path, same construction as a classic endless knot. */
  var ULZII = 'M40 20L40 140A20 20 0 1 1 20 120L140 120A20 20 0 0 0 140 80L20 80A20 20 0 0 1 20 40L140 40A20 20 0 1 0 120 20L120 140A20 20 0 0 1 80 140L80 20A20 20 0 0 0 40 20Z';

  function ulzii(opts) {
    opts = opts || {};
    var size = Number(opts.size) > 0 ? Number(opts.size) : 120;
    var bg = esc(opts.bg || '#7c0f16');
    var color = esc(opts.color || '#f0d38a');
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="-19 -19 198 198" aria-hidden="true">' +
        '<rect x="-19" y="-19" width="198" height="198" rx="28" fill="' + bg + '"/>' +
        '<path d="' + ULZII + '" fill="none" stroke="' + color + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  global.TSArt = { ulzii: ulzii };
})(window);
