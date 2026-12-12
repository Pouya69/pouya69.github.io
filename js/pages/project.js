import { projectSections, projects } from '../data/projects.js';
import {
  $,
  esc,
  mountStudioShell,
  buildInteractiveYoutubeUrl,
} from '../shared.js';

let currentProject = null;
let activeVideoIdx = 0;
let lbIndex = 0;

function openLightbox(idx) {
  if (!currentProject || !currentProject.gallery?.length) return;
  const len = currentProject.gallery.length;
  lbIndex = ((idx % len) + len) % len;
  const item = currentProject.gallery[lbIndex];
  $('#lb-img').src = item.src;
  $('#lb-img').alt = item.caption;
  $('#lb-cap').textContent = `${item.caption} (${lbIndex + 1} / ${len})`;
  $('#lightbox').hidden = false;
  document.body.classList.add('no-scroll');
}

function closeLightbox() {
  $('#lightbox').hidden = true;
  document.body.classList.remove('no-scroll');
}

function renderVideoStage() {
  const host = $('#proj-stage-wrap');
  const p = currentProject;
  const hasVideos = p.videos && p.videos.length > 0;

  if (!hasVideos) {
    host.innerHTML = `
      <div class="stage-coming-soon">
        <img src="${esc(p.cover)}" alt="${esc(p.title)}" />
        <div class="stage-coming-soon-inner">
          <span class="vid-status-tag is-red">VIDEO SHOWCASE COMING SOON</span>
          <h3>${esc(p.title)}</h3>
          <p>Dedicated showcase footage for this project is in production. Browse the engineering breakdown and full-resolution screenshots below.</p>
        </div>
      </div>
    `;
    return;
  }

  const vid = p.videos[activeVideoIdx] || p.videos[0];
  host.innerHTML = `
    ${
      p.videos.length > 1
        ? `<div class="stage-video-tabs">
            ${p.videos
              .map(
                (v, i) => `
              <button type="button" class="stage-vid-tab ${i === activeVideoIdx ? 'is-active' : ''}" data-vid="${i}">
                ▶ ${esc(v.title)}
              </button>`
              )
              .join('')}
          </div>`
        : ''
    }
    <div class="stage-player">
      <iframe
        src="${esc(buildInteractiveYoutubeUrl(vid))}"
        title="${esc(vid.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>
  `;

  host.querySelectorAll('[data-vid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeVideoIdx = Number(btn.dataset.vid);
      renderVideoStage();
    });
  });
}

function renderProject() {
  const params = new URLSearchParams(location.search);
  const slug = params.get('id');
  const idx = projects.findIndex((p) => p.id === slug);
  currentProject = idx >= 0 ? projects[idx] : projects[0];
  const nextProject = projects[(Math.max(idx, 0) + 1) % projects.length];
  const sec = projectSections.find((s) => s.id === currentProject.section);

  document.title = `${currentProject.title} — Pouya Salehi`;

  $('#proj-kicker').textContent = `${sec ? sec.code : ''} · ${sec ? sec.title : ''} · ${currentProject.highlightBadge}`;
  $('#proj-title').textContent = currentProject.title;
  $('#proj-sub').textContent = currentProject.subtitle;

  $('#proj-top-links').innerHTML = (currentProject.links || [])
    .map(
      (l) => `
      <a class="r-btn ${l.primary ? 'r-btn-red' : 'r-btn-ghost'} r-btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        ${esc(l.label)} ↗
      </a>`
    )
    .join('');

  renderVideoStage();

  $('#spec-strip-inner').innerHTML = `
    <div class="spec-cell">
      <span class="spec-label">Year</span>
      <span class="spec-val">${esc(currentProject.year)}</span>
    </div>
    <div class="spec-cell">
      <span class="spec-label">Role</span>
      <span class="spec-val">${esc(currentProject.role)}</span>
    </div>
    <div class="spec-cell">
      <span class="spec-label">Engine &amp; Stack</span>
      <span class="spec-val">${esc(currentProject.engine)}</span>
    </div>
    <div class="spec-cell">
      <span class="spec-label">Section</span>
      <span class="spec-val">${esc(sec ? sec.title : '')}</span>
    </div>
  `;

  $('#proj-breakdown-grid').innerHTML = `
    <div>
      <span class="kicker-red">// OVERVIEW &amp; CONTRIBUTIONS</span>
      <h2>What Was Built</h2>
      <p>${esc(currentProject.summary)}</p>
      <ul class="proj-bullets">
        ${currentProject.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </div>

    <aside class="uth-card">
      <div>
        <span class="kicker-red">// UNDER THE HOOD</span>
        <h3>Engineering Deep-Dive</h3>
      </div>
      ${
        currentProject.underTheHood
          ? `
        <div>
          <span class="uth-tag">Technical Challenge</span>
          <p style="margin:0;">${esc(currentProject.underTheHood.challenge)}</p>
        </div>
        <div>
          <span class="uth-tag">Engineered Solution</span>
          <p style="margin:0;">${esc(currentProject.underTheHood.solution)}</p>
        </div>`
          : ''
      }
      <div>
        <span class="uth-tag">Systems &amp; Technologies</span>
        <div class="tag-row">
          ${currentProject.tags.map((t) => `<span class="sharp-tag">${esc(t)}</span>`).join('')}
        </div>
      </div>
    </aside>
  `;

  const galleryGrid = $('#proj-gallery-grid');
  $('#gallery-count').textContent = `${currentProject.gallery.length} ${currentProject.gallery.length === 1 ? 'STILL' : 'STILLS'} · CLICK TO EXPAND`;

  galleryGrid.innerHTML = currentProject.gallery
    .map((img, i) => {
      const makeFull = currentProject.gallery.length === 1 || (currentProject.gallery.length % 2 === 1 && i === 0);
      return `
        <button type="button" class="gallery-tile ${makeFull ? 'is-full' : ''}" data-lb-idx="${i}">
          <img src="${esc(img.src)}" alt="${esc(img.caption)}" loading="lazy" />
          <span class="gallery-tile-cap">${esc(img.caption)}</span>
        </button>`;
    })
    .join('');

  galleryGrid.querySelectorAll('[data-lb-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.lbIdx)));
  });

  $('#next-project-host').innerHTML = `
    <a class="next-project-bar" href="project.html?id=${encodeURIComponent(nextProject.id)}">
      <img src="${esc(nextProject.cover)}" alt="${esc(nextProject.title)}" loading="lazy" />
      <div class="next-project-inner">
        <div>
          <span class="kicker-red">NEXT PROJECT</span>
          <h3>${esc(nextProject.title)}</h3>
        </div>
        <span class="remedy-arrow-link">Inspect <span class="arrow-red">→</span></span>
      </div>
    </a>
  `;
}

function bindLightbox() {
  $('#lb-close').addEventListener('click', closeLightbox);
  $('#lb-prev').addEventListener('click', () => openLightbox(lbIndex - 1));
  $('#lb-next').addEventListener('click', () => openLightbox(lbIndex + 1));
  $('#lightbox').addEventListener('click', (e) => {
    if (e.target === $('#lightbox')) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
    else if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
  });
}

function init() {
  mountStudioShell('projects', true);
  renderProject();
  bindLightbox();
}

init();
