// ============================================================================
// Shared Studio Shell: Navbar, Footer, Hover-Video Engine & Card Renderers
// ============================================================================
import { profile, socialLinks } from './data/profile.js';

export const esc = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const $ = (sel, root = document) => root.querySelector(sel);

let toastTimer = null;
export function showToast(msg) {
  let el = $('#toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

/**
 * Build YouTube muted background autoplay URL (clean cropped preview)
 */
export function buildBgYoutubeUrl(youtubeId, startSec = 0) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    controls: '0',
    loop: '1',
    playlist: youtubeId,
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
    disablekb: '1',
    iv_load_policy: '3',
  });
  if (startSec > 0) params.set('start', String(startSec));
  return `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}

/**
 * Build interactive YouTube player URL (for project detail theater)
 */
export function buildInteractiveYoutubeUrl(videoObj) {
  if (videoObj.playlistId) {
    return `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(videoObj.playlistId)}`;
  }
  return `https://www.youtube.com/embed/${encodeURIComponent(videoObj.youtubeId)}?rel=0&modestbranding=1`;
}

/**
 * Mount persistent Remedy-style Navbar + Footer across all pages
 * @param {'home'|'projects'|'skills'|'about'|'play'} activePage
 * @param {boolean} solidByDefault
 * @param {string} basePath - '' for root pages, '../' for /play/index.html
 */
