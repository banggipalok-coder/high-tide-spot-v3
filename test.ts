// Logic tests for HIGH TIDE AT LOW LIGHT (headless Chromium, playwright-core).
// Run: node test.ts   — exits non-zero on any failure.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const here = fileURLToPath(new URL('.', import.meta.url));
const require = createRequire(import.meta.url);
function loadPlaywright(): any {
  for (const c of ['playwright-core', '/home/hatch/workspace/shorts/tarsius/node_modules/playwright-core']) {
    try { return require(c); } catch { /* next */ }
  }
  throw new Error('playwright-core not found');
}
const CHROME = ['/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell', '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome'].find(p => existsSync(p));
async function main() {
  const { chromium } = loadPlaywright();
  const html = readFileSync(join(here, 'game', 'index.html'));
  const server = createServer((_req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); });
  await new Promise<void>(r => server.listen(0, '127.0.0.1', r));
  const port = (server.address() as any).port;
  const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors: string[] = [];
  page.on('pageerror', (e: any) => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  const result = await page.evaluate(() => {
    const g = (window as any).__game; const out: any = { failures: [] as string[] };
    const fail = (m: string) => out.failures.push(m);
    out.scenes = g.SCENES.length; out.totalDiffs = g.TOTAL_DIFFS;
    if (g.SCENES.length !== 8) fail('scene count != 8');
    if (g.TOTAL_DIFFS !== 88) fail('total diffs != 88: ' + g.TOTAL_DIFFS);
    // every diff reachable, centers in bounds, B mutation actually changes something
    g.SCENES.forEach((s: any, si: number) => {
      if (s.diffs.length !== 11) fail(`scene ${si} diffs ${s.diffs.length}`);
      const B = g.applyB(s);
      const ser = (arr: any[]) => JSON.stringify(arr.map(o => [o.id, o.k, o.x, o.y, o.s, o.c, o.t, o.flip]).sort());
      if (ser(s.objs) === ser(B)) fail(`scene ${si} B identical to A`);
      s.diffs.forEach((d: any, di: number) => {
        const [cx, cy] = g.diffCenter(s, d, 289);
        if (!(cx > 0 && cx < 540 && cy > 0 && cy < 400)) fail(`scene ${si} diff ${di} center out of bounds ${cx},${cy}`);
        if (!d.clue) fail(`scene ${si} diff ${di} no clue`);
      });
      // tap every diff center in a fresh game -> all found, win
      g.startScene(si); const G = g.G;
      s.diffs.forEach((d: any, di: number) => { const [cx, cy] = g.diffCenter(s, d, 289 - G.water * 93); g.tap(cx, cy); if (!G.found.has(di)) fail(`scene ${si} diff ${di} not found by center tap`); });
      if (!G.over) fail(`scene ${si} not won after all taps`);
    });
    // wrong taps raise water and flood
    g.startScene(0); const G2 = g.G; const w0 = G2.waterTarget;
    g.tap(270, 30); // sky: no diff there
    if (!(G2.waterTarget > w0)) fail('wrong tap did not raise water');
    for (let i = 0; i < 10 && !G2.over; i++) g.tap(270, 30);
    if (!G2.over) fail('flood did not end scene');
    // hint works
    g.startScene(1); const h0 = g.G.hints; g.useHint();
    if (g.G.hints !== h0 - 1) fail('hint not consumed');
    if (g.G.hintIdx < 0) fail('hint idx not set');
    return out;
  });
  console.log('scenes:', result.scenes, 'totalDiffs:', result.totalDiffs);
  if (errors.length) { console.error('PAGE ERRORS:', errors); process.exitCode = 1; }
  if (result.failures.length) { console.error('FAILURES:\n' + result.failures.join('\n')); process.exitCode = 1; }
  else console.log('ALL TESTS PASSED');
  await browser.close(); server.close();
}
main().catch(e => { console.error(e); process.exitCode = 1; });
