import { liveGameConfig } from '../data/profile.js';
import { $, esc, mountStudioShell } from '../shared.js';

function init() {
  mountStudioShell('play', true, '../');

  $('#live-hud-inner').innerHTML = `
    <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
      <span class="kicker-red">// LIVE 3D PORTFOLIO</span>
      <span class="vid-status-tag is-red">COMING SOON</span>
    </div>
    <a class="r-btn r-btn-solid r-btn-sm" href="../index.html">← Back to Portfolio</a>
  `;

  $('#live-stage').innerHTML = `
    <div class="live-standby-inner">
      <span class="vid-status-tag is-red">${esc(liveGameConfig.engineBadge)} · COMING SOON</span>
      <h1>Interactive 3D Portfolio — Coming Soon</h1>
      <p>
        A playable browser-based 3D experience built in <strong>Unreal Engine 5.9 (WebAssembly + WebGPU)</strong> is currently in development. In the meantime, explore the full portfolio, playable demos, and video showcases on the standard site.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
        <a class="r-btn r-btn-red" href="../projects.html">Explore All Projects →</a>
        <a class="r-btn r-btn-solid" href="../index.html">← Home</a>
      </div>
    </div>
  `;
}

init();
