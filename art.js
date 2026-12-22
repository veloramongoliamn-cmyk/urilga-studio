/* Shared Tsagaan Sar artwork for the sample invitation pages. */
(function (global) {
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  function ulzii(opts) {
    opts = opts || {};
    var size = Number(opts.size) > 0 ? Number(opts.size) : 120;
    var bg = esc(opts.bg || '#7c0f16');
    var color = esc(opts.color || '#f0d38a');
    var sw = 5.2;
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 120 120" aria-hidden="true">' +
        '<rect width="120" height="120" rx="22" fill="' + bg + '"/>' +
        '<g fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M38 22h44c8 0 14 6 14 14v8"/>' +
          '<path d="M82 98H38c-8 0-14-6-14-14v-8"/>' +
          '<path d="M22 38v44c0 8 6 14 14 14h8"/>' +
          '<path d="M98 82V38c0-8-6-14-14-14h-8"/>' +
          '<path d="M38 22c0 16 10 22 22 22s22-6 22-22"/>' +
          '<path d="M38 98c0-16 10-22 22-22s22 6 22 22"/>' +
          '<path d="M22 38c16 0 22 10 22 22s-6 22-22 22"/>' +
          '<path d="M98 38c-16 0-22 10-22 22s6 22 22 22"/>' +
          '<rect x="42" y="42" width="36" height="36" rx="4"/>' +
          '<path d="M42 60h36M60 42v36"/>' +
        '</g>' +
      '</svg>'
    );
  }

  global.TSArt = { ulzii: ulzii };
})(window);
