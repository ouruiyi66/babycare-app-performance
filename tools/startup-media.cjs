// Collect the URLs used by the published build, including small frames in large animations.
const fs = require('node:fs');
const crypto = require('node:crypto');
module.exports = function buildStartupMedia(map, compiled) {
  const assets = new Map();
  function include(name) {
    const [path, query] = name.split('?');
    const file = map[path] || path;
    const url = file + (query ? '?' + query : '');
    if (assets.has(url)) return;
    const data = fs.readFileSync(file);
    const revision = crypto.createHash('sha256').update(data).digest('hex').slice(0,14);
    assets.set(url, [url, data.length, revision]);
  }
  const priority = [
    'seat-layer-detail.webp', 'seat-layer-front.webp', 'cat-new-main.png',
    '91b8e.png', 'bfdce.webp', '8e289.webp', 'scene-bg-source.png',
    'scene-glass-center.webp', 'scene-glass-left.webp', 'scene-glass-right.webp',
    'cat-idle-look-mobile-v3.webp', 'cat-pet-smile-mobile-v3.webp', 'cat-motion-idle-smooth-v2.webp',
    'cat-welcome-wave-24fps.webp', 'cat-welcome-transparent.webp', 'cat-upgrade-transparent.lossless.webp',
    'seat-safety-buckle.gif', 'seat-tilt-entry.webp?v=continuous-turn'
  ];
  priority.forEach(name => include('assets/' + name));
  include('onboarding/assets/intro-animation.webp');
  Object.keys(map).filter(key => key.startsWith('assets/seat-tilt-recline/')).forEach(include);
  const paths = compiled.matchAll(/(?<![\w./-])(?:assets\/)?([\w./-]+\.(?:png|webp|gif|jpe?g)(?:\?[\w=-]+)?)(?![\w.-])/gi);
  for (const [,relative] of paths) {
    const name = 'assets/' + relative;
    const file = name.split('?')[0];
    if (relative.includes('..') || !fs.existsSync(file) || !fs.statSync(file).isFile()) continue;
    if (fs.statSync(file).size >= 65536 || file.endsWith('.gif')) include(name);
  }
  return Array.from(assets.values());
};
