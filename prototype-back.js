const historyKey = 'babycareNavigation';
const temporaryRoutes = new Set([
  'connecting', 'assistant-02', 'assistant-04', 'assistant-05',
  'monitor-capture', 'monitor-record-saved', 'monitor-event-saved', 'monitor-album-saved',
  'monitor-album-downloading', 'monitor-album-downloaded', 'seat-marking', 'seat-marked',
  'scene-template-toast', 'scene-create-toast', 'scene-save-toast', 'scene-run-toast',
]);
const catDiaryParents = ['cat-detail', 'cat-entry', 'cat-end'];
const sceneCreationRoutes = new Set(['scene-create', 'scene-named', 'scene-condition', 'scene-confirm']);
const sceneHomeParents = ['scenes', 'scene-template-home', 'scene-created-home', 'scene-saved-home',
  'scene-experienced', 'scenes-empty'];
// These pages can be reached through a different tab, dialog, or completion screen.
// Back returns to the nearest valid parent, with the first entry as the deep-link fallback.
const backParents = {
  'cat-detail': ['dashboard', 'profile-63523'],
  'cat-preview': ['profile-63523'],
  'cat-diary': catDiaryParents,
  'cat-pet': catDiaryParents,
  'cat-history': catDiaryParents,
  'profile-63331': ['profile'],
  'profile-63344': ['profile'],
  'profile-63359': ['profile'],
  'profile-63479': ['profile-63359'],
  'seat-vent': ['seat-detail'],
  'seat-vent-on': ['seat-detail'],
  'seat-heat': ['seat-detail'],
  'seat-heat-on': ['seat-detail'],
  'seat-welcome-set': ['seat-detail'],
  'seat-detail': ['dashboard'],
  'profile-63201': ['profile'],
  'profile-63273': ['profile'],
  'profile-63283': ['profile-63273', 'profile-63201'],
  'monitor-events': ['monitor-detail'],
  'monitor-events-collapsed': ['monitor-detail'],
  'monitor-detail': ['dashboard'],
  'monitor-sleep': ['dashboard'],
  'monitor-event-date': ['monitor-events', 'monitor-events-collapsed'],
  'monitor-event-filter': ['monitor-events', 'monitor-events-collapsed'],
};
const parentByRoute = {
  prepare: 'home', scan: 'prepare', found: 'scan', connecting: 'found',
  family: 'found', name: 'family', welcome: 'name',
  'scene-add-menu': 'scenes', 'scene-template': 'scene-recommend',
  'scene-condition-sheet': 'scene-named',
  'scene-action-sheet': 'scene-named', 'scene-time': 'scene-condition-sheet',
  'scene-devices': 'scene-condition-sheet', 'scene-state-selected': 'scene-devices',
  'scene-device-state': 'scene-devices', 'scene-notification': 'scene-action-sheet',
  'scene-notification-filled': 'scene-notification',
  'scene-edit': 'scene-detail', 'scene-reordered': 'scene-edit',
  'cat-entry': 'dashboard', 'cat-end': 'dashboard',
  'cat-upgrade': 'cat-entry',
  'cat-calendar': 'cat-pet', 'cat-personality': 'cat-growth',
  'cat-share': 'cat-growth',
  'seat-detail': 'dashboard', 'seat-settings-baby': 'seat-settings',
  'seat-settings-alert': 'seat-settings', 'seat-settings-age': 'seat-settings',
  'monitor-album-date': 'monitor-album',
  'monitor-album-item': 'monitor-album', 'monitor-album-grid': 'monitor-album',
  'monitor-album-manage': 'monitor-album-grid', 'monitor-album-selected': 'monitor-album-manage',
  'monitor-event-more': 'monitor-events',
  'monitor-report-info': 'monitor-report', 'monitor-tracking': 'monitor-settings',
  'monitor-fence': 'monitor-tracking', 'monitor-ai-care': 'monitor-settings',
  'assistant-14': 'assistant-13', 'assistant-15': 'assistant-13',
};
const parentByGroup = {
  scene: 'scenes', cat: 'cat-detail', seat: 'seat-detail',
  monitor: 'monitor-detail', assistant: 'ai', profile: 'profile',
};
const backControls = [
  '.flow-back', 'button.back', '.channel-back', '.detail-back-icon', '.seat-return-area',
  '[data-time-back]', '[data-device-back]', '.scene-device-back', '[data-seat-settings-back]',
  '[aria-label^="返回"]', '[data-name="icon_24px/箭头"]', '[data-name="icon_24px/返回"]',
].join(',');
// In these screens the arrow is part of an image. The offsets locate the glyph within the image.
const rasterBackArtwork = {
  'scene-named': ['94:28701', 28, 66],
  'scene-condition': ['94:28789', 28, 66],
  'scene-confirm': ['94:28920', 28, 66],
  'seat-welcome': ['I52:23584;3645:78431', 12, 12],
  'seat-position': ['I52:24242;3645:78431', 12, 12],
  'seat-marking': ['I52:24293;3645:78431', 12, 12],
  'seat-marked': ['I52:24317;3645:78431', 12, 12],
};
const localDismiss = [
  '.scene-device-music .scene-device-music-shade',
  '.scene-device-actions [data-device-back]', '.scene-device-choice .scene-device-back',
  '.scene-time-custom .scene-custom-shade', '.scene-custom-shade',
  '.scene-period-wheel-shade', '.scene-period-shade', '.scene-delay-overlay .scene-time-shade',
  '.scene-family-shade', '.channel-delete-dialog [data-delete-cancel]',
  '.scene-inline-menu .channel-menu-dismiss', '.monitor-timer-dialog [data-node-id="99:66860"]',
  '.cat-head-guide .cat-head-guide-skip',
];
const routeAttributes = [
  'route', 'channelRoute', 'detailRoute', 'seatRoute', 'profileRoute', 'assistantRoute',
];

