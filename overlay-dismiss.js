const node = id => `[data-node-id="${id}"]`;
const musicShade = '.monitor-scroll [class~="bg-[#00000080]"]';
const musicPanel = '[data-name="浮层面板"]';
const sidebar = ['.assistant-sidebar-dim', '.assistant-sidebar-panel', 'assistant-07'];
const profileSheet = (id, page) => [node(id), null, page];
const routes = {
  'monitor-sleep-confirm': [node('19:13579'), node('19:13580'), 'monitor-detail'],
  'monitor-record-confirm': [node('105:78214'), node('105:78216'), 'monitor-detail'],
  'monitor-privacy-select': [node('1:6970'), node('1:6971'), 'monitor-detail'],
  'monitor-album-date': [node('100:70683'), node('31:41606'), 'monitor-album'],
  'monitor-report-info': [node('25:23405'), node('97:60377'), 'monitor-report'],
  'monitor-event-date': [node('97:53482'), node('97:53483'), 'monitor-events', 'monitor-events-collapsed'],
  'monitor-event-filter': [node('97:53742'), node('97:54124'), 'monitor-events', 'monitor-events-collapsed'],
  'monitor-event-more': [null, node('97:58590'), 'monitor-events'],
  'monitor-control': [node('97:43270'), node('97:43219'), 'monitor-detail'],
  'monitor-music': [musicShade, musicPanel, 'monitor-detail'],
  'monitor-music-playing': [musicShade, musicPanel, 'monitor-detail'],
  'monitor-music-single': [musicShade, musicPanel, 'monitor-detail'],
  'monitor-music-timer': [musicShade, musicPanel, 'monitor-detail'],
  'monitor-music-timed': [musicShade, musicPanel, 'monitor-detail'],
  'monitor-music-timer-options': [node('99:66860'), node('99:66861'), 'monitor-music-timer',
    'monitor-music', 'monitor-music-playing', 'monitor-music-single', 'monitor-music-timed'],
  'monitor-guide-1': [node('91:28769'), node('91:28771'), 'monitor-events'],
  'monitor-guide-2': [node('91:28834'), node('97:52683'), 'monitor-events'],
  'monitor-guide-3': [node('91:28985'), node('91:28987'), 'monitor-events'],
  'monitor-guide-4': [node('91:28916'), node('91:28918'), 'monitor-events'],
  'scene-condition-sheet': [node('94:28736'), node('94:28737'), 'scene-named',
    'scene-condition', 'scene-confirm', 'scene-detail', 'scene-template'],
  'scene-action-sheet': ['.channel-dim', node('94:28851'), 'scene-condition',
    'scene-named', 'scene-confirm', 'scene-detail', 'scene-template'],
  'scene-add-menu': [null, '.channel-add-panel', 'scenes', 'scene-template-home',
    'scene-created-home', 'scene-saved-home', 'scene-experienced'],
  'seat-buckle-alert': ['.seat-dim', '.seat-dialog', 'seat-detail'],
  'seat-leg-alert': ['.seat-dim', '.seat-dialog', 'seat-detail'],
  'seat-welcome-prompt': [node('52:23664'), node('52:23665'), 'seat-welcome'],
  'assistant-09': [node('152:61283'), node('152:61284'), 'assistant-08'],
  'assistant-10': [node('152:61648'), node('152:61652'), 'assistant-08'],
  'assistant-14': [node('131:40945'), node('131:40946'), 'assistant-13'],
  'assistant-15': [node('131:41164'), node('131:41165'), 'assistant-13'],
  'assistant-19': sidebar,
  'assistant-20': [null, node('131:41810'), 'assistant-19'],
  'assistant-21': [node('131:42015'), node('131:42016'), 'assistant-20'],
  'assistant-22': sidebar,
  'cat-upgrade': ['.detail-modal-dim', '.detail-modal-panel', 'cat-entry'],
  'cat-calendar': ['.detail-modal-dim', '.detail-modal-panel', 'cat-pet'],
  'cat-personality': ['.detail-modal-dim', '.detail-modal-panel', 'cat-growth'],
  'cat-share': ['.detail-modal-dim', '.detail-modal-panel', 'cat-growth'],
  'profile-63209': profileSheet('169:63219', 'profile-63201'),
  'profile-63229': profileSheet('169:63239', 'profile-63201'),
  'profile-63249': [...profileSheet('169:63259', 'profile-63201'), 'ai'],
  'profile-63261': [...profileSheet('169:63271', 'profile-63201'), 'ai'],
  'profile-63372': [...profileSheet('169:63386', 'profile-63331'), 'profile-63344'],
  'profile-63399': [...profileSheet('169:63413', 'profile-63331'), 'profile-63344'],
  'profile-63431': [...profileSheet('169:63445', 'profile-63331'), 'profile-63344'],
  'profile-63463': profileSheet('169:63477', 'profile-63359'),
  'profile-63906': profileSheet('169:63942', 'profile-63707'),
  'profile-63961': profileSheet('169:63997', 'profile-63707'),
  'profile-63863': profileSheet('169:63904', 'profile-63822'),
  'profile-63295': profileSheet('169:63307', 'profile-63283'),
};

