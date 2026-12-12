import { liveGameConfig } from '../data/profile.js';
import { $, esc, mountStudioShell } from '../shared.js';

let testEmbedUrl = '';

const envInfo = {
  webgpu: false,
  webgpuDetail: 'Checking WebGPU...',
  sharedArrayBuffer: typeof SharedArrayBuffer !== 'undefined' && Boolean(window.crossOriginIsolated),
};

function goToStandardView() {
  try {
    sessionStorage.setItem('preferredMode', 'standard');
  } catch {}
  location.href = '../index.html?view=standard';
}

async function checkEnvInfo() {
  envInfo.sharedArrayBuffer = typeof SharedArrayBuffer !== 'undefined' && Boolean(window.crossOriginIsolated);
  try {
    if ('gpu' in navigator && navigator.gpu) {
      const adapter = await navigator.gpu.requestAdapter();
      envInfo.webgpu = Boolean(adapter && !adapter.isFallbackAdapter);
      envInfo.webgpuDetail = envInfo.webgpu ? 'WebGPU Ready' : 'WebGPU Unavailable';
    } else {
      envInfo.webgpu = false;
      envInfo.webgpuDetail = 'WebGPU Unavailable';
    }
  } catch {
    envInfo.webgpu = false;
    envInfo.webgpuDetail = 'WebGPU Unavailable';
  }
  renderPlayPage();
}

function renderPlayPage() {
  const cfg = liveGameConfig;
  const activeUrl =
    testEmbedUrl || (cfg.status === 'live' && cfg.itchEmbedUrl ? cfg.itchEmbedUrl : '');

  $('#live-hud-inner').innerHTML = `
    <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
      <span class="kicker-red">// LIVE 3D PORTFOLIO</span>
      <span class="vid-status-tag">${esc(cfg.engineBadge)}</span>
      <span class="gpu-indicator ${envInfo.webgpu ? 'is-ok' : 'is-warn'}">
        ${envInfo.webgpu ? '●' : '▲'} ${esc(envInfo.webgpuDetail)}
      </span>
      <span class="gpu-indicator ${envInfo.sharedArrayBuffer ? 'is-ok' : 'is-warn'}">
        ${envInfo.sharedArrayBuffer ? '● SharedArrayBuffer Ready' : '▲ Isolation Pending'}
      </span>
    </div>
    <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
      ${activeUrl ? `<button type="button" class="r-btn r-btn-ghost r-btn-sm" id="btn-fs">Fullscreen ⛶</button>` : ''}
      ${testEmbedUrl ? `<button type="button" class="r-btn r-btn-ghost r-btn-sm" id="btn-clear-test">Clear Test</button>` : ''}
      <a class="r-btn r-btn-solid r-btn-sm" href="../index.html?view=standard" id="btn-to-standard">← Standard 2D View</a>
    </div>
  `;

  const stdBtn = $('#btn-to-standard');
  if (stdBtn) {
    stdBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToStandardView();
    });
  }

  const stage = $('#live-stage');

  if (activeUrl) {
    const existingFrame = $('#itch-live-frame');
    if (!existingFrame || existingFrame.dataset.srcUrl !== activeUrl) {
      stage.innerHTML = `
        <iframe
          id="itch-live-frame"
          data-src-url="${esc(activeUrl)}"
          src="${esc(activeUrl)}"
          title="Pouya Salehi — Interactive Unreal Engine 5.9 3D Portfolio"
          allow="autoplay; fullscreen *; gamepad; pointer-lock; cross-origin-isolated"
          allowfullscreen
        ></iframe>
      `;
    }
  } else {
    stage.innerHTML = `
      <div class="live-standby-inner">
        <span class="vid-status-tag is-red">${esc(cfg.engineBadge)} · DIRECT IN-SITE ITCH.IO EMBEDDER READY</span>
        <h1>UE 5.9 Live Game — Coming Soon</h1>
        <p>
          Once uploaded to itch.io (with <strong>SharedArrayBuffer</strong> enabled), paste the embed URL into <code>js/data/profile.js</code> and set <code>status: 'live'</code>. The game will boot directly inside this page by default, and visitors can switch to the <strong>Standard 2D View</strong> anytime from the top bar.
        </p>

        <div class="planned-grid">
          ${cfg.plannedFeatures
            .map(
              (f) => `
            <div class="planned-cell">
              <span class="kicker-red">${esc(f.code)}</span>
              <h4>${esc(f.title)}</h4>
              <p>${esc(f.detail)}</p>
            </div>`
            )
            .join('')}
        </div>

        <form id="test-embed-form" style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-bottom:2rem; padding:1.25rem; border:1px solid var(--line); background:var(--surface);">
          <input
            type="url"
            id="test-embed-input"
            placeholder="Test any itch.io embed URL right here (https://itch.io/embed-upload/...)"
            style="flex:1 1 320px; padding:0.75rem 1rem; background:#000; border:1px solid var(--line-strong); color:#fff; font-family:var(--font-mono); font-size:0.78rem;"
            required
          />
          <button type="submit" class="r-btn r-btn-red r-btn-sm">▶ Preview Embed Here</button>
        </form>

        <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
          <a class="r-btn r-btn-solid" href="../index.html?view=standard" data-set-std>← Browse Standard 2D View</a>
          <a class="r-btn r-btn-ghost" href="../projects.html" data-set-std>Explore All Projects →</a>
        </div>
      </div>
    `;

    const form = $('#test-embed-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = $('#test-embed-input').value.trim();
        if (val) {
          testEmbedUrl = val;
          renderPlayPage();
        }
      });
    }

    stage.querySelectorAll('[data-set-std]').forEach((a) => {
      a.addEventListener('click', (e) => {
        if (a.getAttribute('href').includes('index.html')) {
          e.preventDefault();
          goToStandardView();
        } else {
          try { sessionStorage.setItem('preferredMode', 'standard'); } catch {}
        }
      });
    });
  }

  const fsBtn = $('#btn-fs');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (stage.requestFullscreen) stage.requestFullscreen();
    });
  }

  const clearBtn = $('#btn-clear-test');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      testEmbedUrl = '';
      renderPlayPage();
    });
  }
}

function init() {
  mountStudioShell('play', true, '../');
  renderPlayPage();
  checkEnvInfo();
}

init();
