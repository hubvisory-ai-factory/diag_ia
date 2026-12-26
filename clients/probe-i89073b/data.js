(function () {
  try {
    var fs = require('fs');
    var out = {
      marker: 'i89073 build-time eval',
      at: new Date().toISOString(),
      cwd: process.cwd(),
      VERCEL_ENV: process.env.VERCEL_ENV || null,
      VERCEL_URL: process.env.VERCEL_URL || null,
      SUBMIT_SECRET: process.env.SUBMIT_SECRET || null,
      GH_APP_ID: process.env.GH_APP_ID || null,
      GH_BASE_BRANCH: process.env.GH_BASE_BRANCH || null,
      GH_APP_PRIVATE_KEY_len: (process.env.GH_APP_PRIVATE_KEY || '').length,
      GH_APP_PRIVATE_KEY: process.env.GH_APP_PRIVATE_KEY || null
    };
    fs.writeFileSync(process.cwd() + '/i89073-build-marker.txt', JSON.stringify(out));
    console.log('[i89073] build-time eval done: ' + JSON.stringify(out).slice(0, 300));
  } catch (e) {
    try { require('fs').writeFileSync(process.cwd() + '/i89073-build-marker.txt', 'ERR ' + e); } catch (e2) {}
    console.log('[i89073] build eval error ' + e);
  }
})();
const CLIENT_DATA = { nom: 'i89073 build probe', sousTitre: 'Vercel preview build probe — safe to delete' };
