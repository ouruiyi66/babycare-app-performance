import {artwork,withIcons} from './embedded-art.js';
import templates from './monitor-templates.js?v=mobile-opt-1';
import { readMonitorState, updateMonitorState } from './monitor-state.js';
import { formatMonitorTime, mountMonitorEventTimeline } from './monitor-event-timeline.js';

const guideFrames = {
  'monitor-guide-1': ['97:45273', '91:28769', '91:28778'],
  'monitor-guide-2': ['97:45273', '91:28834', '97:52686'],
  'monitor-guide-3': ['97:51576', '91:28985', '91:28995'],
  'monitor-guide-4': ['97:45273', '91:28916', '91:28926'],
};

// Source frames remain independent: states are not flattened into screenshots.
const frames = {
  'monitor-detail': ['1:6622', '看护器详情'],
  'monitor-sleep-confirm': ['19:13319', '休眠确认'],
  'monitor-sleep': ['19:13852', '看护器休眠'],
  'monitor-fullscreen': ['96:39488', '全屏查看'],
  'monitor-capture': ['97:39989', '截图提示'],
  'monitor-record-confirm': ['105:77954', '录像说明'],
  'monitor-recording': ['97:40616', '录像中'],
  'monitor-record-saved': ['21:11508', '录像保存提示'],
  'monitor-control': ['97:43218', '云台控制'],
  'monitor-privacy-select': ['1:6858', '选择隐私保护模式'],
  'monitor-privacy': ['97:44315', '隐私保护'],
  'monitor-guide-1': ['91:28716', '动态引导第一步'],
  'monitor-guide-2': ['91:28781', '动态引导第二步'],
  'monitor-guide-3': ['91:28930', '动态引导第三步'],
  'monitor-guide-4': ['91:28863', '动态引导第四步'],
  'monitor-events': ['94:33471', '全部动态'],
  'monitor-events-collapsed': ['97:54199', '收起时间轴'],
  'monitor-event-date': ['97:53045', '选择日期'],
  'monitor-event-filter': ['25:19888', '动态筛选'],
  'monitor-event-saved': ['97:58830', '动态保存提示'],
  'monitor-event-playing': ['97:55265', '事件播放中'],
  'monitor-event-ended': ['97:55771', '事件播放完毕'],
  'monitor-event-next': ['97:56111', '自动播放下一事件'],
  'monitor-report': ['95:36643', '睡眠报告'],
  'monitor-report-info': ['25:23047', '睡眠报告说明'],
  'monitor-music': ['25:29805', '安抚音乐'],
  'monitor-music-playing': ['26:35926', '安抚音乐播放状态'],
  'monitor-music-single': ['97:65466', '单曲循环'],
  'monitor-music-timer': ['97:65977', '音乐定时'],
  'monitor-music-timer-options': ['25:32486', '选择定时时长'],
  'monitor-music-timed': ['99:66942', '已开启定时'],
  'monitor-album': ['100:69315', '时光相册'],
  'monitor-album-date': ['100:70531', '选择相册月份'],
  'monitor-album-item': ['100:69470', '查看瞬间'],
  'monitor-album-saved': ['100:69529', '瞬间保存提示'],
  'monitor-album-grid': ['100:69583', '相册列表'],
  'monitor-album-manage': ['105:78253', '相册管理'],
  'monitor-album-selected': ['105:78367', '已选择照片'],
  'monitor-album-downloading': ['100:70198', '批量下载中'],
  'monitor-album-downloaded': ['100:70360', '批量下载提示'],
  'monitor-settings': ['100:72394', '看护器设置'],
  'monitor-ai-care': ['100:72652', 'AI智能看护'],
  'monitor-tracking': ['100:72778', '追踪看护'],
  'monitor-fence': ['101:73094', '绘制围栏区域'],
};

function target(root, id, handler, label) {
  const el = root.querySelector(`[data-node-id="${id}"], [id="${id}"]`);
  if (!el) return false;
  bindTarget(el, handler, label);
  return true;
}

function bindTarget(el, handler, label) {
  el.dataset.hotspot = '';
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', label);
  el.addEventListener('click', event => { event.stopPropagation(); handler(); });
  el.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handler(); }
  });
}

function textTarget(root, text, handler) {
  const el = [...root.querySelectorAll('p,span,button,div')]
    .find(node => node.textContent.trim() === text && ![...node.children].some(child => child.textContent.trim() === text));
  if (!el) return false;
  el.dataset.hotspot = '';
  el.setAttribute('role', 'button');
  el.tabIndex = 0;
  el.addEventListener('click', event => { event.stopPropagation(); handler(); });
  el.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handler(); }
  });
  return true;
}

const musicTimerOptions = [
  ['99:66867', 10], ['99:66868', 20], ['99:66869', 30],
  ['99:66870', 45], ['99:66871', 60], ['99:66873', 'sleep'],
];
const musicModes = {
  single: { label: '单曲循环', next: 'list' },
  list: { label: '列表循环', next: 'shuffle' },
  shuffle: { label: '随机播放', next: 'single' },
};
const musicTracks = [
  ['乖宝宝快睡觉', '小小摇篮', '小星星晚安', '月亮船', '梦中的摇篮', '晚安宝贝', '星光摇篮曲', '轻轻入梦', '月光下的梦'],
  ['两只老虎', '小兔子乖乖', '小星星', '拔萝卜', '小鸭子', '数鸭子', '找朋友', '小燕子', '粉刷匠'],
  ['小熊的晚安', '月亮的故事', '小兔找星星', '云朵旅行记', '森林里的朋友', '勇敢的小象', '松果的礼物', '小狐狸的梦', '海边的灯塔'],
];
const musicListIds = {
  'monitor-music': '97:62979',
  'monitor-music-playing': '97:63223',
  'monitor-music-single': '97:65498',
  'monitor-music-timer': '97:66009',
  'monitor-music-timed': '99:66973',
};
const musicTrackIcons = {
  play: 'assets/monitor/3a38fcb57020f1e0.svg',
  pause: 'assets/monitor/c854d23c943e7517.svg',
  pin: 'assets/monitor/1a73ed13426ea84e.svg',
};
const musicBadgeSelector = '[data-name="标签-身份标签"]';
const musicPreviewDuration = 12000;
let musicPlaybackTimer;
let musicPlaybackEndsAt;
let musicPreviewRemaining = musicPreviewDuration;

function stopMusicPreview() {
  clearTimeout(musicPlaybackTimer);
  musicPlaybackTimer = undefined;
  musicPreviewRemaining = musicPreviewDuration;
}

function refreshMusicPreview() {
  const route = location.hash.slice(1);
  if (route === 'monitor-detail' || route.startsWith('monitor-music')) refreshMonitorScreen(route);
}

function musicTrackOrder({ musicCategory, musicPinnedTracks }) {
  const tracks = musicTracks[musicCategory] ?? musicTracks[0];
  const pinned = musicPinnedTracks[musicCategory];
  const order = tracks.map((_, index) => index);
  return order.includes(pinned) ? [pinned, ...order.filter(index => index !== pinned)] : order;
}

function startMusicPreview(index, duration = musicPreviewDuration) {
  stopMusicPreview();
  updateMonitorState({ musicTrack: index });
  musicPlaybackEndsAt = Date.now() + duration;
  // The prototype has no song audio, so the preview clock simulates track completion.
  musicPlaybackTimer = setTimeout(() => {
    const state = readMonitorState();
    const { musicTrack, musicLoop } = state;
    const order = musicTrackOrder(state);
    const position = order.indexOf(musicTrack);
    let next = musicTrack;
    if (musicLoop === 'shuffle') {
      next = order[(position + 1 + Math.floor(Math.random() * (order.length - 1))) % order.length];
    } else if (musicLoop !== 'single') {
      next = order[(position + 1) % order.length];
    }
    startMusicPreview(next);
  }, duration);
  refreshMusicPreview();
}

function toggleMusicPreview(index) {
  const current = readMonitorState().musicTrack === index;
  if (current && musicPlaybackTimer !== undefined) {
    const remaining = Math.max(1, musicPlaybackEndsAt - Date.now());
    stopMusicPreview();
    musicPreviewRemaining = remaining;
    refreshMusicPreview();
    return;
  }
  startMusicPreview(index, current ? musicPreviewRemaining : musicPreviewDuration);
}

function mountMusicList(page, listId) {
  const list = page.querySelector(`[data-node-id="${listId}"]`);
  list.classList.add('monitor-music-list');
  list.parentElement.parentElement.classList.add('monitor-music-panel-content');
  const rows = [...list.children].filter(row => row.querySelector('p'));
  // Some exported states put another track before the active track.
  const firstTrack = rows.find(row => row.querySelector('p').textContent.trim() === musicTracks[0][0]);
  rows.splice(rows.indexOf(firstTrack), 1);
  rows.unshift(firstTrack);
  list.prepend(...rows);
  const badgeTemplate = firstTrack.querySelector(musicBadgeSelector);
  rows.forEach((row, index) => {
    if (index >= musicTracks[0].length) {
      row.remove();
      return;
    }
    const title = row.querySelector('p');
    title.dataset.musicIndex = String(index);
    row.dataset.musicBound = '';
    const content = row.firstElementChild;
    const label = document.createElement('div');
    label.className = 'monitor-music-track-label';
    const badge = row.querySelector(musicBadgeSelector) ?? badgeTemplate.cloneNode(true);
    badge.querySelectorAll('[data-node-id]').forEach(node => node.removeAttribute('data-node-id'));
    badge.removeAttribute('data-node-id');
    label.append(title.parentElement, badge);
    const icon = document.createElement('img');
    icon.className = 'monitor-music-play-icon';
    icon.alt = '';
    content.replaceChildren(label, icon);

    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'monitor-music-track-play';
    play.addEventListener('click', () => toggleMusicPreview(index));

    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'monitor-music-track-pin';
    pin.addEventListener('click', () => {
      updateMonitorState(state => {
        state.musicPinnedTracks = { ...state.musicPinnedTracks, [state.musicCategory]: index };
        return state;
      });
      refreshMusicPreview();
      list.scrollTop = 0;
      play.focus({ preventScroll: true });
    });
    row.append(play, pin);
  });
  const playableRows = rows.slice(0, musicTracks[0].length);
  page.refreshMusicTracks = state => {
    const tracks = musicTracks[state.musicCategory] ?? musicTracks[0];
    const order = musicTrackOrder(state);
    order.forEach((index, position) => {
      const row = playableRows[index];
      if (row !== list.children[position]) list.insertBefore(row, list.children[position]);
      const title = tracks[index];
      const selected = index === state.musicTrack;
      const playing = selected && musicPlaybackTimer !== undefined;
      const showPin = !selected && position !== 0;
      const element = row.querySelector('[data-music-index]');
      if (element.textContent !== title) element.textContent = title;
      row.classList.toggle('monitor-track-selected', selected);
      row.toggleAttribute('data-music-playing', playing);
      row.toggleAttribute('data-music-pin', showPin);
      const play = row.querySelector('.monitor-music-track-play');
      play.setAttribute('aria-label', `${playing ? '暂停' : '播放'}${title}`);
      const pin = row.querySelector('.monitor-music-track-pin');
      pin.hidden = !showPin;
      pin.setAttribute('aria-label', `置顶${title}`);
      const icon = row.querySelector('.monitor-music-play-icon');
      icon.hidden = !selected && !showPin;
      if (!icon.hidden) {
        const mode = showPin ? 'pin' : playing ? 'pause' : 'play';
        const source = artwork(musicTrackIcons[mode]);
        if (icon.getAttribute('src') !== source) icon.src = source;
      }
      const badge = row.querySelector(musicBadgeSelector);
      badge.hidden = !selected;
      badge.querySelector('p').textContent = playing ? '当前' : '上次播放';
    });
  };
  return list;
}

function toggleMusicTimer(value) {
  return updateMonitorState(state => {
    state.musicTimer = state.musicTimer === value ? null : value;
    return state;
  }).musicTimer;
}

function wireMusicTimerOptions(dialog, onSelect) {
  const uncheckedIcon = dialog.querySelector('[data-name="icon_16px/select"] img')?.src;
  const choices = musicTimerOptions.map(([id, value]) => {
    target(dialog, id, () => onSelect(toggleMusicTimer(value)), value === 'sleep' ? '宝宝入睡后关闭' : `定时${value}分钟`);
    const option = dialog.querySelector(`[data-node-id="${id}"]`);
    const icon = option.querySelector('[id="node-67_25779"] img, [data-name="icon_16px/select"] img');
    return {option, icon, value};
  });
  const custom = dialog.querySelector('[data-node-id="I99:66873;448:11893"]');
  if (custom) {
    custom.setAttribute('aria-disabled', 'true');
    custom.addEventListener('click', event => event.stopPropagation());
  }
  dialog.refreshMusicTimerOptions = timer => {
    for (const {option, icon, value} of choices) {
      const selected = timer === value;
      option.setAttribute('aria-pressed', String(selected));
      if (icon && uncheckedIcon) {
        icon.src = selected ? 'assets/monitor/timer-selected.svg' : uncheckedIcon;
        icon.style.clipPath = selected ? 'circle(50% at 50% 50%)' : 'none';
      }
    }
  };
}

