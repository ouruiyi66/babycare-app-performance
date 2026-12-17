const firstMinute = 12 * 60;
const lastMinute = 14 * 60;
const focusMinute = 13 * 60 + 7;
const pixelsPerMinute = 24;
const pixelsPerPlaybackSecond = 4;
const selector = id => `[data-node-id="I97:45086;${id}"]`;
const offsetAt = minute => (minute - focusMinute) * pixelsPerMinute;
const leftAt = offset => `calc(50% - 0.5px + ${offset}px)`;
const earliest = offsetAt(firstMinute);
const latest = offsetAt(lastMinute);

export function formatMonitorTime(minute) {
  return [Math.floor(minute / 60), minute % 60].map(value => String(value).padStart(2, '0')).join(':');
}

export function mountMonitorEventTimeline(axis, video, events, { onSeekEvent, onPlaybackEnd }) {
  const needle = axis.querySelector(selector('173:20670'));
  const track = document.createElement('div');
  track.className = 'monitor-overview-track';
  track.setAttribute('aria-hidden', 'true');
  axis.querySelectorAll(
    '[data-node-id$=";173:20627"], [data-node-id$=";173:20660"], [data-node-id$=";173:20661"], ' +
    '[data-node-id$=";173:20662"], [data-node-id$=";173:20663"], [data-node-id$=";173:20664"], ' +
    '[data-node-id$=";173:20665"], [data-node-id$=";173:20666"], [data-node-id$=";173:20667"], ' +
    '[data-node-id$=";173:20669"], [data-node-id$=";7247:48558"], [data-node-id$=";7988:112273"]'
  ).forEach(part => part.remove());

  for (let minute = firstMinute; minute <= lastMinute; minute++) {
    const eventTime = events.some(event => event.minute === minute);
    const showLabel = eventTime || (minute % 5 === 0 && events.every(event => Math.abs(event.minute - minute) > 1));
    const tick = document.createElement('span');
    tick.className = 'monitor-overview-tick';
    tick.style.left = leftAt(offsetAt(minute));
    track.append(tick);
    if (showLabel) {
      const label = document.createElement('span');
      label.className = 'monitor-overview-time';
      label.style.left = tick.style.left;
      label.textContent = formatMonitorTime(minute);
      track.append(label);
    }
  }
  const segments = events.map((event, index) => {
    const start = offsetAt(event.minute);
    const width = event.duration * pixelsPerPlaybackSecond / 1000;
    const marker = document.createElement('span');
    marker.className = 'monitor-overview-event-marker';
    marker.style.left = leftAt(start);
    marker.style.width = `${width}px`;
    marker.dataset.eventTime = formatMonitorTime(event.minute);
    marker.hidden = true;
    track.append(marker);
    return { ...event, index, start, end: start + width, marker };
  });
  axis.prepend(track);
  axis.dataset.hotspot = '';
  axis.tabIndex = 0;
  axis.setAttribute('role', 'slider');
  axis.setAttribute('aria-label', '拖动看护时间轴');
  axis.setAttribute('aria-valuemin', String(firstMinute));
  axis.setAttribute('aria-valuemax', String(lastMinute));

  let position = 0;
  let selected = null;
  let playing = false;
  let frame = 0;
  let lastTick = null;
  let drag = null;
  let seekProgress = null;
  let playingRequest = false;
  let mediaUnavailable = false;
  const withinSelected = () => selected && position >= selected.start && position <= selected.end;

  function syncVideo(seek = false) {
    if (!selected?.clip || !withinSelected() || mediaUnavailable) {
      seekProgress = null;
      video.hidden = true;
      if (!video.paused || playingRequest) video.pause();
      return;
    }
    const shouldPlay = playing && !drag && position < selected.end;
    if (!shouldPlay && (!video.paused || playingRequest)) video.pause();
    if (seek) seekProgress = (position - selected.start) / (selected.end - selected.start);
    if (video.seeking) return;
    if (seekProgress !== null && Number.isFinite(video.duration)) {
      const targetTime = Math.min(seekProgress * video.duration, Math.max(0, video.duration - .01));
      seekProgress = null;
      if (Math.abs(video.currentTime - targetTime) > .001) {
        video.currentTime = targetTime;
        return;
      }
    }
    if (video.readyState >= 2) video.hidden = false;
    if (!shouldPlay || !video.paused || playingRequest) return;
    playingRequest = true;
    video.play().catch(error => {
      if (error.name !== 'AbortError') {
        mediaUnavailable = true;
        video.hidden = true;
      }
    }).finally(() => { playingRequest = false; });
  }

  function moveTo(offset, seek = false) {
    position = Math.max(earliest, Math.min(latest, offset));
    track.style.translate = `${-position}px 0`;
    const minute = Math.floor(focusMinute + position / pixelsPerMinute);
    const value = String(minute);
    if (axis.getAttribute('aria-valuenow') !== value) {
      axis.setAttribute('aria-valuenow', value);
      axis.setAttribute('aria-valuetext', formatMonitorTime(minute));
    }
    syncVideo(seek);
  }

  function tick(now) {
    if (!playing) return;
    const elapsed = lastTick === null ? 0 : Math.min(now - lastTick, 100);
    lastTick = now;
    if (!drag && selected) {
      const { start, end, clip, duration, pictureReady } = selected;
      if (clip && !mediaUnavailable) {
        if (video.ended && seekProgress === null) moveTo(end);
        else if (seekProgress === null && !video.paused && !video.seeking && Number.isFinite(video.duration)) {
          moveTo(start + Math.min(1, video.currentTime / video.duration) * (end - start));
        } else syncVideo();
      } else if (pictureReady()) {
        const playbackDuration = clip ? 3000 : duration;
        moveTo(Math.min(end, position + elapsed * (end - start) / playbackDuration));
      }
    }
    if (selected && position >= selected.end) onPlaybackEnd();
    else frame = requestAnimationFrame(tick);
  }

  function setPlaying(active) {
    playing = active && selected !== null;
    lastTick = null;
    cancelAnimationFrame(frame);
    if (playing && (!withinSelected() || position >= selected.end)) moveTo(selected.start, true);
    else syncVideo();
    if (playing) frame = requestAnimationFrame(tick);
  }

  video.addEventListener('loadedmetadata', () => {
    const clip = segments.find(segment => segment.clip);
    if (clip && Number.isFinite(video.duration)) video.playbackRate = video.duration / (clip.duration / 1000);
    syncVideo();
  });
  video.addEventListener('loadeddata', () => syncVideo());
  video.addEventListener('seeked', () => syncVideo());
  video.addEventListener('error', () => { mediaUnavailable = true; video.hidden = true; });

  function seekTo(offset) {
    const segment = segments.find(entry => !entry.marker.hidden && offset >= entry.start && offset <= entry.end);
    if (segment && segment !== selected) {
      selected = segment;
      onSeekEvent(segment.index);
    }
    moveTo(offset, true);
  }

  axis.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, position, moved: false };
    axis.setPointerCapture(event.pointerId);
    syncVideo();
  });
  const distance = clientX => (clientX - drag.x) / (axis.getBoundingClientRect().width / axis.offsetWidth);
  axis.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const delta = distance(event.clientX);
    if (!drag.moved && Math.abs(delta) < 3) return;
    drag.moved = true;
    seekTo(drag.position - delta);
  });
  const endDrag = event => {
    if (event.pointerId !== drag?.id) return;
    const { moved } = drag;
    drag = null;
    if (!moved && event.type === 'pointerup') {
      const rect = axis.getBoundingClientRect();
      const pointer = needle.getBoundingClientRect().left;
      seekTo(position + (event.clientX - pointer) / (rect.width / axis.offsetWidth));
    } else syncVideo();
    if (playing && !withinSelected()) onPlaybackEnd();
  };
  axis.addEventListener('pointerup', endDrag);
  axis.addEventListener('pointercancel', endDrag);
  axis.addEventListener('lostpointercapture', endDrag);
  axis.addEventListener('keydown', event => {
    const target = { ArrowLeft: position - 3, ArrowRight: position + 3, Home: earliest, End: latest }[event.key];
    if (typeof target !== 'number') return;
    event.preventDefault();
    seekTo(target);
    if (playing && !withinSelected()) onPlaybackEnd();
  });

  return {
    setPlaying,
    select(index) {
      selected = segments[index] ?? null;
      moveTo(selected?.start ?? 0, true);
    },
    refresh(available) {
      for (const segment of segments) segment.marker.hidden = !available.includes(segment.index);
      if (segments.some(segment => segment.clip && !segment.marker.hidden) && video.preload === 'none') video.preload = 'auto';
    },
  };
}
