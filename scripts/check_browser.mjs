// Smoke-test actual generated pages in the Chrome installed on the CI runner.
// No package installation, external test service or deployment is needed.
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const origin = process.argv[2] || 'http://127.0.0.1:8000';
const output = process.argv[3] || 'browser-preview';
const profile = await mkdtemp(join(tmpdir(), 'portfolio-browser-'));
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome', [
  '--headless', '--no-sandbox', '--disable-dev-shm-usage',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
], { stdio: 'ignore' });
let socket;
try {
  let port;
  for (let i = 0; i < 80; i++) {
    try { port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]; break; }
    catch { await delay(150); }
  }
  if (!port) throw new Error('Chrome DevTools did not start');
  const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let sequence = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const msg = JSON.parse(event.data);
    if (!msg.id || !pending.has(msg.id)) return;
    const { resolve, reject, timer } = pending.get(msg.id);
    pending.delete(msg.id);
    clearTimeout(timer);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  });
  function call(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error('Timed out: ' + method)); }, 15000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  const evaluate = async expression => {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error('Browser evaluation failed: ' + result.exceptionDetails.text);
    return result.result.value;
  };
  async function navigate(path) {
    await call('Page.navigate', { url: origin + path });
    for (let i = 0; i < 80; i++) {
      await delay(100);
      if (await evaluate(`document.readyState !== 'loading' && (!document.querySelector('.hero-visual img') || document.querySelector('.hero-visual img').complete) && document.getElementById('themeToggle')?.hidden === false && location.href === ` + JSON.stringify(origin + path))) return;
    }
    throw new Error('Failed to load ' + path);
  }
  async function screenshot(name) {
    await evaluate('Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 1000))]).then(() => true)');
    const result = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(join(output, name + '.png'), Buffer.from(result.data, 'base64'));
  }
  await mkdir(output, { recursive: true });
  await call('Page.enable');
  await call('Page.bringToFront');
  await call('Emulation.setFocusEmulationEnabled', { enabled: true });
  await call('Runtime.enable');
  await call('Network.enable');
  const routes = ['/', '/projects/', '/cv.html', '/blog.html', '/contact.html', '/404.html'];
  await navigate('/blog.html');
  const article = await evaluate("document.querySelector('main article h2 a')?.pathname || null");
  if (article) routes.push(article);
  for (const width of [1440, 390, 320]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
    for (const route of routes) {
      await navigate(route);
      const result = await evaluate(`(() => ({ width: document.documentElement.clientWidth, actual: document.documentElement.scrollWidth, heading: !!document.querySelector('main h1'), links: [...document.querySelectorAll('.nav-list a')].every(a => a.getBoundingClientRect().width > 0), image: !document.querySelector('.hero-visual img') || document.querySelector('.hero-visual img').naturalWidth > 0 }))()`);
      if (result.actual > result.width + 1 || !result.heading || !result.links || !result.image) throw new Error(`${width}px ${route}: ${JSON.stringify(result)}`);
      console.log(`PASS ${width}px ${route}`);
      if (route === '/' && width !== 320) {
        await screenshot('home-' + width + '-light');
        if (width === 1440) {
          for (const section of ['projects', 'homelab', 'about', 'certifications', 'testimonials']) {
            await evaluate(`document.getElementById('${section}').scrollIntoView({block: 'start'}); true`);
            await screenshot('home-section-' + section);
          }
        }
      }
      if (route === '/cv.html' && width === 1440) await screenshot('cv-desktop');
      if (route === '/projects/' && width === 1440) await screenshot('projects-desktop');
    }
  }
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await navigate('/');
  const skip = await evaluate(`(async () => {
    const link = document.querySelector('.skip-link');
    const initial = link.getBoundingClientRect().bottom;
    link.focus({preventScroll: true});
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const rect = link.getBoundingClientRect();
    const result = { hidden: initial <= 0, visible: rect.top >= 0 && rect.bottom <= innerHeight, focused: document.activeElement === link, documentFocused: document.hasFocus(), matchesFocus: link.matches(':focus'), initial, top: rect.top, bottom: rect.bottom };
    link.blur();
    return result;
  })()`);
  if (!skip.hidden || !skip.visible || !skip.focused) throw new Error('Skip link visibility did not behave as expected: ' + JSON.stringify(skip));
  console.log('PASS skip link visibility and focus');
  const theme = await evaluate(`(() => { const button = document.getElementById('themeToggle'); button.click(); return [document.documentElement.dataset.theme, button.getAttribute('aria-pressed'), localStorage.getItem('theme')]; })()`);
  if (theme.join(',') !== 'dark,true,dark') throw new Error('Theme toggle did not select dark mode');
  await navigate('/projects/');
  if (await evaluate('document.documentElement.dataset.theme') !== 'dark') throw new Error('Theme did not persist across pages');
  await navigate('/');
  await screenshot('home-1440-dark');
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 1, mobile: false });
  await screenshot('home-390-dark');
  console.log('PASS theme toggle and persistence');
} finally {
  socket?.close();
  chrome.kill();
  await delay(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
