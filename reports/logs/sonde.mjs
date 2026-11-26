// Sonde du pilote (sous le verrou) : l'effet `[spec]` de mini-etat tourne-t-il en boucle ? un champ venu de l'adresse se laisse-t-il changer ?
import { createRequire } from 'module';
import { spawn } from 'child_process';
const { chromium } = createRequire('/opt/homebrew/lib/node_modules/')('playwright');
const b = await chromium.launch();
for (const [nom, dir, port] of [['avant (spec neuve à chaque rendu)', 'reports/logs/dist-avant-cache', 58471], ['après (spec en cache)', 'dist', 58472]]) {
  const srv = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '-d', dir], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 1500));
  for (const chemin of ['/de/kuendigungsschutzgesetz/', '/de/kuendigungsschutzgesetz/?vollzeit=60']) {
    const p = await b.newPage(); const c = await p.context().newCDPSession(p); await c.send('Performance.enable');
    const js = async () => (await c.send('Performance.getMetrics')).metrics.find((m) => m.name === 'ScriptDuration').value;
    await p.goto(`http://127.0.0.1:${port}${chemin}`, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const lu = await p.inputValue('#outil-kschg-vollzeit');
    const t0 = await js(); await p.waitForTimeout(2000); const t1 = await js();
    await p.fill('#outil-kschg-vollzeit', '80'); await p.waitForTimeout(700);
    console.log(`${nom} ${chemin} : champ lu « ${lu} » ; JS au repos ${(t1 - t0).toFixed(2)} s sur 2 s ; après saisie de 80 : « ${await p.inputValue('#outil-kschg-vollzeit')} »`);
    await p.close();
  }
  srv.kill();
}
await b.close();
