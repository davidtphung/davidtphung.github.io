// Runs before the first paint, so a dark room never flashes white.
try { const t = localStorage.getItem('jukebox:theme'); if (t) document.documentElement.dataset.theme = t; } catch { /* private window */ }