export function mountStudioShell(activePage = 'home', solidByDefault = true, basePath = '') {
  const navHost = $('#site-nav');
  const isLive = activePage === 'play';
  const bp = basePath;
  const stdHomeHref = `${bp}index.html?view=standard`;
  const playHref = `${bp}play/`;

  if (navHost) {
    navHost.innerHTML = `
      <header class="studio-nav ${solidByDefault ? 'is-solid' : ''}" id="studio-nav">
        <div class="studio-nav-inner">
          <a href="${stdHomeHref}" class="studio-brand" data-prefer-standard aria-label="Pouya Salehi Home">
            <svg class="studio-monogram" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="1" y="1" width="42" height="42" fill="#000000" stroke="#FFFFFF" stroke-width="2"/>
              <path d="M9 34V10H19.5C23.5 10 25.8 12.1 25.8 15.8C25.8 19.5 23.5 21.6 19.5 21.6H14.2V34H9ZM14.2 17.4H18.9C20.2 17.4 20.9 16.8 20.9 15.7C20.9 14.6 20.2 14 18.9 14H14.2V17.4Z" fill="#FFFFFF"/>
              <path d="M27.2 28.4C28.3 29.5 29.8 30.1 31.4 30.1C32.9 30.1 33.9 29.4 33.9 28.3C33.9 27.3 33.2 26.8 31.1 26.3L29.6 25.9C26.5 25.1 24.9 23.6 24.9 20.9C24.9 17.7 27.5 15.6 31.3 15.6C33.8 15.6 35.8 16.4 37.3 17.8L34.7 21C33.7 20.1 32.5 19.6 31.2 19.6C29.9 19.6 29.2 20.1 29.2 21C29.2 21.8 29.9 22.3 31.8 22.8L33.4 23.2C36.7 24 38.3 25.6 38.3 28.3C38.3 31.9 35.4 34.2 31.2 34.2C28.4 34.2 26.1 33.3 24.4 31.6L27.2 28.4Z" fill="#E1251B"/>
            </svg>
            <span class="studio-brand-meta">
              <span class="studio-brand-name">POUYA SALEHI</span>
              <span class="studio-brand-role">GAMEPLAY &amp; SIMULATION</span>
            </span>
          </a>

          <div class="studio-nav-right">
            <nav class="studio-links" aria-label="Main Navigation">
              <a href="${stdHomeHref}" data-prefer-standard class="studio-link ${activePage === 'home' ? 'is-active' : ''}">Home</a>
              <a href="${bp}projects.html" data-prefer-standard class="studio-link ${activePage === 'projects' ? 'is-active' : ''}">Projects</a>
              <a href="${bp}skills.html" data-prefer-standard class="studio-link ${activePage === 'skills' ? 'is-active' : ''}">Skills</a>
              <a href="${bp}about.html" data-prefer-standard class="studio-link ${activePage === 'about' ? 'is-active' : ''}">About Me</a>
              <a href="${bp}${esc(profile.resume.pdfPath)}" class="studio-link" target="_blank" rel="noopener noreferrer">Resume PDF</a>
            </nav>

            <div class="mode-toggle" role="group" aria-label="Switch between Standard Website and Live 3D Game">
              <a href="${stdHomeHref}" data-prefer-standard class="mode-tab ${!isLive ? 'is-active' : ''}">STANDARD</a>
              <a href="${playHref}" data-prefer-game class="mode-tab mode-tab-live ${isLive ? 'is-active' : ''}">
                <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true"><path d="M4 2.5l10 5.5-10 5.5V2.5z" fill="currentColor"/></svg>
                LIVE 3D GAME
              </a>
            </div>

            <button type="button" class="nav-burger" id="nav-burger" aria-label="Open menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" hidden>
        <a href="${stdHomeHref}" data-prefer-standard class="${activePage === 'home' ? 'is-active' : ''}">Home</a>
        <a href="${bp}projects.html" data-prefer-standard class="${activePage === 'projects' ? 'is-active' : ''}">Projects</a>
        <a href="${bp}skills.html" data-prefer-standard class="${activePage === 'skills' ? 'is-active' : ''}">Skills &amp; Experience</a>
        <a href="${bp}about.html" data-prefer-standard class="${activePage === 'about' ? 'is-active' : ''}">About Me &amp; Contact</a>
        <a href="${playHref}" data-prefer-game class="${activePage === 'play' ? 'is-active' : ''}">▶ Live 3D Game (UE 5.9)</a>
        <a href="${bp}${esc(profile.resume.pdfPath)}" download="${esc(profile.resume.fileName)}">Download Resume PDF</a>
      </div>
    `;

    navHost.querySelectorAll('[data-prefer-standard]').forEach((a) => {
      a.addEventListener('click', () => {
        try { sessionStorage.setItem('preferredMode', 'standard'); } catch {}
      });
    });
    navHost.querySelectorAll('[data-prefer-game]').forEach((a) => {
      a.addEventListener('click', () => {
        try { sessionStorage.setItem('preferredMode', 'game'); } catch {}
      });
    });

    const navEl = $('#studio-nav');
    if (!solidByDefault && navEl) {
      const onScroll = () => navEl.classList.toggle('is-scrolled', window.scrollY > 40);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const burger = $('#nav-burger');
    const drawer = $('#mobile-drawer');
    if (burger && drawer) {
      burger.addEventListener('click', () => {
        const opening = drawer.hidden;
        drawer.hidden = !opening;
        burger.setAttribute('aria-expanded', String(opening));
        document.body.classList.toggle('no-scroll', opening);
      });
    }
  }

  const footerHost = $('#site-footer');
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="studio-footer">
        <div class="studio-footer-inner">
          <div class="footer-copy">
            © ${new Date().getFullYear()} POUYA SALEHI · POUYASALEHI.COM · GREATER VANCOUVER, BC
          </div>
          <div class="footer-links">
            ${socialLinks
              .map(
                (s) =>
                  `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`
              )
              .join('')}
          </div>
        </div>
      </footer>
    `;
  }
}

/**
 * Render a Remedy-style full-bleed poster card (supports on-hover live video
 * playback AND click-through to project.html?id=<slug>)
 */
export function renderRemedyCard(project, options = {}) {
  const {
    className = 'poster-card',
    usePosterImage = false,
    showCoverTitleOverride = false,
  } = options;

  const imgSrc = usePosterImage && project.poster ? project.poster : project.cover;
  const firstVid = project.videos?.find((v) => v.youtubeId);
  const hasVideo = Boolean(firstVid || project.hoverVideo);
  const statusTag = hasVideo
    ? `<span class="vid-status-tag is-red">▶ HOVER PREVIEW</span>`
    : `<span class="vid-status-tag">VIDEO COMING SOON</span>`;

  return `
    <a
      href="project.html?id=${encodeURIComponent(project.id)}"
      class="${esc(className)}"
      data-hover-project="${esc(project.id)}"
      aria-label="Open ${esc(project.title)} showcase"
    >
      <img
        class="poster-card-img"
        src="${esc(imgSrc)}"
        alt="${esc(project.title)}"
        loading="lazy"
      />
      <div class="hover-video-layer" aria-hidden="true"></div>
      <div class="poster-card-shade" aria-hidden="true"></div>

      <div class="poster-card-top">
        <h3 class="poster-card-title">${esc(showCoverTitleOverride ? project.title : project.title)}</h3>
        <span class="poster-card-meta">${esc(project.year)} · ${esc(project.highlightBadge)}</span>
      </div>

      <div class="poster-card-bottom">
        <p class="poster-card-hook">${esc(project.subtitle)}</p>
        <div class="poster-card-cta-row">
          <span class="poster-card-cta">
            Explore Project <span class="arrow-red">→</span>
          </span>
          ${statusTag}
        </div>
      </div>
    </a>
  `;
}

/**
 * Attach smooth on-hover video preview (or gallery image cycling when a project
 * has no video yet) to all rendered cards inside `container`.
 */
export function bindHoverVideos(container, projectList) {
  const byId = new Map(projectList.map((p) => [p.id, p]));
  const cards = container.querySelectorAll('[data-hover-project]');

  cards.forEach((card) => {
    const project = byId.get(card.dataset.hoverProject);
    if (!project) return;

    const layer = card.querySelector('.hover-video-layer');
    const posterImg = card.querySelector('.poster-card-img');
    const firstYt = project.videos?.find((v) => v.youtubeId);

    let hoverTimer = null;
    let cycleTimer = null;
    let cycleIdx = 0;

    card.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimer);
      clearInterval(cycleTimer);

      hoverTimer = setTimeout(() => {
        if (project.hoverVideo && layer) {
          layer.innerHTML = `<video src="${esc(project.hoverVideo)}" autoplay muted loop playsinline></video>`;
          requestAnimationFrame(() => layer.classList.add('is-playing'));
          return;
        }

        if (firstYt && layer) {
          const src = buildBgYoutubeUrl(firstYt.youtubeId, project.hoverStart || 4);
          const iframe = document.createElement('iframe');
          iframe.src = src;
          iframe.title = `${project.title} preview`;
          iframe.allow = 'autoplay; encrypted-media';
          iframe.addEventListener('load', () => {
            setTimeout(() => layer.classList.add('is-playing'), 180);
          });
          layer.innerHTML = '';
          layer.appendChild(iframe);
          return;
        }

        // Fallback for image-only projects: smoothly cycle through gallery images on hover
        if (posterImg && project.gallery && project.gallery.length > 1) {
          cycleIdx = 0;
          cycleTimer = setInterval(() => {
            cycleIdx = (cycleIdx + 1) % project.gallery.length;
            posterImg.src = project.gallery[cycleIdx].src;
          }, 1350);
        }
      }, 240);
    });

    card.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimer);
      clearInterval(cycleTimer);
      if (layer) {
        layer.classList.remove('is-playing');
        setTimeout(() => {
          if (!card.matches(':hover')) layer.innerHTML = '';
        }, 300);
      }
      if (posterImg && project.gallery && project.gallery.length > 1 && !firstYt) {
        const orig = card.classList.contains('poster-card') && project.poster ? project.poster : project.cover;
        posterImg.src = orig;
      }
    });
  });
}