function visible(element) {
  return !element.closest('[hidden], [inert], [aria-hidden="true"]') &&
    !!element.getClientRects().length && getComputedStyle(element).visibility === 'visible';
}

export function createRouteHistory() {
  const session = Math.random().toString(36).slice(2);
  const entries = [];
  let index = -1;
  let replacement = null;

  function sync() {
    const marker = history.state?.[historyKey];
    if (!replacement && marker?.session === session && entries[marker.index]?.url === location.href) {
      index = marker.index;
      return index;
    }
    const current = replacement?.index ?? index + 1;
    const parent = replacement?.parent ?? index;
    entries.splice(current);
    entries[current] = { url: location.href, parent, nativeKey: window.navigation?.currentEntry?.key };
    index = current;
    replacement = null;
    history.replaceState({ ...history.state, [historyKey]: { session, index } }, '');
    return index;
  }

  function previous(from = index, parents) {
    const current = entries[from]?.route;
    for (let step = entries[from]?.parent ?? -1; step >= 0; step = entries[step].parent) {
      const { route } = entries[step];
      if (route && route !== current && !temporaryRoutes.has(route) && (!parents || parents.includes(route))) return step;
    }
    return -1;
  }

  function record(route) {
    const entry = entries[index];
    if (entry.route) {
      entry.route = route;
      return;
    }
    const last = entry.parent;
    const parent = previous(last);
    // Some existing cancel buttons assign the preceding hash directly.
    // Keep their return out of the in-app trail, just like a Back tap.
    if (entries[parent]?.route === route) entry.parent = entries[parent].parent;
    entry.route = route;
  }

  return {
    sync,
    record,
    previous,
    routeAt: at => entries[at]?.route,
    back(target = previous(), { replaceHash = false, traverseSeatControl = false } = {}) {
      if (target < 0) return false;
      const entry = entries[target];
      const immediateParent = entries[entries[index]?.parent]?.route;
      if (traverseSeatControl && entry.route === 'seat-detail' &&
          ['seat-detail', 'seat-vent', 'seat-heat'].includes(immediateParent)) {
        history.go(-1);
        return true;
      }
      const current = !replaceHash && window.navigation?.currentEntry;
      const destination = current && window.navigation.entries().find(candidate =>
        candidate.key === entry.nativeKey && candidate.url === entry.url);
      // Hash updates during document load can share a single browser entry.
      // Traverse only after checking that the destination really exists in this document.
      if (destination?.sameDocument && current && destination.index < current.index) {
        history.go(destination.index - current.index);
      } else {
        replacement = { index: target, parent: entry.parent };
        location.replace(entry.url);
      }
      return true;
    },
    replace(route) {
      replacement = { index, parent: -1 };
      location.replace('#' + route);
    },
  };
}

