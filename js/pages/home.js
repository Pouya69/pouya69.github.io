import { profile, liveGameConfig } from '../data/profile.js';
import { projects } from '../data/projects.js';
import {
  $,
  esc,
  mountStudioShell,
  buildBgYoutubeUrl,
  renderRemedyCard,
  bindHoverVideos,
} from '../shared.js';

const heroReels = [
  {
    id: 'outpost-raids',
    num: '01',
    label: 'Outpost Raids',
    sub: 'Starfield · 25K+ Plays',
    youtubeId: '9eycizDbEug',
    start: 6,
    poster: 'media/creations/outpost-raids/01.jpg',
  },
  {
    id: 'atom-viscera',
    num: '02',
    label: 'Atom Viscera',
    sub: 'UE5 VR · Time & Scale',
    youtubeId: 'ANdXnS43M8A',
    start: 10,
    poster: 'media/atom-viscera/cover.png',
  },
  {
    id: 'cappuverse-gen2',
    num: '03',
    label: 'Cappuverse Gen 2',
    sub: 'Unity · PBR + Cel-Shade',
    youtubeId: '__yXzsxScUM',
    start: 14,
    poster: 'media/cappuverse/02.jpg',
  },
  {
    id: 'forest-wild-xr',
    num: '04',
    label: 'Forest Wild XR',
    sub: 'SIGGRAPH 2025 · UE5 VFX',
    youtubeId: 'aVqi1l5TmSA',
    start: 2,
    poster: 'media/forest-wild-xr/06.jpg',
  },
  {
    id: 'sbox-eqs-prototypes',
    num: '05',
    label: 'S&Q EQS Plugin',
    sub: 's&box · C# Spatial AI',
    youtubeId: 'h4ehBP2v9rs',
    start: 5,
    poster: 'media/sbox/eqs-plugin.jpg',
  },
];

// Curated recent 3D & BGS showcase order for the Remedy edge-to-edge tall poster strip
const featuredOrder = [
  'outpost-raids',
  'atom-viscera',
  'gravity-granny',
  'sbox-eqs-prototypes',
  'forest-wild-xr',
  'cappuverse-gen2',
  'fallout-condition-system',
  'echoes-of-me',
  'keyring-holo-tab',
];

let activeReelIdx = 0;

function loadHeroReel(idx) {
  activeReelIdx = idx;
  const reel = heroReels[idx];
  const poster = $('#hero-poster');
  const videoWrap = $('#hero-video-wrap');

  if (poster) poster.src = reel.poster;

  if (videoWrap) {
    videoWrap.classList.remove('is-ready');
    const iframe = document.createElement('iframe');
    iframe.src = buildBgYoutubeUrl(reel.youtubeId, reel.start);
    iframe.title = `${reel.label} background reel`;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.addEventListener('load', () => {
      setTimeout(() => videoWrap.classList.add('is-ready'), 250);
    });
    videoWrap.innerHTML = '';
    videoWrap.appendChild(iframe);
  }

  document.querySelectorAll('.reel-tab').forEach((tab, i) => {
    tab.classList.toggle('is-active', i === idx);
    tab.setAttribute('aria-selected', String(i === idx));
  });
}

function renderHero() {
  $('#hero-status').innerHTML = `<span class="hero-live-dot" aria-hidden="true"></span> ${esc(profile.currentStatus)}`;
  $('#hero-title').textContent = profile.name;
  $('#hero-role').textContent = profile.headline;

  $('#hero-metrics').innerHTML = profile.metrics
    .map((m) => `<span><strong>${esc(m.value)}</strong> ${esc(m.label)}</span>`)
    .join('');

  $('#hero-reel-tabs').innerHTML = heroReels
    .map(
      (r, idx) => `
      <button type="button" class="reel-tab ${idx === 0 ? 'is-active' : ''}" data-reel-idx="${idx}" role="tab" aria-selected="${idx === 0}">
        <span class="reel-tab-num">${esc(r.num)} // PLAYING</span>
        <span class="reel-tab-title">${esc(r.label)}</span>
        <span class="reel-tab-sub">${esc(r.sub)}</span>
      </button>`
    )
    .join('');

  document.querySelectorAll('.reel-tab').forEach((btn) => {
    btn.addEventListener('click', () => loadHeroReel(Number(btn.dataset.reelIdx)));
  });

  loadHeroReel(0);
}

function renderPosterCarousel() {
  const strip = $('#remedy-strip');
  const byId = new Map(projects.map((p) => [p.id, p]));
  const ordered = featuredOrder.map((id) => byId.get(id)).filter(Boolean);

  strip.innerHTML = ordered
    .map((p) =>
      renderRemedyCard(p, {
        className: 'poster-card',
        usePosterImage: true,
      })
    )
    .join('');

  bindHoverVideos(strip, ordered);

  const prevBtn = $('#carousel-prev');
  const nextBtn = $('#carousel-next');
  const scrollAmt = () => Math.max(380, window.innerWidth * 0.62);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      strip.scrollBy({ left: -scrollAmt(), behavior: 'smooth' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      strip.scrollBy({ left: scrollAmt(), behavior: 'smooth' });
    });
  }
}

function init() {
  // When the itch.io UE 5.9 build is live, default root visits straight into /play/
  // unless the visitor explicitly switched to Standard View.
  const params = new URLSearchParams(location.search);
  const forcedStandard = params.get('view') === 'standard';
  if (forcedStandard) {
    try { sessionStorage.setItem('preferredMode', 'standard'); } catch {}
  }
  const prefersStandard = (() => {
    try { return sessionStorage.getItem('preferredMode') === 'standard'; } catch { return false; }
  })();

  if (
    liveGameConfig.status === 'live' &&
    liveGameConfig.itchEmbedUrl &&
    liveGameConfig.defaultToLiveGameWhenReady &&
    !forcedStandard &&
    !prefersStandard
  ) {
    location.replace('play/');
    return;
  }

  mountStudioShell('home', false);
  renderHero();
  renderPosterCarousel();
}

init();