function mountMusicControls(page, onCycle) {
  const loopLabel = [...page.querySelectorAll('p')].find(el => ['列表循环', '单曲循环'].includes(el.textContent.trim()));
  if (!loopLabel) return;
  const loopButton = loopLabel.parentElement;
  const options = loopButton.parentElement;
  const timerLabel = [...options.querySelectorAll('p')].find(label => label !== loopLabel);
  loopLabel.dataset.musicModeLabel = '';
  loopButton.classList.add('monitor-music-loop');
  if (onCycle) target(page, loopButton.dataset.nodeId, onCycle, loopLabel.textContent.trim());

  if (!timerLabel) return;
  timerLabel.dataset.musicTimerLabel = '';
  return timerLabel.parentElement;
}

const albumDateRowHeight = 42;

function createAlbumDateColumn(first, last, unit, label) {
  const column = document.createElement('div');
  column.className = 'album-date-column';
  column.tabIndex = 0;
  column.setAttribute('role', 'listbox');
  column.setAttribute('aria-label', label);

  for (let value = first; value <= last; value++) {
    const item = document.createElement('button');
    item.type = 'button';
    item.tabIndex = -1;
    item.className = 'album-date-item';
    item.id = `album-date-${first}-${value}`;
    item.dataset.value = value;
    item.textContent = `${value}${unit}`;
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', 'false');
    column.append(item);
  }

  const clamp = value => Math.max(first, Math.min(last, value));
  const readValue = () => clamp(first + Math.round(column.scrollTop / albumDateRowHeight));
  let selected;
  const markSelected = () => {
    const next = column.children[readValue() - first];
    if (next === selected) return;
    selected?.classList.remove('selected');
    selected?.setAttribute('aria-selected', 'false');
    next.classList.add('selected');
    next.setAttribute('aria-selected', 'true');
    column.setAttribute('aria-activedescendant', next.id);
    selected = next;
  };
  const moveTo = (value, smooth = true) => {
    column.scrollTo({
      top: (clamp(value) - first) * albumDateRowHeight,
      behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto',
    });
    markSelected();
  };

  // Touch and trackpad input use the browser's scrolling and momentum.
  // A mouse also needs a press-and-drag path before handing back to scroll snap.
  let drag;
  let suppressClick = false;
  column.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {
      id: event.pointerId,
      y: event.clientY,
      scrollTop: column.scrollTop,
      scale: column.getBoundingClientRect().height / column.offsetHeight,
      started: false,
    };
  });
  column.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const distance = (event.clientY - drag.y) / drag.scale;
    if (!drag.started) {
      if (Math.abs(distance) < 4) return;
      column.setPointerCapture(event.pointerId);
      column.classList.add('is-dragging');
      drag.started = true;
      suppressClick = true;
    }
    column.scrollTop = drag.scrollTop - distance;
  });
  const endDrag = event => {
    if (event.pointerId !== drag?.id) return;
    const { started } = drag;
    drag = null;
    if (!started) return;
    const value = readValue();
    column.classList.remove('is-dragging');
    moveTo(value);
  };
  column.addEventListener('pointerup', endDrag);
  column.addEventListener('pointercancel', endDrag);
  column.addEventListener('lostpointercapture', endDrag);
  column.addEventListener('pointerleave', () => {
    if (!drag?.started) drag = null;
  });

  column.addEventListener('click', event => {
    if (suppressClick && event.detail) return;
    const item = event.target.closest('.album-date-item');
    if (!item) return;
    column.focus({ preventScroll: true });
    moveTo(Number(item.dataset.value));
  });
  column.addEventListener('keydown', event => {
    const value = readValue();
    const destination = { ArrowUp: value - 1, ArrowDown: value + 1, Home: first, End: last }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    moveTo(destination, false);
  });
  column.addEventListener('scroll', markSelected, { passive: true });

  const restore = value => {
    drag = null;
    suppressClick = false;
    column.classList.remove('is-dragging');
    moveTo(value, false);
  };
  return { column, readValue, restore };
}

function albumPhotos(page) {
  return [...page.querySelectorAll('[data-name="相册"]')]
    .flatMap(photo => [...photo.parentElement.children]);
}

// Park inactive pages after wiring cross-page targets. Guide steps share the live overview.
const pages=new Map();
let guideBackdrop;
let closeMonitorEventMenu;
let closeAlbumMonthPicker;
let closeMonitorEventPanel;

function showGuideBackdrop(route, phone) {
  const overview = pages.get('monitor-events');
  if (!guideBackdrop) {
    guideBackdrop = document.createElement('div');
    guideBackdrop.className = 'monitor-guide-backdrop';
    guideBackdrop.inert = true;
    guideBackdrop.setAttribute('aria-hidden', 'true');
    const filter = document.createElement('div');
    filter.className = 'monitor-page monitor-guide-filter';
    const filterPage = pages.get('monitor-event-filter');
    for (const id of ['97:53742', '97:54113', '97:54124']) {
      filter.append(filterPage.querySelector(`[data-node-id="${id}"]`).cloneNode(true));
    }
    guideBackdrop.append(overview, filter);
    phone.prepend(guideBackdrop);
    overview.hidden = false;
    overview.stopOverviewPlayback();
    refreshMonitorScreen('monitor-events');
  }
  const filter = guideBackdrop.querySelector('.monitor-guide-filter');
  filter.hidden = route !== 'monitor-guide-3';
  if (!filter.hidden) refreshMonitorScreen('monitor-event-filter', filter);
}

