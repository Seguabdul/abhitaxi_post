// Usage: node reel/make_reel.js <config.json> <out.mp4>
// Renders reel/reel.html (1080x1920, 15s, 30fps) with original background music (reel/music.py).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [cfgPath, out] = process.argv.slice(2);
const DUR = 15, FPS = 30, N = DUR * FPS;
(async () => {
  const cfg = cfgPath ? JSON.parse(fs.readFileSync(cfgPath, 'utf8')) : null;
  const dir = fs.mkdtempSync('/tmp/reel-');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  if (cfg) await page.addInitScript(c => { window.CFG = c; }, cfg);
  await page.goto('file://' + path.resolve(__dirname, 'reel.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  for (let f = 0; f < N; f++) {
    const t = f * 1000 / FPS;
    await page.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), t);
    await page.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  await browser.close();
  execFileSync('python3', [path.join(__dirname, 'music.py'), `${dir}/music.wav`, String(DUR)]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${dir}/f%04d.jpg`, '-i', `${dir}/music.wav`,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart', out]);
  fs.rmSync(dir, { recursive: true });
  console.log('done', out);
})();
