import { profile, aboutData, socialLinks } from '../data/profile.js';
import { $, esc, mountStudioShell, showToast } from '../shared.js';

function renderAboutPage() {
  $('#about-editorial').innerHTML = `
    <div class="about-text-col">
      <div>
        <span class="kicker-red">// OPERATOR PROFILE</span>
        <h2 class="editorial-h2" style="margin-top:0.45rem;">Bridging Deep Systems &amp; Creative Vision</h2>
      </div>
      <p>${esc(aboutData.intro)}</p>
      <p>${esc(aboutData.bridgeNote)}</p>

      <div>
        <span class="kicker-red" style="margin-bottom:0.85rem;">STUDIO INSPIRATIONS</span>
        <div class="studio-insp-grid">
          ${aboutData.inspirations
            .map(
              (ins) => `
            <div class="studio-insp-cell">
              <h4>${esc(ins.studio)}</h4>
              <p>${esc(ins.note)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <span class="kicker-red" style="margin-bottom:0.75rem;">OFF-DUTY</span>
        <div class="tag-row">
          ${aboutData.hobbies.map((h) => `<span class="sharp-tag">${esc(h)}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="about-media-col">
      <figure class="about-portrait">
        <img src="${esc(profile.portrait)}" alt="${esc(profile.name)}" />
        <figcaption>
          <strong>${esc(profile.name)}</strong>
          <span>Greater Vancouver, BC</span>
        </figcaption>
      </figure>
      <figure class="about-portrait">
        <img src="${esc(profile.catPhoto)}" alt="${esc(profile.catName)} the cat" />
        <figcaption>
          <strong>${esc(profile.catName)}</strong>
          <span>QA Supervisor</span>
        </figcaption>
      </figure>
    </div>
  `;

  $('#contact-email-actions').innerHTML = `
    <a class="r-btn r-btn-red" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
    <button type="button" class="r-btn r-btn-ghost" id="btn-copy-email">Copy Email</button>
    <a class="r-btn r-btn-solid" href="${esc(profile.resume.pdfPath)}" download="${esc(profile.resume.fileName)}">Download Resume PDF ↓</a>
  `;

  $('#btn-copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email}`);
    } catch {
      showToast(profile.email);
    }
  });

  $('#social-brutal-grid').innerHTML = socialLinks
    .map(
      (s) => `
      <a class="social-brutal-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
        <strong>${esc(s.label)}</strong>
        <span>${esc(s.handle)} ↗</span>
      </a>`
    )
    .join('');
}

function init() {
  mountStudioShell('about', true);
  renderAboutPage();
}

init();