const entryMotion = new Set([
  'monitor-sleep-confirm', 'monitor-record-confirm', 'monitor-privacy-select', 'monitor-album-date',
  'monitor-report-info', 'monitor-event-date', 'monitor-event-filter', 'monitor-control',
  'scene-condition-sheet', 'scene-action-sheet', 'seat-buckle-alert', 'seat-leg-alert',
  'seat-welcome-prompt', 'assistant-09', 'assistant-21',
]);
const centered = new Set(['monitor-sleep-confirm', 'monitor-record-confirm',
  'seat-buckle-alert', 'seat-leg-alert', 'seat-welcome-prompt', 'assistant-21']);
const inline = [
  ['.first-device-guide', null, '.first-device-guide-content', guide => guide.querySelector('button').click()],
  ['.cat-head-guide', null, '.cat-head-guide-content, .cat-head-guide-skip', guide => guide.dismissGuide()],
  ['.scene-period-wheel', '.scene-period-wheel-shade', '.scene-time-sheet'],
  ['.scene-device-music', '.scene-device-music-shade', '.scene-device-music-sheet'],
  ['.monitor-timer-dialog', node('99:66860'), node('99:66861')],
  ['.scene-custom-overlay', '.scene-custom-shade', '.scene-custom-sheet'],
  ['.scene-time-overlay', '.scene-time-shade', '.scene-time-sheet'],
  ['.scene-period-overlay', '.scene-period-shade', '.scene-period-sheet'],
  ['.scene-delay-overlay', '.scene-time-shade', '.scene-delay-sheet'],
  ['.channel-delete-dialog', '.channel-delete-shade', '.channel-delete-panel'],
  ['.scene-inline-menu', null, '.channel-add-panel', menu => menu.remove()],
];

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible = element => !element.closest('[hidden], [inert], [aria-hidden="true"]') &&
  element.getClientRects().length && getComputedStyle(element).visibility === 'visible';

export function hasOverlayMotion(route) { return Object.hasOwn(routes, route); }

export function overlayReturnRoutes(route, sidebarOrigin) {
  const definition = routes[route];
  return definition === sidebar ? [sidebarOrigin] : definition.slice(2);
}

function routeLayers(page) {
  const [shadeSelector, panelSelector] = routes[page.id];
  const shade = shadeSelector ? page.querySelector(shadeSelector) : null;
  // Each Figma profile sheet follows its dimmer inside the frame.
  const panel = page.id.startsWith('profile-') ? shade?.nextElementSibling : page.querySelector(panelSelector);
  return {shade, panel};
}

export function animateOverlayEntry(page, route) {
  if (!entryMotion.has(route) || reduceMotion()) return;
  const {shade, panel} = routeLayers(page);
  if (route === 'monitor-privacy-select') {
    const options = {duration:320, easing:'cubic-bezier(.2,.8,.25,1)'};
    if (shade) shade.animate([{opacity:0}, {opacity:getComputedStyle(shade).opacity}], options);
    panel?.animate([{translate:'0 100%'}, {translate:'0 0'}], options);
    return;
  }
  const options = {duration:250, easing:'cubic-bezier(.2,.7,.25,1)'};
  shade?.animate([{opacity:0}, {opacity:1}], options);
  panel?.animate(centered.has(route) ? [{opacity:0, scale:'.97'}, {opacity:1, scale:'1'}] :
    [{translate:'0 28px', opacity:0}, {translate:'0 0', opacity:1}], options);
}

