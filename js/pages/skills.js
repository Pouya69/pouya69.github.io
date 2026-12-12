import { profile, skillGroups, experiences } from '../data/profile.js';
import { $, esc, mountStudioShell } from '../shared.js';

function renderSkillsPage() {
  $('#brutal-skills-grid').innerHTML = skillGroups
    .map(
      (g) => `
      <div class="brutal-skill-col">
        <div class="brutal-skill-num">${esc(g.code)}</div>
        <h3>${esc(g.title)}</h3>
        <ul>
          ${g.items.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  $('#exp-ledger').innerHTML = experiences
    .map(
      (exp, i) => `
      <article class="exp-row">
        <div class="exp-row-left">
          <span class="vid-status-tag ${i === 0 || exp.tag === 'BGS VERIFIED' || exp.tag === 'SIGGRAPH 2025' ? 'is-red' : ''}" style="align-self:flex-start;">
            ${esc(exp.tag)}
          </span>
          <span class="exp-period">${esc(exp.period)}</span>
          <span class="exp-loc">${esc(exp.location)}</span>
        </div>
        <div class="exp-row-right">
          <h3>${esc(exp.role)}</h3>
          <div class="exp-company">${esc(exp.company)}</div>
          <ul>
            ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
          <div class="tag-row">
            ${exp.stack.map((s) => `<span class="sharp-tag">${esc(s)}</span>`).join('')}
          </div>
        </div>
      </article>`
    )
    .join('');

  const r = profile.resume;
  $('#resume-slab-grid').innerHTML = `
    <div>
      <span class="kicker-red">// RECRUITER BRIEFING</span>
      <h2 class="editorial-h2" style="margin:0.5rem 0 1rem;">Download PDF Resume</h2>
      <p class="editorial-p" style="margin-bottom:1.85rem;">
        Clean, recruiter-ready PDF covering 5+ years across Unreal Engine (C++), Unity (C#), Creation Engine (C++23), XR/VR, and motion capture production.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
        <a class="r-btn r-btn-red" href="${esc(r.pdfPath)}" download="${esc(r.fileName)}">Download PDF Resume ↓</a>
        <a class="r-btn r-btn-ghost" href="${esc(r.pdfPath)}" target="_blank" rel="noopener noreferrer">Open PDF in New Tab ↗</a>
      </div>
    </div>
    <div class="resume-ledger">
      ${r.summaryPoints
        .map(
          (pt) => `
        <div class="resume-ledger-row">
          <span class="spec-label">${esc(pt.label)}</span>
          <span class="spec-val">${esc(pt.value)}</span>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function init() {
  mountStudioShell('skills', true);
  renderSkillsPage();
}

init();