function findBackControl(page) {
  const frame = page.getBoundingClientRect();
  const scale = frame.width / page.offsetWidth;
  const controls = [...page.querySelectorAll(backControls)];
  const [artworkId, offsetX, offsetY] = rasterBackArtwork[page.id] || [];
  const artwork = artworkId && page.querySelector(`[data-node-id="${artworkId}"] > img`);
  if (artwork) controls.push(artwork);
  for (const control of controls) {
    if (!visible(control)) continue;
    const box = control.getBoundingClientRect();
    const raster = control === artwork;
    const left = (box.left - frame.left) / scale + (raster ? offsetX : box.width / scale / 2);
    const top = (box.top - frame.top) / scale + (raster ? offsetY : box.height / scale / 2);
    if (left >= 0 && left < 76 && top >= 24 && top < 110 && (raster || box.width / scale <= 92)) {
      return { control, left, top };
    }
  }
}

export function mountTopBack(stage, navigation, beforeBack) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'prototype-top-back';
  button.dataset.hotspot = '';
  button.dataset.prototypeBack = '';
  let page;
  let original;
  let originalTabIndex;
  let pendingBack = false;

  function goBack() {
    if (!page || pendingBack) return;
    for (const selector of localDismiss) {
      const control = [...page.querySelectorAll(selector)].find(visible);
      if (control) { control.click(); return; }
    }
    const parents = sceneCreationRoutes.has(page.id) ? sceneHomeParents : backParents[page.id];
    const target = navigation.previous(undefined, parents);
    const destination = navigation.routeAt(target);
    if (destination) {
      beforeBack(page.id, destination);
      // A known parent can be reached by its hash without asking WebKit to traverse transient entries.
      pendingBack = navigation.back(target, {
        replaceHash: Boolean(parents),
        traverseSeatControl: ['seat-vent', 'seat-vent-on', 'seat-heat', 'seat-heat-on'].includes(page.id),
      });
      return;
    }
    const fallback = parents?.[0] || routeAttributes.map(attribute => original?.dataset[attribute]).find(Boolean) ||
      parentByRoute[page.id] || parentByGroup[page.id.split('-')[0]] || 'home';
    if (fallback !== page.id) {
      beforeBack(page.id, fallback);
      navigation.replace(fallback);
    }
  }

  button.addEventListener('click', goBack);
  stage.addEventListener('click', event => {
    if (!original?.contains(event.target) || original === button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    goBack();
  }, true);

  return (next, overlay) => {
    pendingBack = false;
    if (original) {
      if (originalTabIndex === null) original.removeAttribute('tabindex');
      else original.setAttribute('tabindex', originalTabIndex);
      delete original.dataset.prototypeBack;
      original = undefined;
    }
    button.remove();
    page = next;
    if (overlay) return;
    const anchor = findBackControl(page);
    if (!anchor) return;
    button.setAttribute('aria-label', sceneCreationRoutes.has(page.id) ? '返回场景页' : '返回上一页');
    const left = Math.max(0, anchor.left - 24);
    const top = Math.max(0, anchor.top - 24);
    original = anchor.control.closest('button, [role="button"], [data-hotspot], a[href]');
    if (original && original !== page && !original.matches('.seat-return-area')) {
      originalTabIndex = original.getAttribute('tabindex');
      original.tabIndex = -1;
      original.dataset.prototypeBack = '';
    } else original = undefined;
    button.style.left = `${left}px`;
    button.style.top = `${top}px`;
    page.append(button);
  };
}