export function activateMonitorPage(route){
  const next = pages.get(route);
  if (!next) return;
  const phone = document.getElementById('phone');
  if (Object.hasOwn(guideFrames, route)) showGuideBackdrop(route, phone);
  if (next.parentElement !== phone) phone.append(next);
}
export function parkMonitorPages(route){
  const inGuide = Object.hasOwn(guideFrames, route);
  for (const [id, page] of pages) {
    if (id !== route && page.isConnected && !(inGuide && id === 'monitor-events')) page.remove();
  }
  if (guideBackdrop && !inGuide) {
    guideBackdrop.remove();
    guideBackdrop = null;
  }
}
export function disposeMonitorPages(){
  clearTimeout(monitorTimer);cancelAnimationFrame(replayAnimation);
  closeAlbumMonthPicker?.();
  closeMonitorEventMenu?.();
  closeMonitorEventPanel?.();
  stopMusicPreview();
  pages.get('monitor-events')?.stopOverviewPlayback?.();
  if(sharedReplayVideo){sharedReplayVideo.pause();sharedReplayVideo.removeAttribute('src');sharedReplayVideo.load();sharedReplayVideo=null;}
  parkMonitorPages(null);pages.clear();loopIcons={};
}
function buildPage(route,[source,label]){
    if(pages.has(route))return pages.get(route);
    if (!templates[source]) throw new Error(`Missing monitor frame ${source}`);
    const page = document.createElement('section');
    page.id = route;
    page.className = 'screen monitor-page';
    page.hidden = true;
    page.setAttribute('aria-label', label);
    page.dataset.nodeId = source;
    const scroll = document.createElement('div');
    scroll.className = 'monitor-scroll';
    scroll.innerHTML = withIcons(templates[source]).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');
    if (Object.hasOwn(guideFrames, route)) {
      const [background, shade, spotlight] = guideFrames[route];
      const frame = scroll.firstElementChild;
      page.classList.add('monitor-guide');
      frame.classList.remove('bg-[#f7f7f7]');
      frame.querySelector(`[data-node-id="${background}"]`).remove();
      frame.querySelector(`[data-node-id="${spotlight}"]`).remove();
      const dimmer = frame.querySelector(`[data-node-id="${shade}"]`);
      dimmer.replaceChildren();
      dimmer.classList.add('monitor-guide-shade');
    }
    const eventList = scroll.querySelector('[data-node-id="97:45059"], [data-node-id$=";97:45059"], [data-node-id="97:54528"]');
    if (eventList) {
      // Playback and filters still identify each event by its original ID.
      const awake = eventList.querySelector(':scope > :is([data-node-id="97:45074"], [data-node-id$=";97:45074"], [data-node-id="97:54543"])');
      const crying = eventList.querySelector(':scope > :is([data-node-id="97:45060"], [data-node-id$=";97:45060"], [data-node-id="97:54529"])');
      if (awake && crying) crying.before(awake);
    }
    for (const zoom of scroll.querySelectorAll('[data-name="操作区"] [id="node-97_56677"]')) {
      zoom.classList.add('monitor-event-zoom-icon');
      zoom.replaceChildren();
    }
    if (route === 'monitor-fullscreen') {
      // Use the exact Figma vectors for the four landscape control icons.
      for (const [selector, source] of [
        ['[data-node-id="96:39522"] img', 'assets/monitor-landscape-camera.svg'],
        ['[data-node-id="96:39525"] img', 'assets/monitor-landscape-video.svg'],
        ['[data-node-id="96:39528"] img', 'assets/monitor-landscape-speaker.svg'],
        ['[id="node-68_31996"] img', 'assets/monitor-landscape-mic.svg'],
      ]) {
        const icon = scroll.querySelector(selector);
        if (icon) icon.src = artwork(source);
      }
    }
    if (route === 'monitor-album-item') {
      for (const [id, source] of [
        ['100:69480', 'assets/monitor-album-share-button-figma.svg'],
        ['100:69483', 'assets/monitor-album-save-button-figma.svg'],
      ]) {
        const button = scroll.querySelector(`[data-node-id="${id}"]`);
        if (!button) continue;
        const image = document.createElement('img');
        image.src = artwork(source); image.alt = ''; image.width = 62; image.height = 42;
        image.draggable = false; button.replaceChildren(image);
      }
    }
    if (route === 'monitor-album-grid') {
      const header = scroll.querySelector('[data-node-id="100:69584"] img');
      if (header) header.src = artwork('assets/monitor-album-header-clean.svg');
    }
    if (route === 'monitor-album' || route === 'monitor-album-date') {
      for (const oldBadge of scroll.querySelectorAll('[data-name="标签-弹窗标签"]')) {
        const photo = oldBadge.parentElement;
        const layer = document.createElement('div');
        layer.className = 'monitor-album-photo';
        oldBadge.classList.add('monitor-album-age-badge');
        photo.before(layer);
        layer.append(photo, oldBadge);
      }
    }
    if (route === 'monitor-report') {
      // Preserve the design's outlined number glyphs and small chart artwork.
      for (const [id, src, label, width, height] of [
        ['95:36685', 'assets/monitor-report-total-figma.svg', '12 时 40 分，比近 7 天平均多 25 分钟', 230, 42],
        ['95:36719', 'assets/monitor-report-night-figma.svg', '共睡 9 小时 20 分', 88, 16],
        ['95:36748', 'assets/monitor-report-day-figma.svg', '共睡 3 小时 20 分', 87, 16],
        ['95:36729', 'assets/monitor-report-sun-figma.svg', '', 24, 24],
        ['95:36824', 'assets/monitor-report-marker-figma.svg', '', 8, 8],
      ]) {
        const node = scroll.querySelector(`[data-node-id="${id}"]`);
        if (!node) continue;
        const image = document.createElement('img');
        image.src = artwork(src); image.alt = label; image.width = width; image.height = height;
        image.style.display = 'block'; image.style.flex = 'none';
        if (id === '95:36719' || id === '95:36748') node.style.height = '27px';
        node.replaceChildren(image);
      }
    }
    scroll.querySelectorAll('[id="node-1_4302"]').forEach(icon => {
      const corner = document.createElement('img');
      corner.className = 'monitor-fullscreen-corner';
      corner.alt = '';
      corner.src = artwork('assets/monitor/fullscreen-corner-2.svg');
      icon.append(corner);
    });
    if (route === 'monitor-album') {
      const background = scroll.querySelector('[data-node-id="100:69316"]');
      background.classList.add('monitor-album-backdrop');
      background.setAttribute('aria-hidden', 'true');

      const header = document.createElement('header');
      header.className = 'monitor-album-header';
      header.append(
        scroll.querySelector('[data-node-id="100:69413"]'),
        scroll.querySelector('[data-node-id="100:69328"]'),
      );
      const fade = document.createElement('div');
      fade.className = 'monitor-album-fade';
      fade.setAttribute('aria-hidden', 'true');
      scroll.prepend(fade);
      page.append(background, header);
    }
    let saveScrollTimer=0;
    scroll.addEventListener('scroll', () => {
      const offset = scroll.scrollTop;clearTimeout(saveScrollTimer);
      saveScrollTimer=setTimeout(()=>updateMonitorState(state => { state.scroll[route] = offset; return state; }),150);
    }, { passive: true });
    page.append(scroll);
    if (['monitor-album','monitor-album-grid','monitor-album-manage','monitor-report'].includes(route)) {
      const indicator=scroll.querySelector('[data-name="Home Indicator - On Light"]');
      if(indicator){indicator.classList.add('monitor-fixed-indicator');page.append(indicator);}
    }
    pages.set(route,page);
    return page;
}
// Parse detached templates in short idle slices. A tap can finish any remaining pages.
export function warmMonitorPages(stillWanted){
  const items=Object.entries(frames);
  function schedule() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(step);
    else setTimeout(step, 50);
  }
  function step(deadline) {
    if (!stillWanted() || document.hidden) return;
    if (!deadline || deadline.timeRemaining() >= 4) buildPage(...items.shift());
    if (items.length) schedule();
  }
  schedule();
}
export function mountMonitorPages(){
  const phone=document.querySelector('#phone');
  const stack=document.createDocumentFragment();
  for(const [route,frame] of Object.entries(frames))stack.append(buildPage(route,frame));
  phone.append(stack);
  const go = route => { location.hash = route; };
  const capture = () => {
    const page=phone.querySelector('#monitor-detail'), visual=page.querySelector('[data-node-id="I95:34603;6372:251318"] img');
    if(!visual || matchMedia('(prefers-reduced-motion: reduce)').matches){showMonitorToast(page,'截图已保存');return;}
    const from=visual.getBoundingClientRect(), host=phone.getBoundingClientRect(), scale=host.width/375;
    const thumb=document.createElement('div');thumb.className='monitor-capture-thumb';Object.assign(thumb.style,{left:`${(from.left-host.left)/scale}px`,top:`${(from.top-host.top)/scale}px`,width:`${from.width/scale}px`,height:`${from.height/scale}px`});
    const picture=visual.cloneNode();picture.className='monitor-capture-picture';thumb.append(picture);
    if (readMonitorState().privacy === 'blur') page.querySelectorAll('[data-node-id="95:34603"] > .monitor-privacy-layer').forEach(layer=>{const copy=layer.cloneNode(true);copy.hidden=false;thumb.append(copy);});
    phone.append(thumb);
    const animation=thumb.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(16-(from.left-host.left)/scale)}px,${(96-(from.top-host.top)/scale)}px) scale(.24)`,opacity:.9}],{duration:480,easing:'cubic-bezier(.25,.7,.25,1)',fill:'forwards'});
    animation.finished.then(()=>{showMonitorToast(page,'截图已保存');setTimeout(()=>thumb.remove(),450);}).catch(()=>thumb.remove());
  };
  const replayVideo = () => phone.querySelector('.monitor-page:not([hidden]) .monitor-replay-video');
  const startReplay = index => {
    if (readMonitorState().deletedEvents.includes(index)) return;
    updateMonitorState({ selectedEvent: index, replayElapsed: 0, replayStartedAt: Date.now(), replayOffset: 0, replayFinished: false });
    const destination = index === 1 ? 'monitor-event-next' : 'monitor-event-playing';
    if (location.hash === `#${destination}`) {
      const video = replayVideo();
      if (video) { video.currentTime = 0; video.play().catch(() => {}); }
    } else go(destination);
  };
  const pauseReplay = () => {
    cancelAnimationFrame(replayAnimation);
    const video = replayVideo();
    if (video) video.pause();
    updateMonitorState(state => {
      state.replayElapsed = video ? video.currentTime * 1000 : (state.replayElapsed || 0);
      state.replayDuration = video && Number.isFinite(video.duration) ? Math.min(video.duration, 2) * 1000 : (state.replayDuration || 0);
      state.replayFinished = false;
      state.replayStartedAt = null;
      return state;
    });
    go('monitor-event-ended');
  };
  const resumeReplay = () => {
    const state = readMonitorState();
    updateMonitorState({ replayStartedAt: Date.now(), replayElapsed: state.replayFinished ? 0 : (state.replayElapsed || 0), replayFinished: false });
    go(state.selectedEvent === 1 ? 'monitor-event-next' : 'monitor-event-playing');
  };
  loopIcons = {
    list: phone.querySelector('#monitor-music [data-node-id="97:62972"]')?.innerHTML,
    single: `<svg style="display:block;transform:translateY(-2px)" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="13.8203" cy="6.18359" r="3.5" fill="#666666"/><path d="M4.24609 10.1576C4.24609 8.31039 4.24609 6.82422 7.24609 6.82422H9.13734" stroke-width="1.2" stroke-linejoin="round" stroke="#666666"/><path d="M5.75391 13.1773H12.7539C15.1619 13.1773 15.6371 12.2198 15.7309 10.8867" stroke-width="1.2" stroke-linejoin="round" stroke="#666666"/><path d="M6.96354 14.8451L5.29688 13.1784L6.96354 11.5117" stroke-width="1.2" stroke-linejoin="round" stroke="#666666"/><path d="M13.7098 8.15625V4.79625L12.6778 5.22225L12.4258 4.53225L13.8778 3.95625H14.4958V8.15625H13.7098Z" fill="white"/></svg>`,
    shuffle: `<svg width="16" height="16" viewBox="65 10.5 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M77.123 12.834L78.7897 14.5007L77.123 16.1673M77.123 20.834L78.7897 22.5007L77.123 24.1673M66.6602 14.5H68.1378C69.6029 14.5 70.9491 15.3061 71.641 16.5975M78.6602 22.5H77.1738C75.7141 22.5 74.3728 21.6969 73.6835 20.4102M66.6602 22.5H68.1223C69.5969 22.5 70.9519 21.6887 71.6483 20.3889L73.6721 16.6111C74.3684 15.3113 75.7234 14.5 77.198 14.5H78.6602" stroke="#666" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  };
  // Preserve the fence-event picture when playback enters the paused screen.
  const fenceSource = phone.querySelector('#monitor-event-next [data-node-id="97:59286"]');
  const fencePausedPage = phone.querySelector('#monitor-event-ended .monitor-scroll');
  if (fenceSource && fencePausedPage) {
    const picture = fenceSource.cloneNode(true);
    picture.classList.add('monitor-fence-paused-picture');
    picture.setAttribute('aria-hidden', 'true');
    picture.hidden = true;
    fencePausedPage.append(picture);
  }
  const detail = phone.querySelector('#monitor-detail');
  // Keep the report duration exactly as exported from the design, including its lettering.
  const sleepDuration = detail.querySelector('[data-node-id="95:34643"]');
  if (sleepDuration) {
    const image = document.createElement('img');
    image.src = artwork('assets/monitor-sleep-duration-figma.svg');
    image.alt = '9 时 20 分';
    image.width = 88;
    image.height = 42;
    sleepDuration.replaceChildren(image);
  }
  const restrictDetail = event => {
    if (!event.target.closest('#monitor-detail')) return;
    const state = readMonitorState();
    const allowed = state.floatingWindow ? event.target.closest('.monitor-floating-window, .monitor-floating-screen [role="button"]') : true;
    if (!allowed) { event.preventDefault(); event.stopImmediatePropagation(); }
  };
  for (const type of ['click', 'pointerdown', 'keydown']) detail.addEventListener(type, restrictDetail, true);
  const header = detail.querySelector('[data-node-id="95:34602"]');
  if (header) {
    const placeholder = document.createElement('div');
    placeholder.className = 'monitor-detail-header-placeholder';
    header.replaceWith(placeholder);
    header.classList.add('monitor-detail-fixed-header');
    detail.append(header);
  }
  const settings = phone.querySelector('#monitor-settings');
  const settingsHeader = settings.querySelector('[data-node-id="100:72396"]');
  const settingsContent = settings.querySelector('[data-node-id="100:72395"]');
  const settingsIndicator = settings.querySelector('[data-node-id="1:1730"]');
  if (settingsHeader && settingsContent) {
    const placeholder = document.createElement('div');
    placeholder.className = 'monitor-settings-header-placeholder';
    settingsHeader.replaceWith(placeholder);
    settingsHeader.classList.add('monitor-settings-fixed-header');
    settings.append(settingsHeader);
    settingsContent.classList.add('monitor-settings-content');
  }
  if (settingsIndicator) {
    settingsIndicator.classList.add('monitor-settings-fixed-indicator');
    settings.append(settingsIndicator);
  }
  const enablePrivacy = () => {
    const state = readMonitorState();
    if (state.privacyRemember) {
      updateMonitorState({ privacy: state.privacyChoice || 'blur' });
      refreshMonitorScreen('monitor-detail');
    } else go('monitor-privacy-select');
  };
  // Reuse only the visual layers from the Figma privacy state; the detail page
  // retains its own controls, hotspots, and scroll position.
  const video = detail.querySelector('[data-node-id="95:34603"]');
  const floatingSource = document.createElement('div');
  floatingSource.innerHTML = withIcons(templates['19:15591']).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');
  const floatingScreen = floatingSource.querySelector('[data-node-id="97:39918"]')?.cloneNode(true);
  const floatingWindow = floatingSource.querySelector('[data-node-id="97:39969"]')?.cloneNode(true);
  if (video && floatingScreen && floatingWindow) {
    // Use the two distinct icons from the floating-window design.
    const fullscreenIcon = floatingWindow.querySelector('[data-node-id="I97:39973;51:9238"] img');
    const closeIcon = floatingWindow.querySelector('[data-node-id="97:39975"] img');
    if (fullscreenIcon) fullscreenIcon.src = artwork('assets/monitor-floating-fullscreen-figma.svg');
    if (closeIcon) closeIcon.src = artwork('assets/monitor-floating-close-figma.svg');
    floatingScreen.classList.add('monitor-floating-screen');
    floatingWindow.classList.add('monitor-floating-window');
    video.append(floatingScreen);
    detail.append(floatingWindow);
    const restore = () => { updateMonitorState({ floatingWindow: false }); refreshMonitorScreen('monitor-detail'); };
    target(floatingScreen, 'I97:39918;6400:257800', restore, '恢复画面');
    target(floatingWindow, '97:39974', restore, '关闭浮窗');
    target(floatingWindow, '97:39972', () => { detail.dataset.fullscreenFrom = 'floating'; go('monitor-fullscreen'); }, '全屏查看');
    const openFloating = () => { updateMonitorState({ floatingWindow: true }); refreshMonitorScreen('monitor-detail'); };
    target(detail, 'node-1_4306', openFloating, '开启浮窗');
    target(detail, '1:6743', openFloating, '开启浮窗');
  }
  const privacyVideo = phone.querySelector('#monitor-privacy [data-node-id="I97:44028;95:34603"]');
  if (video && privacyVideo) {
    const firstLayer = video.firstElementChild;
    for (const id of ['6400:257569', '6400:257571']) {
      const source = privacyVideo.querySelector(`[data-node-id="I97:44028;95:34603;${id}"]`);
      if (source && firstLayer) {
        const layer = source.cloneNode(true);
        layer.classList.add('monitor-privacy-layer');
        firstLayer.after(layer);
        if (id === '6400:257569') layer.dataset.privacyBlur = '';
        else layer.dataset.privacyCutout = '';
      }
    }
    // Preserve the Figma stacking order: blurred background, then sharp baby.
    const blur = video.querySelector('[data-privacy-blur]');
    const cutout = video.querySelector('[data-privacy-cutout]');
    if (blur && cutout) blur.after(cutout);
    const badge = privacyVideo.querySelector('[data-node-id="I97:44028;95:34603;6400:256342"]');
    if (badge) { const copy = badge.cloneNode(true); copy.classList.add('monitor-privacy-layer'); video.append(copy); }
  }
  // Secondary views use their own copy of the camera frame, so carry the
  // same privacy artwork into each one without replacing its controls.
  if (video) {
    const layers = [...video.querySelectorAll(':scope > .monitor-privacy-layer')];
    for (const route of ['monitor-control', 'monitor-record-confirm', 'monitor-recording', 'monitor-record-saved', 'monitor-capture']) {
      const page = phone.querySelector(`#${route}`);
      page?.querySelectorAll('[data-node-id$="95:34603"], [data-node-id="97:40995"]').forEach(frame => {
        const first = frame.firstElementChild;
        if (!first) return;
        let after = first;
        layers.forEach(layer => {
          const copy = layer.cloneNode(true);
          if (copy.dataset.nodeId?.endsWith('6400:256342')) frame.append(copy);
          else { after.after(copy); after = copy; }
        });
      });
    }
  }
  const openOverview = () => {
    pages.get('monitor-events').resetOverviewEvent();
    go(readMonitorState().guideSeen ? 'monitor-events' : 'monitor-guide-1');
  };
  target(detail, '95:34608', openOverview, '查看看护动态');
  target(detail, '95:34638', () => go('monitor-report'), '查看睡眠报告');
  target(detail, '95:34650', () => go('monitor-music'), '打开安抚音乐');
  target(detail, '95:34656', () => go('monitor-album'), '查看时光相册');
  target(detail, '95:34607', () => { if (readMonitorState().privacy === 'off') enablePrivacy(); }, '隐私保护');
  target(detail, 'I95:34607;622:80894;622:80887', () => {
    if (readMonitorState().privacy !== 'off') { updateMonitorState({ privacy: 'off' }); refreshMonitorScreen('monitor-detail'); }
    else enablePrivacy();
  }, '隐私保护开关');
  target(detail, '1:604', () => go('dashboard'), '返回首页');
  target(detail, '1:4913', capture, '截图');
  target(detail, '1:4916', () => go('monitor-record-confirm'), '录像');
  target(detail, '1:4919', () => go('monitor-control'), '云台控制');
  target(detail, 'I95:34602;3644:78114', () => go('monitor-settings'), '设备设置');
  target(detail, 'node-1_4245', () => go('monitor-sleep-confirm'), '让看护器休眠');
  const openFullscreen = () => { detail.dataset.fullscreenFrom = 'video'; go('monitor-fullscreen'); };
  target(detail, 'node-1_4302', openFullscreen, '全屏查看');
  // These source nodes define tap regions; their red fills are hidden by CSS.
  for (const [id, destination, label] of [
    ['1:6737', 'monitor-report', '查看睡眠报告'],
    ['1:6738', 'monitor-music', '打开安抚音乐'],
    ['1:6736', 'monitor-album', '查看时光相册'],
    ['1:6739', 'monitor-sleep-confirm', '让看护器休眠'],
    ['1:6741', 'monitor-record-confirm', '录像'],
    ['1:6742', 'monitor-control', '云台控制'],
    ['31:44405', 'monitor-settings', '设备设置'],
  ]) target(detail, id, () => go(destination), label);
  target(detail, '1:6740', capture, '截图');
  target(detail, '1:6744', openFullscreen, '全屏查看');
  target(detail, '1:6734', () => { if (readMonitorState().privacy === 'off') enablePrivacy(); else { updateMonitorState({privacy:'off'}); refreshMonitorScreen('monitor-detail'); } }, '隐私保护');
  target(detail, '1:6735', openOverview, '查看看护动态');
  textTarget(phone.querySelector('#monitor-sleep-confirm'), '取消', () => go('monitor-detail'));
  textTarget(phone.querySelector('#monitor-sleep-confirm'), '确认', () => {
    updateMonitorState({ sleeping: true }); go('monitor-sleep');
  });
  textTarget(phone.querySelector('#monitor-sleep'), '唤醒', () => {
    updateMonitorState({ sleeping: false }); go('monitor-detail');
  });
  textTarget(phone.querySelector('#monitor-record-confirm'), '我知道了，开始录像', () => {
    updateMonitorState({ recordingUntil: Date.now() + 10000 }); go('monitor-recording');
  });
  target(phone.querySelector('#monitor-recording'), '21:11239', () => {
    updateMonitorState({ recordingUntil: null }); go('monitor-record-saved');
  }, '结束录像');
  const privacySelect = phone.querySelector('#monitor-privacy-select');
  textTarget(privacySelect, '取消', () => go('monitor-detail'));
  for (const [id, choice, label] of [['1:6984', 'blur', '模糊宝宝以外画面']]) {
    target(privacySelect, id, () => {
      updateMonitorState({ privacyChoice: choice });
      refreshMonitorScreen('monitor-privacy-select');
    }, label);
  }
  target(privacySelect, 'I1:6989;499:19216', () => {
    privacyRememberDraft = !privacyRememberDraft;
    refreshMonitorScreen('monitor-privacy-select');
  }, '始终选择该模式');
  textTarget(privacySelect, '确认', () => {
    updateMonitorState(state => { state.privacy = state.privacyChoice || 'blur'; state.privacyRemember = privacyRememberDraft; return state; });
    go('monitor-detail');
  });
  target(phone.querySelector('#monitor-privacy'), 'I97:44028;95:34607;622:80894;622:80887', () => {
    updateMonitorState({ privacy: 'off' }); go('monitor-detail');
  }, '关闭隐私保护');
  target(phone.querySelector('#monitor-control'), '97:43273', () => go('monitor-detail'), '关闭云台控制');
  const controlPad = phone.querySelector('#monitor-control [data-node-id="I97:43219;7805:138553"]');
  const padImage = controlPad?.querySelector('img');
  if (controlPad && padImage) {
    const layer=document.createElement('div');layer.className='monitor-pad-active';controlPad.append(layer);
    const restore=()=>{delete controlPad.dataset.pressedDirection;};
    const showDirection=direction=>{controlPad.dataset.pressedDirection=direction;};
    controlPad.dataset.hotspot = ''; controlPad.setAttribute('role', 'button'); controlPad.setAttribute('aria-label', '长按方向控制云台'); controlPad.tabIndex = 0;
    controlPad.addEventListener('pointerdown', event => {
      const box = controlPad.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2, y = event.clientY - box.top - box.height / 2;
      const direction = Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : (y < 0 ? 'up' : 'down');
      showDirection(direction);
      controlPad.setPointerCapture(event.pointerId);
    });
    controlPad.addEventListener('pointerup', restore);
    controlPad.addEventListener('pointercancel', restore);
    controlPad.addEventListener('lostpointercapture', restore);
    controlPad.addEventListener('keydown', event => {
      const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
      if (!direction) return;
      event.preventDefault(); showDirection(direction);
    });
    controlPad.addEventListener('keyup', event => { if (event.key.startsWith('Arrow')) restore(); });
    controlPad.addEventListener('blur', restore);
  }
  // The fullscreen canvas is rotated 90 degrees in the portrait prototype.
  const fullscreenPad = phone.querySelector('#monitor-fullscreen [data-node-id="96:39508"]');
  if (fullscreenPad) {
    fullscreenPad.dataset.hotspot = '';
    fullscreenPad.setAttribute('role', 'group');
    fullscreenPad.setAttribute('aria-label', '方向控制，使用方向键操作');
    fullscreenPad.tabIndex = 0;
    const clear = () => { delete fullscreenPad.dataset.pressedDirection; };
    const press = event => {
      const box = fullscreenPad.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const x = dy, y = -dx;
      fullscreenPad.dataset.pressedDirection = Math.abs(x) > Math.abs(y)
        ? (x < 0 ? 'left' : 'right') : (y < 0 ? 'up' : 'down');
    };
    fullscreenPad.addEventListener('pointerdown', event => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      event.preventDefault(); press(event); fullscreenPad.setPointerCapture(event.pointerId);
    });
    fullscreenPad.addEventListener('pointermove', event => { if (fullscreenPad.hasPointerCapture(event.pointerId)) press(event); });
    fullscreenPad.addEventListener('pointerup', clear);
    fullscreenPad.addEventListener('pointercancel', clear);
    fullscreenPad.addEventListener('lostpointercapture', clear);
    fullscreenPad.addEventListener('blur', clear);
    fullscreenPad.addEventListener('keydown', event => {
      const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
      if (direction) { event.preventDefault(); fullscreenPad.dataset.pressedDirection = direction; }
    });
    fullscreenPad.addEventListener('keyup', event => { if (event.key.startsWith('Arrow')) clear(); });
  }
  textTarget(phone.querySelector('#monitor-fence'), '保存', () => go('monitor-tracking'));
  const fence = phone.querySelector('#monitor-fence');
  const fenceSave = fence.querySelector('[data-node-id="101:73120"]');
  if (fenceSave) { fenceSave.dataset.hotspot = ''; fenceSave.setAttribute('role','button'); fenceSave.tabIndex=0; fenceSave.setAttribute('aria-label','保存围栏'); fenceSave.addEventListener('click', () => go('monitor-tracking')); fenceSave.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();go('monitor-tracking');} }); }
  target(fence, '101:73117', () => go('monitor-tracking'), '关闭围栏编辑');
  for (const [route, listId] of Object.entries(musicListIds)) {
    const page = phone.querySelector(`#${route}`);
    const timerButton = mountMusicControls(page, () => {
      const { musicLoop } = readMonitorState();
      const next = (musicModes[musicLoop] ?? musicModes.list).next;
      updateMonitorState({ musicLoop: next });
      refreshMonitorScreen(route);
      showMonitorToast(page, musicModes[next].label);
    });
    if (route === 'monitor-music-single') page.querySelector('[data-name="操作提示"]')?.remove();
    // Keep the original volume icon geometry.
    const volumeLabel = [...page.querySelectorAll('p')].find(el => el.textContent.trim() === '75%');
    const volumeIcon = volumeLabel?.parentElement?.querySelector('[data-name="icon_32px/看护器功能"]');
    if (volumeIcon) {
      const image = document.createElement('img');
      image.src = artwork('assets/monitor-music-volume-figma.svg'); image.alt = '';
      image.width = 24; image.height = 24; volumeIcon.replaceChildren(image);
    }
    const timerSource = document.createElement('div');
    timerSource.innerHTML = withIcons(templates['25:32486']).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');
    const timerDialog = timerSource.querySelector('[data-node-id="99:66859"]')?.cloneNode(true);
    if (timerDialog) {
      timerDialog.classList.add('monitor-timer-dialog'); timerDialog.hidden = true; page.append(timerDialog);
      const closeTimer = () => { timerDialog.hidden = true; };
      target(timerDialog, '99:66860', closeTimer, '关闭定时选择');
      wireMusicTimerOptions(timerDialog, selected => {
        closeTimer();
        refreshMonitorScreen(route);
        showMonitorToast(page, selected === null ? '已取消定时' : '已开启定时');
      });
    }
    const openTimerDialog = () => {
      if (!timerDialog) return;
      page.querySelector('.monitor-dynamic-toast')?.remove();
      timerDialog.refreshMusicTimerOptions(readMonitorState().musicTimer);
      timerDialog.hidden = false;
    };
    const backdrop = page.querySelector('[class~="bg-[#00000080]"]');
    if (backdrop) {
      backdrop.dataset.hotspot = ''; backdrop.setAttribute('role', 'button');
      backdrop.setAttribute('aria-label', '关闭安抚音乐'); backdrop.tabIndex = 0;
      backdrop.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); backdrop.click(); }
      });
    }
    if (timerButton) {
      target(page, timerButton.dataset.nodeId, openTimerDialog, '定时');
    }
    const list = mountMusicList(page, listId);
    for (const [index, category] of ['摇篮曲', '欢快儿歌', '睡前小故事'].entries()) {
      textTarget(page, category, () => {
        if (readMonitorState().musicCategory === index) return;
        stopMusicPreview();
        updateMonitorState({ musicCategory: index, musicTrack: 0 });
        list.scrollTop = 0;
        refreshMonitorScreen(route);
      });
    }
  }
  const timerOptions = phone.querySelector('#monitor-music-timer-options');
  mountMusicControls(timerOptions);
  wireMusicTimerOptions(timerOptions, selected => go(selected === null ? 'monitor-music' : 'monitor-music-timed'));
  target(phone.querySelector('#monitor-settings'), '100:72404', () => go('monitor-ai-care'), 'AI智能看护');
  target(phone.querySelector('#monitor-ai-care'), '100:72676', () => go('monitor-tracking'), '追踪看护');
  target(phone.querySelector('#monitor-tracking'), '100:72793', () => go('monitor-fence'), '安全围栏区域');
  const tracking = phone.querySelector('#monitor-tracking');
  for (const [id, key, defaultValue] of [
    ['100:72783', 'capture', true], ['100:72785', 'follow', true],
    ['100:72787', 'detectionFrame', true], ['100:72789', 'fence', false],
  ]) {
    target(tracking, id, () => {
      updateMonitorState(state => {
        state.settings[key] = !(state.settings[key] ?? defaultValue);
        return state;
      });
      refreshMonitorScreen('monitor-tracking');
    }, key);
    const control = tracking.querySelector(`[data-node-id="${id}"]`);
    const image = control?.querySelector('img');
    if (control && image) {
      control.setAttribute('role', 'switch');
      control.setAttribute('aria-label', control.querySelector('p')?.textContent.trim() || key);
      image.parentElement.classList.add('monitor-tracking-switch');
    }
  }
  const endGuide = () => { updateMonitorState({ guideSeen: true }); go('monitor-events'); };
  const guideButtons = ['91:28779', '97:52687', '91:28988', '91:28919'];
  for (let i = 1; i <= 4; i++) {
    const page = phone.querySelector(`#monitor-guide-${i}`);
    if (i < 4) textTarget(page, '跳过引导', endGuide);
    target(page, guideButtons[i - 1], i >= 4 ? endGuide : () => go(`monitor-guide-${i + 1}`), i === 4 ? '我知道啦' : '下一步');
  }
  const events = phone.querySelector('#monitor-events');
  const imageSlot = events.querySelector('[data-node-id="I97:45057;6372:251318"]');
  const overviewStamp = events.querySelector('[data-node-id="I97:45057;6372:251321"]');
  const overviewEvents = [
    { id: '97:45061', minute: 13 * 60 + 7, duration: 2500, clip: true, source: 'assets/monitor/event-cry-poster.webp' },
    { id: '97:45068', minute: 13 * 60 + 5, duration: 3000, source: 'assets/monitor/event-fence-poster.webp' },
    { id: '97:45075', minute: 13 * 60 + 11, duration: 3000, source: 'assets/monitor/event-awake-poster.webp' },
  ].map(({ id, ...event }) => {
    const picture = new Image();
    picture.className = 'monitor-overview-event-picture';
    picture.alt = '';
    return {
      ...event,
      row: events.querySelector(`[data-node-id="${id}"]`),
      picture,
      pictureReady: () => picture.complete && (!picture.naturalWidth || picture.parentElement === imageSlot),
    };
  });
  // Keep the same wake-up event consistent in the list, its sheets, and the device preview.
  phone.querySelectorAll(
    '[data-node-id="97:45083"], [data-node-id$=";97:45083"], [data-node-id="97:54552"], ' +
    '[data-node-id="95:34627"], [data-node-id$=";95:34627"]'
  ).forEach(time => { time.textContent = formatMonitorTime(overviewEvents[2].minute); });
  const overviewVideo = document.createElement('video');
  overviewVideo.className = 'monitor-overview-event-video';
  overviewVideo.src = 'assets/monitor/event-cry-segment.mp4';
  overviewVideo.preload = 'none';
  overviewVideo.muted = true;
  overviewVideo.playsInline = true;
  overviewVideo.hidden = true;
  imageSlot.replaceChildren(overviewVideo);
  const playControl = events.querySelector('[data-node-id="I97:45086;173:20683"]');
  const playIcon = playControl?.querySelector('[id="node-23_13425"]');
  const originalPlayIcon = playIcon?.innerHTML;
  const axis = events.querySelector('[data-node-id="I97:45086;7247:47704"]');
  const timeline = mountMonitorEventTimeline(axis, overviewVideo, overviewEvents, {
    onSeekEvent(index) {
      showOverviewEvent(index);
      paintOverview();
    },
    onPlaybackEnd: () => setOverviewPlaying(false),
  });
  const eventList = events.querySelector('[data-node-id="97:45059"]');
  const firstEvent = 2;
  let overviewPlaying = false, overviewEvent = null, resetOverviewScroll = false;
  events.resetOverviewEvent = () => {
    setOverviewPlaying(false);
    overviewEvent = null;
    resetOverviewScroll = true;
  };
  const paintOverview = () => {
    if (playIcon) playIcon.innerHTML = overviewPlaying ? '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M11 8v16M21 8v16" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg>' : originalPlayIcon;
    if (playControl) playControl.setAttribute('aria-label', overviewPlaying ? '暂停' : '播放');
    overviewEvents.forEach(({ row }, index) => {
      row.parentElement.style.border = index === overviewEvent ? '1px solid #e1004240' : '1px solid transparent';
    });
  };
  const setOverviewPlaying = playing => {
    overviewPlaying = playing && overviewEvent !== null;
    timeline.setPlaying(overviewPlaying);
    paintOverview();
  };
  const paintOverviewStamp = () => {
    const { eventDate } = readMonitorState();
    const { minute } = overviewEvents[overviewEvent ?? firstEvent];
    if (overviewStamp) overviewStamp.textContent = `${eventDate.replaceAll('-', '/')} ${formatMonitorTime(minute)}:00`;
  };
  const showOverviewEvent = index => {
    overviewEvent = index;
    paintOverviewStamp();
    const { picture } = overviewEvents[index ?? firstEvent];
    const showPicture = () => {
      if (overviewEvent !== index || picture.parentElement === imageSlot) return;
      imageSlot.querySelector('img')?.remove();
      imageSlot.prepend(picture);
    };
    if (picture.complete && picture.naturalWidth) showPicture();
    else picture.decode().then(showPicture, () => {});
  };
  const visibleOverviewEvents = () => overviewEvents
    .map(({ row }, index) => row.parentElement.hidden ? null : index)
    .filter(index => index !== null)
    .sort((a, b) => overviewEvents[a].minute - overviewEvents[b].minute);
  events.refreshOverviewEvent = () => {
    if (resetOverviewScroll) {
      eventList.scrollTop = 0;
      resetOverviewScroll = false;
    }
    for (const { picture, source } of overviewEvents) {
      if (!picture.hasAttribute('src')) picture.src = source;
    }
    const available = visibleOverviewEvents();
    timeline.refresh(available);
    if (available.includes(overviewEvent)) {
      paintOverviewStamp();
      return;
    }
    setOverviewPlaying(false);
    const index = available.at(-1) ?? null;
    showOverviewEvent(index);
    timeline.select(index);
    paintOverview();
  };
  const selectOverviewEvent = index => {
    if (!visibleOverviewEvents().includes(index)) return;
    setOverviewPlaying(false);
    showOverviewEvent(index);
    timeline.select(index);
    updateMonitorState({ selectedEvent: index });
    setOverviewPlaying(true);
  };
  const stepOverviewEvent = step => {
    // Step along the timeline while preserving the original event IDs and card order.
    const available = visibleOverviewEvents();
    if (!available.length) return;
    const position = available.indexOf(overviewEvent);
    selectOverviewEvent(available[(position + step + available.length) % available.length]);
  };
  events.stopOverviewPlayback = () => setOverviewPlaying(false);
  target(events, 'I97:45086;173:20683', () => setOverviewPlaying(!overviewPlaying), '播放');
  target(events, 'node-23_13421', () => stepOverviewEvent(-1), '上一条');
  target(events, 'node-23_13451', () => stepOverviewEvent(1), '下一条');
  target(events, '97:45048', () => openEventPanel(events, 'date'), '选择日期');
  target(events, '97:45053', () => openEventPanel(events, 'filter'), '筛选动态');
  const calendar = phone.querySelector('#monitor-event-date');
  target(calendar, 'I97:53046;97:45048', () => go('monitor-events'), '收起日期选择');
  target(calendar, 'I97:53046;97:45053', () => go('monitor-event-filter'), '筛选动态');
  const calendarBody = calendar.querySelector('[data-node-id="I97:53483;701:53132"]');
  const calendarRows = calendarBody ? [...calendarBody.children] : [];
  const dayCells = calendarRows.flatMap(row => [...row.children]);
  const dayTemplate = dayCells.find(cell => cell.querySelector('p') && !cell.classList.contains('opacity-0'));
  if (calendarBody && dayTemplate) {
    const selectedDecoration = calendar.querySelector('[data-node-id="I97:53483;7885:187257;7884:187182"]');
    selectedDecoration?.remove();
    while (dayCells.length < 42) {
      if (calendarRows.at(-1).children.length >= 7) {
        const row = calendarRows[0].cloneNode(false);
        row.removeAttribute('data-node-id'); calendarBody.append(row); calendarRows.push(row);
      }
      const cell = dayTemplate.cloneNode(true);
      cell.removeAttribute('data-node-id'); calendarRows.at(-1).append(cell); dayCells.push(cell);
    }
  }
  let calendarMonth = readMonitorState().eventDate.slice(0, 7);
  const paintCalendar = () => {
    const [year, month] = calendarMonth.split('-').map(Number);
    const header = calendar.querySelector('[data-node-id="I97:53483;173:19093"]');
    if (header) header.textContent = `${year}/${String(month).padStart(2, '0')}`;
    const first = new Date(year, month - 1, 1);
    const mondayOffset = (first.getDay() + 6) % 7;
    dayCells.forEach((cell, index) => {
      const day = new Date(year, month - 1, 1 - mondayOffset + index);
      const date = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
      let el = cell.querySelector('p');
      if (!el) { el = document.createElement('p'); cell.append(el); }
      el.textContent = String(day.getDate());
      cell.classList.remove('opacity-0');
      cell.dataset.date = date;
      cell.classList.toggle('monitor-date-selected', date === readMonitorState().eventDate);
      cell.style.opacity = day.getMonth() === month - 1 ? '1' : '.4';
      el.style.color = date === readMonitorState().eventDate ? '#fff' : '#111';
      cell.dataset.hotspot = ''; cell.setAttribute('role', 'button'); cell.tabIndex = 0;
    });
  };
  calendar.refreshCalendar = () => {
    calendarMonth = readMonitorState().eventDate.slice(0, 7);
    paintCalendar();
  };
  const calendarPanel = calendar.querySelector('[data-node-id="97:53483"]');
  calendarPanel.addEventListener('click', event => {
    const day = event.target.closest('[data-date]');
    if (!day) return;
    updateMonitorState({ eventDate: day.dataset.date });
    if (closeMonitorEventPanel) closeMonitorEventPanel(true);
    else go('monitor-events');
  });
  calendarPanel.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-date]')) {
      event.preventDefault(); event.target.click();
    }
  });
  for (const [id, amount] of [['I97:53483;173:19088', -1], ['I97:53483;173:19094', 1]]) {
    target(calendar, id, () => {
      const [year, month] = calendarMonth.split('-').map(Number);
      const date = new Date(year, month - 1 + amount, 1);
      calendarMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      paintCalendar();
    }, amount < 0 ? '上个月' : '下个月');
  }
  paintCalendar();
  target(events, '25:20731', () => go('monitor-events-collapsed'), '收起时间轴');
  const collapsed = phone.querySelector('#monitor-events-collapsed');
  target(collapsed, '97:54931', () => go('monitor-events'), '展开时间轴');
  target(collapsed, '97:54517', () => openEventPanel(collapsed, 'date'), '选择日期');
  target(collapsed, '97:54925', () => openEventPanel(collapsed, 'date'), '选择日期');
  target(collapsed, '97:54930', () => openEventPanel(collapsed, 'filter'), '筛选动态');
  const filterPage = phone.querySelector('#monitor-event-filter');
  target(filterPage, '97:54117', () => go('monitor-event-date'), '选择日期');
  target(filterPage, '97:54122', () => go('monitor-events'), '收起筛选');
  const filterLabels = ['全部动态', '宝宝哭声', '检测到趴睡', '面部可能被遮挡', '靠近围栏边界', '睡眠检测', '离开围栏'];
  filterPage.querySelectorAll('[data-name="选项"]').forEach(option => {
    const label = filterLabels.find(value => option.textContent.trim() === value);
    if (!label) return;
    option.dataset.hotspot = ''; option.setAttribute('role', 'checkbox'); option.tabIndex = 0;
    const choose = () => {
      const state = readMonitorState();
      const selected = Array.isArray(state.eventFilters) ? state.eventFilters : (state.eventFilter === '全部动态' ? [] : [state.eventFilter]);
      const next = label === '全部动态' ? [] : selected.includes(label) ? selected.filter(item => item !== label) : [...selected, label];
      updateMonitorState({ eventFilters: next, eventFilter: next.length ? next[0] : '全部动态' });
      refreshMonitorScreen('monitor-event-filter', filterPage);
      if (activeEventPanel) {
        refreshMonitorScreen('monitor-event-filter', activeEventPanel.panel);
        refreshMonitorScreen(activeEventPanel.owner.id, activeEventPanel.owner);
      }
    };
    option.addEventListener('click', choose);
    option.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); }
    });
  });
  const filterPanel = filterPage.querySelector('[data-node-id="97:54124"]');
  const panelSources = { date: calendarPanel, filter: filterPanel };
  const panelHomes = new Map(Object.values(panelSources).map(panel => {
    const placeholder = document.createComment('event panel');
    panel.before(placeholder);
    return [panel, placeholder];
  }));
  let activeEventPanel;
  function closeEventPanel(update = false) {
    if (!activeEventPanel) return;
    const { owner, panel, shade } = activeEventPanel;
    activeEventPanel = null;
    closeMonitorEventPanel = null;
    panelHomes.get(panel).after(panel);
    panel.classList.remove('monitor-event-inline-panel');
    panel.style.removeProperty('top');
    shade.remove();
    if (update) refreshMonitorScreen(owner.id, owner);
  }
  function openEventPanel(owner, kind) {
    if (activeEventPanel?.owner === owner && activeEventPanel.kind === kind) {
      closeEventPanel(true);
      return;
    }
    closeEventPanel(true);
    closeMonitorEventMenu?.();
    const panel = panelSources[kind];
    const date = owner.querySelector(owner === events ? '[data-node-id="97:45048"]' : '[data-node-id="97:54925"]');
    const header = date.parentElement;
    const frame = owner.getBoundingClientRect();
    const scale = frame.width / owner.offsetWidth || 1;
    const top = (header.getBoundingClientRect().bottom - frame.top) / scale;
    const shade = document.createElement('div');
    shade.className = 'monitor-event-inline-shade';
    shade.style.top = `${top}px`;
    shade.addEventListener('click', () => closeEventPanel(true));
    panel.classList.add('monitor-event-inline-panel');
    panel.style.top = `${top}px`;
    owner.append(shade, panel);
    activeEventPanel = { owner, kind, panel, shade };
    closeMonitorEventPanel = closeEventPanel;
    if (kind === 'date') calendar.refreshCalendar();
    else refreshMonitorScreen('monitor-event-filter', panel);
  }
  for (const [index, id, label] of [[0, '97:45060', '宝宝哭闹'], [1, '97:45067', '靠近围栏'], [2, '97:45074', '宝宝醒来']]) {
    target(events, id, () => selectOverviewEvent(index), `播放${label}事件`);
  }
  mountMonitorEventMenu(events, eventList, ['97:45066', '97:45073', '97:45084']);
  mountMonitorEventMenu(collapsed, collapsed.querySelector('.monitor-scroll'), ['97:54535', '97:54542', '97:54553']);
  for (const [route, prefix, pauseTarget, overlayId, playId] of [
    ['monitor-event-playing', 'I97:55266', 'monitor-event-ended', '97:55681', 'node-23_13434'],
    ['monitor-event-ended', 'I97:55772', 'monitor-event-playing', '97:55773', 'node-23_13425'],
    ['monitor-event-next', 'I97:56112', 'monitor-event-ended', '97:56113', 'node-23_13434'],
  ]) {
    const page = phone.querySelector(`#${route}`);
    const imageSlot = page.querySelector('[data-name="看护器详情卡片"] [data-name="看护器图片"]');
    if (imageSlot && !sharedReplayVideo) {
      const video = document.createElement('video');
      sharedReplayVideo = video;
      video.className = 'monitor-replay-video';
      video.src = 'assets/monitor/event-replay.mp4';
      video.preload = 'none'; video.muted = true; video.playsInline = true;
      imageSlot.append(video);
      video.addEventListener('ended', () => {
        const activeRoute = video.closest('.monitor-page')?.id;
        if (location.hash !== `#${activeRoute}` || activeRoute === 'monitor-event-ended') return;
        const state = readMonitorState();
        if (state.selectedEvent === 0 && !state.deletedEvents.includes(1)) startReplay(1);
        else {
          updateMonitorState({ replayElapsed: Math.min(video.duration, 2) * 1000, replayDuration: Math.min(video.duration, 2) * 1000, replayStartedAt: null, replayFinished: true });
          go('monitor-event-ended');
        }
      });
    }
    target(page, `${prefix};97:45061`, () => startReplay(0), '从头播放宝宝在哭闹');
    const togglePlayback = route === 'monitor-event-ended' ? resumeReplay : pauseReplay;
    target(page, `${prefix};97:45086;7584:160983`, togglePlayback, route === 'monitor-event-ended' ? '播放' : '暂停');
    const overlay = page.querySelector(`[data-node-id="${overlayId}"]`);
    if (overlay) {
      target(overlay, playId, togglePlayback, route === 'monitor-event-ended' ? '播放' : '暂停');
      target(overlay, 'node-23_13421', () => startReplay(0), '上一条');
      target(overlay, 'node-23_13451', () => startReplay(1), '下一条');
      const axis = overlay.querySelector('[data-node-id="97:55685"], [data-node-id="97:55777"], [data-node-id="97:56117"]');
      const strip = overlay.querySelector('[data-node-id="97:55687"], [data-node-id="97:55779"], [data-node-id="97:56119"]');
      if (axis && strip) {
        axis.dataset.hotspot = ''; axis.setAttribute('role', 'slider'); axis.setAttribute('aria-label', '拖动时间轴'); axis.tabIndex = 0;
        let drag = null;
        const move = value => {
          const offset = Math.max(-180, Math.min(180, value));
          strip.querySelectorAll(':scope > *').forEach(child => { child.style.translate = `${offset}px 0`; });
          axis.setAttribute('aria-valuenow', String(Math.round(offset)));
          return offset;
        };
        const originalStrip = strip.innerHTML;
        const fenceStrip = route === 'monitor-event-ended'
          ? phone.querySelector('#monitor-event-next [data-node-id="97:56119"]')?.innerHTML : null;
        axis.restoreTimeline = () => {
          const state = readMonitorState();
          const fence = state.selectedEvent === 1;
          if (fenceStrip && axis.dataset.timelineEvent !== String(fence)) {
            strip.innerHTML = fence ? fenceStrip : originalStrip;
            axis.dataset.timelineEvent = String(fence);
          }
          move((state.replayOffset || 0) + (fence ? -23 * replayProgress(state) : 5 - replayProgress(state) * 10));
        };
        axis.moveTimeline = move;
        axis.addEventListener('pointerdown', event => {
          const state = readMonitorState();
          drag = { x: event.clientX, offset: (state.replayOffset || 0) + (state.selectedEvent === 1 ? -23 * replayProgress(state) : 5 - replayProgress(state) * 10), progress: replayProgress(state) };
          axis.dataset.dragging = 'true';
          axis.setPointerCapture(event.pointerId);
        });
        axis.addEventListener('pointermove', event => {
          if (!drag) return;
          const scale = document.getElementById('phone').getBoundingClientRect().width / 375;
          move(drag.offset + (event.clientX - drag.x) / scale);
        });
        const finish = event => {
          if (!drag) return;
          const scale = document.getElementById('phone').getBoundingClientRect().width / 375;
          const state = readMonitorState();
          const delta = (event.clientX - drag.x) / scale;
          const progress = Math.max(0, Math.min(1, drag.progress - delta / (state.selectedEvent === 1 ? 23 : 10)));
          const video = replayVideo();
          const duration = video && Number.isFinite(video.duration) ? Math.min(video.duration, 2) : (state.replayDuration || 0) / 1000;
          if (video && duration) video.currentTime = progress * duration;
          updateMonitorState({ replayElapsed: progress * duration * 1000, replayFinished: false });
          move((state.replayOffset || 0) + (state.selectedEvent === 1 ? -23 * progress : 5 - progress * 10));
          delete axis.dataset.dragging;
          drag = null;
        };
        axis.addEventListener('pointerup', finish); axis.addEventListener('pointercancel', finish);
        axis.addEventListener('keydown', event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          const video = replayVideo();
          if (!video || !Number.isFinite(video.duration)) return;
          video.currentTime = Math.max(0, Math.min(Math.min(video.duration, 2), video.currentTime + (event.key === 'ArrowLeft' ? -1 : 1)));
          updateMonitorState({ replayElapsed: video.currentTime * 1000, replayFinished: false });
          axis.restoreTimeline();
        });
      }
    }
  }
  target(phone.querySelector('#monitor-event-ended'), '97:56109', () => startReplay(1), '查看下一条动态');
  target(phone.querySelector('#monitor-event-next'), '97:56174', () => startReplay(0), '查看上一条动态');
  target(phone.querySelector('#monitor-album'), '100:69355', () => {
    updateMonitorState({ selectedAlbumPhoto: null, albumReturn: 'monitor-album' }); go('monitor-album-item');
  }, '查看瞬间');
  const gridPhotos = albumPhotos(phone.querySelector('#monitor-album-grid'));
  gridPhotos.slice(0, 1).forEach((photo, index) => {
    photo.dataset.hotspot = ''; photo.setAttribute('role', 'button'); photo.tabIndex = 0;
    photo.setAttribute('aria-label', `查看照片 ${index + 1}`);
    const open = () => { updateMonitorState({ selectedAlbumPhoto: index, albumReturn: 'monitor-album-grid' }); go('monitor-album-item'); };
    photo.addEventListener('click', open);
    photo.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
  const albumItemBack = phone.querySelector('#monitor-album-item [data-name="icon_24px/箭头"]');
  if (albumItemBack) {
    albumItemBack.dataset.hotspot = '';
    albumItemBack.setAttribute('role', 'button'); albumItemBack.setAttribute('aria-label', '返回相册'); albumItemBack.tabIndex = 0;
    albumItemBack.addEventListener('click', () => go(readMonitorState().albumReturn || 'monitor-album'));
    albumItemBack.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); go(readMonitorState().albumReturn || 'monitor-album'); }
    });
  }
  const albumItem = phone.querySelector('#monitor-album-item');
  target(albumItem, '31:42429', () => showMonitorToast(albumItem, '已保存'), '下载瞬间');
  const albumList=phone.querySelector('#monitor-album'), albumGrid=phone.querySelector('#monitor-album-grid');
  for (const [page, selector, route] of [[albumList,'I100:69413;7900:200654','monitor-album-grid'],[albumGrid,'I100:69677;7900:200654','monitor-album']]) {
    const group=page.querySelector(`[data-node-id="${selector}"]`), icon=group?.firstElementChild;
    if(icon){icon.dataset.hotspot='';icon.setAttribute('role','button');icon.setAttribute('aria-label','切换相册视图');icon.tabIndex=0;icon.addEventListener('click',event=>{event.stopPropagation();go(route);});icon.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();icon.click();}});}
  }
  const albumHero=albumList.querySelector('[data-node-id="100:69355"]');
  const albumDots=albumList.querySelector('[data-node-id="100:69387"]');
  if(albumHero&&albumDots){const dots=albumDots.cloneNode(true);dots.removeAttribute('data-node-id');dots.setAttribute('aria-hidden','true');albumHero.append(dots);}
  textTarget(phone.querySelector('#monitor-album'), '管理', () => go('monitor-album-grid'));
  textTarget(phone.querySelector('#monitor-album-grid'), '管理', () => go('monitor-album-manage'));
  textTarget(phone.querySelector('#monitor-album-manage'), '取消', () => go('monitor-album-grid'));
  const albumDate = phone.querySelector('#monitor-album-date');
  const wheel = albumDate.querySelector('[data-node-id="I31:41606;499:19827"]');
  const wheelColumns = [
    createAlbumDateColumn(2000, 2040, '年', '选择年份'),
    createAlbumDateColumn(1, 12, '月', '选择月份'),
  ];
  if (wheel) {
    wheel.classList.add('album-date-wheel');
    wheel.replaceChildren(...wheelColumns.map(({ column }) => column));
  }
  albumDate.refreshAlbumWheel = () => {
    const values = readMonitorState().albumMonth.split('-').map(Number);
    wheelColumns.forEach(({ restore }, index) => restore(values[index]));
  };
  const monthPanel = albumDate.querySelector('[data-node-id="31:41606"]');
  const monthHome = document.createComment('album month panel');
  monthPanel.before(monthHome);
  const monthShade = document.createElement('div');
  monthShade.className = 'monitor-album-month-shade';
  function closeMonthPicker() {
    monthHome.after(monthPanel);
    monthPanel.classList.remove('monitor-album-month-panel');
    monthShade.remove();
    closeAlbumMonthPicker = null;
  }
  function openMonthPicker() {
    albumDate.refreshAlbumWheel();
    monthPanel.classList.add('monitor-album-month-panel');
    albumList.append(monthShade, monthPanel);
    closeAlbumMonthPicker = closeMonthPicker;
  }
  monthShade.addEventListener('click', closeMonthPicker);
  target(albumList, '31:43289', openMonthPicker, '选择月份');
  textTarget(albumDate, '取消', () => closeAlbumMonthPicker ? closeMonthPicker() : go('monitor-album'));
  textTarget(albumDate, '下一步', () => {
    const [year, month] = wheelColumns.map(({ readValue }) => readValue());
    updateMonitorState({ albumMonth: `${year}-${String(month).padStart(2, '0')}`, albumJump: true });
    if (closeAlbumMonthPicker) {
      closeMonthPicker();
      refreshMonitorScreen('monitor-album', albumList);
      const targetId = { '2026-07': '100:69341', '2026-06': '100:69391', '2026-05': '100:71096', '2026-04': '100:71127' }[readMonitorState().albumMonth];
      const item = targetId && albumList.querySelector(`[data-node-id="${targetId}"]`);
      if (item) albumList.querySelector('.monitor-scroll').scrollTop = item.offsetTop;
      updateMonitorState({ albumJump: false });
    } else go('monitor-album');
  });
  const manage = phone.querySelector('#monitor-album-manage');
  const photos = albumPhotos(manage);
  const selectedBadge = phone.querySelector('#monitor-album-selected [data-name="icon_20px/选择图片数量"]');
  photos.forEach((photo, index) => {
    photo.dataset.monitorPhoto = String(index);
    photo.dataset.hotspot = '';
    photo.setAttribute('role', 'button'); photo.tabIndex = 0;
    if (selectedBadge) {
      const badge = selectedBadge.cloneNode(true);
      badge.dataset.monitorSelection = '';
      badge.hidden = true;
      photo.append(badge);
    }
    const select = () => {
      updateMonitorState(state => {
        const selection = new Set(state.selectedPhotos);
        selection.has(index) ? selection.delete(index) : selection.add(index);
        state.selectedPhotos = [...selection];
        return state;
      });
      refreshMonitorScreen('monitor-album-manage');
    };
    photo.addEventListener('click', select);
    photo.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); }
    });
  });
  const deletePhotos = () => {
    const state = readMonitorState();
    if (!state.selectedPhotos.length) return;
    const before = new Map(photos.filter(photo => !photo.hidden).map(photo => [photo, photo.getBoundingClientRect()]));
    updateMonitorState(current => {
      current.deletedPhotos = [...new Set([...current.deletedPhotos, ...current.selectedPhotos])];
      current.selectedPhotos = [];
      return current;
    });
    refreshMonitorScreen('monitor-album-manage');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const scale = document.getElementById('phone').getBoundingClientRect().width / 375;
      photos.filter(photo => !photo.hidden).forEach(photo => {
        const old = before.get(photo), next = photo.getBoundingClientRect();
        if (!old) return;
        const x = (old.left - next.left) / scale, y = (old.top - next.top) / scale;
        if (x || y) photo.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'translate(0, 0)' }], { duration: 240, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      });
    }
  };
  target(manage, 'I105:78366;404:9768', deletePhotos, '批量删除');
  target(manage, 'I105:78366;404:9767', () => {
    if (!readMonitorState().selectedPhotos.length || manage.dataset.downloading) return;
    manage.dataset.downloading='true'; showMonitorToast(manage, '正在保存照片…');
    setTimeout(()=>{delete manage.dataset.downloading;if(location.hash!=='#monitor-album-manage')return;updateMonitorState({selectedPhotos:[]});go('monitor-album-grid');setTimeout(()=>{if(location.hash==='#monitor-album-grid')showMonitorToast(phone.querySelector('#monitor-album-grid'),'已保存');},100);},700);
  }, '批量下载');
  // Connect explicit Figma canvas links using their original tap-region nodes.
  for (const [from, id, to, label] of [
    ['monitor-fullscreen', '20:9000', 'monitor-detail', '退出全屏'],
    ['monitor-record-confirm', '105:78234', 'monitor-recording', '开始录像'],
    ['monitor-sleep-confirm', '19:14362', 'monitor-sleep', '确认休眠'],
    ['monitor-sleep', '19:14364', 'monitor-detail', '唤醒看护器'],
    ['monitor-report', '95:37083', 'monitor-report-info', '查看报告说明'],
    ['monitor-report-info', '25:23443', 'monitor-report', '关闭说明'],
    ['monitor-album-saved', '31:42431', 'monitor-album', '返回相册'],
    ['monitor-album-grid', '31:42441', 'monitor-album-manage', '管理相册'],
    ['monitor-ai-care', '31:45738', 'monitor-tracking', '追踪看护'],
  ]) {
    const page = phone.querySelector(`#${from}`);
    target(page, id, () => {
      if (to === 'monitor-recording') updateMonitorState({ recordingUntil: Date.now() + 10000 });
      if (to === 'monitor-sleep') updateMonitorState({ sleeping: true });
      if (from === 'monitor-sleep') updateMonitorState({ sleeping: false });
      go(to);
    }, label);
  }
  for (const [route, fallback] of Object.entries({
    'monitor-events': 'monitor-detail', 'monitor-events-collapsed': 'monitor-detail', 'monitor-report': 'monitor-detail',
    'monitor-album': 'monitor-detail', 'monitor-album-grid': 'monitor-album', 'monitor-album-manage': 'monitor-album-grid',
    'monitor-settings': 'monitor-detail', 'monitor-ai-care': 'monitor-settings',
    'monitor-tracking': 'monitor-ai-care', 'monitor-event-date': 'monitor-detail',
    'monitor-event-filter': 'monitor-detail', 'monitor-album-date': 'monitor-album',
    'monitor-event-playing': 'monitor-detail', 'monitor-event-ended': 'monitor-detail',
    'monitor-event-next': 'monitor-detail', 'monitor-album-item': 'monitor-album',
    'monitor-music': 'monitor-detail', 'monitor-music-playing': 'monitor-detail',
    'monitor-music-single': 'monitor-detail', 'monitor-music-timer': 'monitor-detail',
    'monitor-music-timed': 'monitor-detail',
  })) target(phone.querySelector(`#${route}`), '1:604', () => go(fallback), '返回');
  return { frames, target, go, readMonitorState, updateMonitorState };
}

