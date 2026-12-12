import { projectSections, projects } from '../data/projects.js';
import {
  $,
  esc,
  mountStudioShell,
  renderRemedyCard,
  bindHoverVideos,
} from '../shared.js';

let activeFilter = 'all';

function renderTabs() {
  const host = $('#projects-tabs');
  const tabs = [
    { id: 'all', label: 'All Projects' },
    ...projectSections.map((s) => ({ id: s.id, label: s.title })),
  ];

  host.innerHTML = tabs
    .map(
      (t) => `
      <button
        type="button"
        class="cat-tab ${activeFilter === t.id ? 'is-active' : ''}"
        data-cat="${esc(t.id)}"
        role="tab"
        aria-selected="${activeFilter === t.id}"
      >${esc(t.label)}</button>`
    )
    .join('');

  host.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.cat;
      const url = new URL(location.href);
      if (activeFilter === 'all') url.searchParams.delete('section');
      else url.searchParams.set('section', activeFilter);
      history.replaceState(null, '', url.toString());
      renderTabs();
      renderSections();
    });
  });
}

function renderCompactCard(p) {
  const firstVid = p.videos?.find((v) => v.youtubeId);
  return `
    <a href="project.html?id=${encodeURIComponent(p.id)}" class="grid-poster-card is-compact-row" data-hover-project="${esc(p.id)}">
      <div class="compact-media">
        <img class="poster-card-img" src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy" />
        <div class="hover-video-layer" aria-hidden="true"></div>
      </div>
      <div class="compact-copy">
        <span class="kicker-red">${esc(p.year)} · ${esc(p.engine)}</span>
        <h3 class="poster-card-title" style="font-family:var(--font-display); font-size:2.1rem; text-transform:uppercase;">${esc(p.title)}</h3>
        <p class="poster-card-hook" style="opacity:1;">${esc(p.summary)}</p>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-top:0.5rem;">
          <span class="poster-card-cta">Explore Project <span class="arrow-red">→</span></span>
          ${firstVid ? '<span class="vid-status-tag is-red">▶ HOVER PREVIEW</span>' : '<span class="vid-status-tag">VIDEO COMING SOON</span>'}
        </div>
      </div>
    </a>
  `;
}

function renderSections() {
  const root = $('#projects-sections-root');
  const visible =
    activeFilter === 'all'
      ? projectSections
      : projectSections.filter((s) => s.id === activeFilter);

  root.innerHTML = visible
    .map((sec) => {
      const items = projects.filter((p) => p.section === sec.id);

      let gridClass = 'studio-grid';
      if (sec.layout === 'creations') gridClass = 'studio-grid-creations';
      else if (sec.layout === 'compact') gridClass = 'studio-grid-compact';
      else if (items.length === 2 || items.length === 4) gridClass = 'studio-grid-2';

      const cardsMarkup = items
        .map((p) => {
          if (sec.layout === 'compact') return renderCompactCard(p);
          const extra =
            p.isHeroCreation
              ? 'grid-poster-card is-hero-wide'
              : sec.layout === 'featured'
              ? 'grid-poster-card is-tall'
              : 'grid-poster-card';
          return renderRemedyCard(p, {
            className: extra,
            usePosterImage: false,
          });
        })
        .join('');

      return `
        <section class="projects-section-block" id="${esc(sec.id)}">
          <div class="projects-section-head">
            <div>
              <span class="kicker-red">${esc(sec.code)} // ${items.length} ${items.length === 1 ? 'WORK' : 'WORKS'}</span>
              <h2>${esc(sec.title)}</h2>
              <p>${esc(sec.subtitle)}</p>
            </div>
            ${sec.badge ? `<span class="bgs-official-tag">★ ${esc(sec.badge)}</span>` : ''}
          </div>
          <div class="${gridClass}">
            ${cardsMarkup}
          </div>
        </section>
      `;
    })
    .join('');

  bindHoverVideos(root, projects);
}

function init() {
  mountStudioShell('projects', true);
  const param = new URLSearchParams(location.search).get('section');
  if (param && projectSections.some((s) => s.id === param)) {
    activeFilter = param;
  }
  renderTabs();
  renderSections();
}

init();
