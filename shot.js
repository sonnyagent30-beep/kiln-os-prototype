const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0,120)));
  p.on('console', m => { if (m.type()==='error') errs.push(m.text().slice(0,120)); });
  const U = 'http://localhost:3121/kiln-os-prototype';
  for (const [r, n] of [['/', 'ov'], ['/production','prod'], ['/sales','sales'], ['/stock','stock'], ['/delivery','del'], ['/people','ppl'], ['/about','about']]) {
    const res = await p.goto(U + r, { waitUntil: 'networkidle' });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `/root/.hermes/cache/scratch/kiln-${n}.png` });
    console.log(r, res.status());
  }
  console.log('errors:', errs.length ? errs.slice(0,4) : 'none');
  await b.close();
})();