export function animateOverlayDismiss(shade, panel, finish) {
  if (reduceMotion()) { finish(); return; }
  const options = {duration:220, easing:'cubic-bezier(.4,0,1,1)', fill:'forwards'};
  const shadeStyle = shade && getComputedStyle(shade);
  const panelStyle = panel && getComputedStyle(panel);
  const animations = [];
  if (shade) animations.push(shade.animate([{opacity:shadeStyle.opacity}, {opacity:0}], options));
  const transform = panelStyle?.transform === 'none' ? '' : panelStyle?.transform;
  if (panel) animations.push(panel.animate([
    {transform:transform || 'none', opacity:panelStyle.opacity},
    {transform:`${transform} translateY(48px)`.trim(), opacity:0},
  ], options));
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    finish();
    requestAnimationFrame(() => animations.forEach(animation => animation.cancel()));
  });
}

function inPanel(event, panel) {
  if (!panel) return false;
  if (panel.contains(event.target)) return true;
  if (!event.detail) return false;
  const {left, right, top, bottom} = panel.getBoundingClientRect();
  return event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom;
}

function isRoutePanelClick(event, page, panel) {
  if (event.target.closest('.scene-device-picker:not([hidden])')) return true;
  // The cat artwork uses full-canvas wrappers with positioned children.
  if (['cat-upgrade', 'cat-personality', 'cat-share'].includes(page.id)) {
    return (panel?.contains(event.target) && event.target !== panel) ||
      event.target.closest('.personality-close');
  }
  // The events header is above these partial dimmers, and still exposes the filter/date buttons.
  if (['monitor-event-date', 'monitor-event-filter'].includes(page.id) &&
      ['选择日期','筛选动态','收起筛选','收起日期选择'].includes(
        event.target.closest('[data-hotspot]')?.getAttribute('aria-label'))) return true;
  if (page.id.startsWith('monitor-guide-') && event.target.closest('[aria-label="跳过引导"]')) return true;
  return inPanel(event, panel);
}

export function mountOverlayDismiss(returnToPage) {
  const phone = document.querySelector('#phone');
  let closingLayer;
  phone.addEventListener('click', event => {
    const page = [...phone.querySelectorAll(':scope > .screen[id]:not([hidden]):not([inert])')].at(-1);
    const stop = () => { event.preventDefault(); event.stopImmediatePropagation(); };
    if (!page) return;
    if (page.hasAttribute('data-overlay-closing') || (closingLayer?.isConnected && visible(closingLayer))) {
      stop();
      return;
    }

    for (const [selector, shadeSelector, panelSelector, dismiss] of inline) {
      const scope = selector === '.first-device-guide' ? phone : page;
      const layer = [...scope.querySelectorAll(selector)].find(visible);
      if (!layer) continue;
      const panels = [...layer.querySelectorAll(panelSelector)];
      if (panels.some(panel => panel.contains(event.target))) return;
      stop();
      closingLayer = layer;
      animateOverlayDismiss(shadeSelector ? layer.querySelector(shadeSelector) : layer, panels[0], () => {
        closingLayer = null;
        if (dismiss) dismiss(layer);
        else layer.hidden = true;
      });
      return;
    }
    if (!hasOverlayMotion(page.id)) return;
    const {shade, panel} = routeLayers(page);
    if (!panel || (!event.target.closest('[data-overlay-dismiss]') && isRoutePanelClick(event, page, panel))) return;
    stop();
    page.dataset.overlayClosing = '';
    const hash = location.hash;
    animateOverlayDismiss(shade, panel, () => {
      if (!page.hidden && location.hash === hash) returnToPage(page.id);
      else delete page.dataset.overlayClosing;
    });
  }, true);
}