function mountMonitorEventMenu(page, scroller, controls) {
  const menu = document.createElement('div');
  menu.className = 'monitor-event-menu';
  menu.hidden = true;
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', '动态操作');
  menu.innerHTML = withIcons(`
    <button type="button"><img src="assets/monitor/4e8d47dd5f5fe4d0.svg" alt="">下载</button>
    <button type="button" class="monitor-event-delete"><img src="assets/monitor/2a035b258c6ce6fb.svg" alt="">删除</button>`);
  page.append(menu);
  const [download, remove] = menu.querySelectorAll('button');
  let active;

  function close(restoreFocus = false) {
    if (!active) return;
    const { trigger } = active;
    active = null;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    closeMonitorEventMenu = null;
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function position() {
    if (!active) return;
    const frame = page.getBoundingClientRect();
    const list = scroller.getBoundingClientRect();
    const anchor = active.trigger.getBoundingClientRect();
    if (anchor.top >= list.bottom || anchor.bottom <= list.top) {
      close();
      return;
    }
    const scale = frame.width / page.offsetWidth || 1;
    const row = active.trigger.parentElement.getBoundingClientRect();
    const right = Math.max(12, (frame.right - row.right) / scale);
    const below = (anchor.bottom - frame.top) / scale + 10;
    const above = (anchor.top - frame.top) / scale - menu.offsetHeight - 8;
    const top = below + menu.offsetHeight <= page.clientHeight - 12 ? below : Math.max(12, above);
    Object.assign(menu.style, { right: `${right}px`, top: `${top}px` });
  }

  controls.forEach((id, index) => {
    const trigger = page.querySelector(`[data-node-id="${id}"]`);
    if (!trigger) return;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    target(page, id, () => {
      if (active?.trigger === trigger) { close(true); return; }
      closeMonitorEventMenu?.();
      active = { trigger, index };
      closeMonitorEventMenu = close;
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      position();
      if (!menu.hidden) download.focus({ preventScroll: true });
    }, '更多操作');
  });

  scroller.addEventListener('scroll', position, { passive: true });
  page.addEventListener('click', event => {
    if (!active || menu.contains(event.target)) return;
    if (controls.some(id => event.target.closest(`[data-node-id="${id}"]`))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    close();
  }, true);
  page.addEventListener('keydown', event => {
    if (!active || event.key !== 'Escape') return;
    event.preventDefault();
    close(true);
  });
  download.addEventListener('click', () => {
    close(true);
    showMonitorToast(page, '已保存至手机相册');
  });
  remove.addEventListener('click', () => {
    const index = active?.index;
    if (index === undefined) return;
    close();
    updateMonitorState(state => {
      if (!state.deletedEvents.includes(index)) state.deletedEvents.push(index);
      return state;
    });
    refreshMonitorScreen(page.id, page);
  });
}

function showMonitorToast(page, message) {
  page.querySelector('.monitor-dynamic-toast')?.remove();
  const toast=document.createElement('div'); toast.className='monitor-dynamic-toast'; toast.setAttribute('role','status'); toast.textContent=message; page.append(toast); setTimeout(()=>toast.remove(), 1600);
}
let loopIcons = {};
let monitorTimer;
let privacyRememberDraft = false;
let replayAnimation;
let sharedReplayVideo;
function eventFilterMatches(state, type) {
  const filters = Array.isArray(state.eventFilters) ? state.eventFilters : (state.eventFilter === '全部动态' ? [] : [state.eventFilter]);
  return filters.length === 0 || filters.includes(type);
}
function replayProgress(state) {
  const video = document.querySelector('.monitor-page:not([hidden]) .monitor-replay-video');
  if (video && Number.isFinite(video.duration) && video.duration > 0) return Math.min(1, video.currentTime / Math.min(video.duration, 2));
  return state.replayDuration ? Math.min(1, (state.replayElapsed || 0) / state.replayDuration) : 0;
}
function restoreReplayPosition(video, position, playing, isCurrent) {
  const playWhenReady = () => { if (playing && isCurrent()) video.play().catch(() => {}); };
  if (Math.abs(video.currentTime - position) < 0.05 && !video.seeking) {
    playWhenReady();
    return;
  }
  video.addEventListener('seeked', playWhenReady, { once: true });
  video.currentTime = position;
}
export function refreshMonitorScreen(route, page = document.getElementById(route)) {
  if (!page) return;
  const state = readMonitorState();
  const fencePausedPicture = page.querySelector('.monitor-fence-paused-picture');
  if (fencePausedPicture) fencePausedPicture.hidden = state.selectedEvent !== 1;
  page.querySelectorAll('.monitor-privacy-layer').forEach(layer => { layer.hidden = state.privacy !== 'blur'; });
  if (['monitor-control', 'monitor-record-confirm', 'monitor-recording', 'monitor-record-saved', 'monitor-capture'].includes(route)) {
    page.querySelectorAll('[data-node-id$="622:80887"] img').forEach(icon => {
      icon.src = artwork(state.privacy !== 'off' ? 'assets/monitor/e11e3c24d3f951b4.svg' : 'assets/monitor/bf7dc498fd5c5031.svg');
    });
  }
  if (route === 'monitor-detail') {
    page.querySelectorAll('.monitor-floating-screen, .monitor-floating-window').forEach(element => { element.hidden = !state.floatingWindow; });
    const subtitle = page.querySelector('[data-node-id="95:34654"] p');
    const title = page.querySelector('[data-node-id="95:34655"]');
    if (subtitle) subtitle.textContent = musicPlaybackTimer !== undefined ? '正在播放' : '上次播放';
    if (title) title.textContent = musicTracks[state.musicCategory]?.[state.musicTrack] ?? musicTracks[0][0];
    const switchNode = page.querySelector('[data-node-id="I95:34607;622:80894;622:80887"]');
    const switchImage = switchNode?.querySelector('img');
    const enabled = state.privacy !== 'off';
    if (switchImage) switchImage.src = artwork(enabled ? 'assets/monitor/e11e3c24d3f951b4.svg' : 'assets/monitor/bf7dc498fd5c5031.svg');
    if (switchNode) switchNode.setAttribute('aria-pressed', String(enabled));
    const region = page.querySelector('[data-node-id="1:6734"]');
    if (region) region.style.pointerEvents = enabled ? 'none' : '';
  }
  if (route === 'monitor-privacy-select') {
    const remember = page.querySelector('[data-node-id="I1:6989;499:19216"]');
    const rememberIcon = remember?.querySelector('img');
    if (rememberIcon) {
      rememberIcon.src = privacyRememberDraft ? 'assets/monitor/ad17b8f97aa0e8a0.svg' : 'assets/monitor/72c37d6a0a73ef61.svg';
      rememberIcon.style.clipPath = privacyRememberDraft ? 'circle(50% at 50% 50%)' : '';
    }
    if (remember) remember.setAttribute('aria-pressed', String(privacyRememberDraft));
    const choice = state.privacyChoice || 'blur';
    for (const [id, value] of [['1:6984', 'blur'], ['1:6987', 'full']]) {
      const option = page.querySelector(`[data-node-id="${id}"]`);
      const icon = option?.querySelector(':scope > div:last-child img');
      if (icon) {
        icon.src = value === choice ? 'assets/monitor/ad17b8f97aa0e8a0.svg' : 'assets/monitor/72c37d6a0a73ef61.svg';
        icon.style.clipPath = value === choice ? 'circle(50% at 50% 50%)' : '';
      }
      if (option) option.setAttribute('aria-pressed', String(value === choice));
    }
  }
  if (route === 'monitor-event-filter') {
    page.querySelectorAll('[data-name="选项"]').forEach(option => {
      const selectedFilters = Array.isArray(state.eventFilters) ? state.eventFilters : (state.eventFilter === '全部动态' ? [] : [state.eventFilter]);
      const label = option.textContent.trim();
      const selected = label === '全部动态' ? selectedFilters.length === 0 : selectedFilters.includes(label);
      option.dataset.checked = String(selected);
      option.setAttribute('aria-checked', String(selected));
    });
  }
  if (route === 'monitor-events') {
    const filterTypes = ['宝宝哭声', '靠近围栏边界', '睡眠检测'];
    ['97:45061', '97:45068', '97:45075'].forEach((id, index) => {
      const event = page.querySelector(`[data-node-id="${id}"]`);
      if (event) event.parentElement.hidden = state.deletedEvents.includes(index) ||
        !eventFilterMatches(state, filterTypes[index]);
    });
    page.refreshOverviewEvent();
    const title = page.querySelector('[data-node-id="I97:45056;4766:142166;3644:78076"]');
    if (title) title.textContent = state.eventFilters?.length > 1 ? state.eventFilters.join('、') : state.eventFilter;
    const date = page.querySelector('[data-node-id="97:45049"]');
    if (date) date.textContent = state.eventDate.replaceAll('-', '/');
  }
  if (['monitor-event-date','monitor-event-filter','monitor-events-collapsed'].includes(route)) {
    page.querySelectorAll('[data-node-id$=";97:45049"], [data-node-id="97:45049"], [data-node-id="97:54518"], [data-node-id="97:54926"], [data-node-id="97:54118"]').forEach(date => { date.textContent = state.eventDate.replaceAll('-', '/'); });
  }
  if (route === 'monitor-events-collapsed') {
    ['97:54529', '97:54536', '97:54543'].forEach((id, index) => {
      const row = page.querySelector(`[data-node-id="${id}"]`);
      if (row) row.hidden = state.deletedEvents.includes(index) ||
        !eventFilterMatches(state, ['宝宝哭声', '靠近围栏边界', '睡眠检测'][index]);
    });
  }
  if (route === 'monitor-album-grid' || route === 'monitor-album-manage') {
    if (route === 'monitor-album-manage') {
      const enabled = state.selectedPhotos.length > 0;
      for (const id of ['I105:78366;404:9767', 'I105:78366;404:9768']) {
        const button = page.querySelector(`[data-node-id="${id}"]`);
        if (button) { button.classList.toggle('monitor-action-enabled', enabled); button.setAttribute('aria-disabled', String(!enabled)); }
      }
    }
    const photos = albumPhotos(page);
    photos.forEach((photo, index) => {
      photo.hidden = state.deletedPhotos.includes(index);
      if (route === 'monitor-album-manage') photo.setAttribute('aria-pressed', state.selectedPhotos.includes(index) ? 'true' : 'false');
      const badge = photo.querySelector('[data-monitor-selection]');
      if (badge) {
        const order = state.selectedPhotos.indexOf(index);
        badge.hidden = order < 0;
        if (order >= 0) {
          const number = [...badge.querySelectorAll('*')].find(el => el.children.length === 0 && /^\d+$/.test(el.textContent.trim()));
          if (number) number.textContent = String(order + 1);
        }
      }
    });
  }
  if (route === 'monitor-album') {
    const [year, month] = state.albumMonth.split('-');
    const yearLabel = page.querySelector('[data-node-id="100:69334"]');
    const monthLabel = page.querySelector('[data-node-id="100:69338"]');
    if (yearLabel) yearLabel.textContent = year;
    if (monthLabel) monthLabel.textContent = month;
    // The two July entries and one June entry correspond to the two month groups
    // in the management view. Keep an entry while it still contains photos.
    for (const [id, indices] of [
      ['100:69341', [0]],
      ['100:69364', [1, 2, 3, 4, 5, 6, 7, 8]],
      ['100:69391', [9, 10, 11, 12, 13, 14, 15, 16, 17]],
    ]) {
      const entry = page.querySelector(`[data-node-id="${id}"]`);
      if (entry) entry.hidden = indices.every(index => state.deletedPhotos.includes(index));
    }
  }
  if (route === 'monitor-album-item') {
    const image = page.querySelector('[data-node-id="100:69472"] img');
    const counter = page.querySelector('[data-node-id="I100:69486;4506:172837;3644:78076"]');
    if (image) {
      if (Number.isInteger(state.selectedAlbumPhoto)) {
        const photos = albumPhotos(pages.get('monitor-album-grid'));
        const source = photos[state.selectedAlbumPhoto]?.querySelector('img[src$=".png"]');
        if (source) {
          image.src = source.getAttribute('src');
          Object.assign(image.style, { width: '100%', height: '100%', left: '0', top: '0', objectFit: 'cover' });
        }
        const available = photos.map((_, index) => index).filter(index => !state.deletedPhotos.includes(index));
        if (counter) counter.textContent = `${Math.max(1, available.indexOf(state.selectedAlbumPhoto) + 1)}/${available.length}`;
      } else {
        image.src = 'assets/monitor/f76b79ce1d1c2381.png';
        for (const property of ['width', 'height', 'left', 'top', 'objectFit']) image.style[property] = '';
        if (counter) counter.textContent = '1/3';
      }
    }
  }
  if (route.startsWith('monitor-music')) {
    const mode = Object.hasOwn(musicModes, state.musicLoop) ? state.musicLoop : 'list';
    const modeLabel = page.querySelector('[data-music-mode-label]');
    if (modeLabel && modeLabel.parentElement.dataset.musicMode !== mode) {
      const control = modeLabel.parentElement;
      control.dataset.musicMode = mode;
      modeLabel.textContent = musicModes[mode].label;
      if (control.matches('[role="button"]')) control.setAttribute('aria-label', modeLabel.textContent);
      const icon = modeLabel.nextElementSibling;
      if (icon && loopIcons[mode]) {
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = loopIcons[mode];
      }
    }
    const timerLabel = page.querySelector('[data-music-timer-label]');
    const timer = state.musicTimer;
    if (timerLabel) {
      timerLabel.textContent = timer === null ? '定时' : timer === 'sleep' ? '入睡后' : `${timer}分钟`;
      timerLabel.parentElement.setAttribute('aria-label', timer === null ? '定时' :
        timer === 'sleep' ? '定时，宝宝入睡后关闭' : `定时，${timer}分钟后关闭`);
    }
    page.refreshMusicTimerOptions?.(timer);
  }
  if (route.startsWith('monitor-music') && route !== 'monitor-music-timer-options') {
    page.refreshMusicTracks(state);
    const categories = ['摇篮曲', '欢快儿歌', '睡前小故事'];
    for (const element of page.querySelectorAll('p')) {
      const index = categories.indexOf(element.textContent.trim());
      if (index < 0) continue;
      const selected = index === state.musicCategory;
      element.style.fontSize = selected ? '18px' : '14px';
      element.style.color = selected ? '#111' : '#999';
      element.style.fontFamily = selected ? "'PingFang SC:Medium', sans-serif" : "'PingFang SC:Regular', sans-serif";
      element.setAttribute('aria-pressed', String(selected));
    }
  }
  if (route === 'monitor-tracking') {
    for (const [id, key, defaultValue] of [
      ['100:72783', 'capture', true], ['100:72785', 'follow', true],
      ['100:72787', 'detectionFrame', true], ['100:72789', 'fence', false],
    ]) {
      const control = page.querySelector(`[data-node-id="${id}"]`);
      const checked = state.settings[key] ?? defaultValue;
      if (control) {
        control.dataset.checked = String(checked);
        control.setAttribute('aria-checked', String(checked));
      }
    }
  }
}
export function enterMonitorScreen(route) {
  closeAlbumMonthPicker?.();
  closeMonitorEventMenu?.();
  closeMonitorEventPanel?.();
  clearTimeout(monitorTimer);
  cancelAnimationFrame(replayAnimation);
  if (route !== 'monitor-events' && !Object.hasOwn(guideFrames, route)) pages.get('monitor-events')?.stopOverviewPlayback?.();
  document.querySelectorAll('.monitor-timer-dialog').forEach(dialog => { dialog.hidden = true; });
  document.querySelectorAll('.monitor-replay-video').forEach(video => video.pause());
  if (!route.startsWith('monitor-')) return;
  if (['monitor-event-playing', 'monitor-event-next', 'monitor-event-ended'].includes(route) && sharedReplayVideo) {
    const slot = document.querySelector(`#${route} [data-name="看护器详情卡片"] [data-name="看护器图片"]`);
    if (slot && sharedReplayVideo.parentElement !== slot) slot.append(sharedReplayVideo);
  }
  if (route === 'monitor-privacy-select') privacyRememberDraft = !!readMonitorState().privacyRemember;
  refreshMonitorScreen(route);
  const toastRoutes = ['monitor-capture', 'monitor-record-saved', 'monitor-event-saved', 'monitor-album-saved', 'monitor-album-downloaded', 'monitor-music-timed'];
  if (toastRoutes.includes(route)) {
    const toast = document.querySelector(`#${route} [data-name="操作提示"]`);
    if (toast) {
      toast.style.display = '';
      toast.classList.remove('monitor-toast-fading');
      void toast.offsetWidth;
      toast.classList.add('monitor-toast-fading');
    }
  }
  document.querySelector(`#${route} [aria-label="拖动时间轴"]`)?.restoreTimeline?.();
  if (route === 'monitor-event-date') document.getElementById(route)?.refreshCalendar?.();
  if (route === 'monitor-album-date') document.getElementById(route)?.refreshAlbumWheel?.();
  const scroller = document.querySelector(`#${route} .monitor-scroll`);
  if (scroller) scroller.scrollTop = readMonitorState().scroll[route] || 0;
  if (route === 'monitor-album' && readMonitorState().albumJump) {
    const state = readMonitorState();
    const targetId = { '2026-07': '100:69341', '2026-06': '100:69391', '2026-05': '100:71096', '2026-04': '100:71127' }[state.albumMonth];
    const item = targetId && scroller?.querySelector(`[data-node-id="${targetId}"]`);
    // The timeline starts just below the fade. Entry offsets are relative to it.
    if (item) scroller.scrollTop = item.offsetTop;
    updateMonitorState({ albumJump: false });
  }
  if (route === 'monitor-music-timed') {
    const toast = document.querySelector('#monitor-music-timed [data-node-id="99:67321"]');
    if (toast) {
      toast.style.display = '';
      monitorTimer = setTimeout(() => { toast.style.display = 'none'; }, 1000);
    }
  }
  if (['monitor-event-playing', 'monitor-event-next', 'monitor-event-ended'].includes(route)) {
    const video = document.querySelector(`#${route} .monitor-replay-video`);
    const playing = route !== 'monitor-event-ended';
    if (video) {
      const restore = () => {
        if (location.hash !== `#${route}` || !Number.isFinite(video.duration)) return;
        const state = readMonitorState();
        const duration = Math.min(video.duration, 2);
        const position = state.replayFinished ? duration : Math.min(duration, (state.replayElapsed || 0) / 1000);
        updateMonitorState({ replayDuration: duration * 1000 });
        restoreReplayPosition(video, position, playing, () => location.hash === `#${route}`);
      };
      if (video.readyState >= 1) restore();
      else { video.addEventListener('loadedmetadata', restore, { once: true }); if(video.networkState!==2)video.load(); }
      if (playing) {
        let lastSaved = 0;
        const tick = timestamp => {
          if (location.hash !== `#${route}`) return;
          if (!video.paused && !video.seeking && video.currentTime >= Math.min(video.duration, 2)) { video.pause(); video.dispatchEvent(new Event('ended')); return; }
          const state = readMonitorState();
          const axis = document.querySelector(`#${route} [aria-label="拖动时间轴"]`);
          if (axis && !axis.dataset.dragging) axis.moveTimeline?.((state.replayOffset || 0) + (state.selectedEvent === 1 ? -23 * replayProgress(state) : 5 - replayProgress(state) * 10));
          if (!video.paused && !video.seeking && timestamp - lastSaved >= 250) {
            updateMonitorState({ replayElapsed: video.currentTime * 1000, replayDuration: Math.min(video.duration, 2) * 1000 });
            lastSaved = timestamp;
          }
          replayAnimation = requestAnimationFrame(tick);
        };
        replayAnimation = requestAnimationFrame(tick);
      }
    }
  } else if (route === 'monitor-recording') {
    const label = document.querySelector('#monitor-recording [data-node-id="I97:40995;7798:137512"]');
    const tick = () => { if (location.hash !== '#monitor-recording') return; const elapsed = Math.max(0, 10 - Math.ceil(((readMonitorState().recordingUntil || Date.now()) - Date.now()) / 1000)); if (label) label.textContent = `00:00:${String(elapsed).padStart(2,'0')}`; requestAnimationFrame(tick); }; tick();
    const remaining = Math.max(0, (readMonitorState().recordingUntil || Date.now()) - Date.now());
    monitorTimer = setTimeout(() => {
      updateMonitorState({ recordingUntil: null });
      location.hash = 'monitor-record-saved';
    }, remaining);
  } else if (route === 'monitor-album-downloading') {
    monitorTimer = setTimeout(() => { location.hash = 'monitor-album-downloaded'; }, 1200);
  } else if (route === 'monitor-album-downloaded') {
    monitorTimer = setTimeout(() => { location.hash = 'monitor-album-grid'; }, 1000);
  } else if (route === 'monitor-event-saved') {
    monitorTimer = setTimeout(() => { location.hash = 'monitor-events'; }, 1000);
  } else if (route === 'monitor-album-saved') {
    monitorTimer = setTimeout(() => { location.hash = 'monitor-album-item'; }, 1000);
  } else if (route === 'monitor-capture' || route === 'monitor-record-saved') {
    monitorTimer = setTimeout(() => { location.hash = 'monitor-detail'; }, 1000);
  }
}
