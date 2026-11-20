// Record misses as "404:/path" so broken links show up in GoatCounter.
// Must load before count.v4.js.
window.goatcounter = { path: function (p) { return "404:" + p; } };
