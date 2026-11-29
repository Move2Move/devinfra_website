/**
 * devinfra — Minimalist Developer Infrastructure Platform
 * Clean, high-performance interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initCodeCopy();
  initInstallManager();
  initInteractiveTerminal();
  initWorkflowInspector();
  initDashboardShowcase();
  initDownloadsDetection();
  initTabs();
  initDocSearch();
  initDocsOutline();
  initDocsScrollSpy();
  initMobileMenu();
  initScrollTransitions();
});

/* --- Install Package Manager (pip & uv) & One-Click Copy --- */
function initInstallManager() {
  const commands = {
    pip: 'pip install devinfra',
    uv: 'uv tool install devinfra'
  };

  let activePkg = 'pip';

  const updateCommands = (pkg) => {
    activePkg = pkg;

    // Update all toggle buttons on the page
    document.querySelectorAll('[data-pkg]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-pkg') === pkg);
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-pkg') === pkg));
    });

    // Update navbar/drawer command text
    document.querySelectorAll('.pip-command-text').forEach(elem => {
      elem.textContent = commands[pkg] || commands.pip;
    });

    // Update hero command display if present
    const heroCmd = document.getElementById('hero-cmd-display');
    if (heroCmd) {
      heroCmd.textContent = commands[pkg] || commands.pip;
    }
  };

  // Attach tab/toggle button listeners
  document.querySelectorAll('[data-pkg]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pkg = btn.getAttribute('data-pkg');
      if (pkg && commands[pkg]) {
        updateCommands(pkg);
      }
    });
  });

  // Handle navbar / drawer install box click & copy button
  document.querySelectorAll('.pip-install-box').forEach(box => {
    const copyBtn = box.querySelector('.pip-copy-btn');

    const handleCopy = async (e) => {
      if (e.target.closest('[data-pkg]')) return;
      e?.stopPropagation();
      const cmd = commands[activePkg] || 'pip install devinfra';
      await copyInstallText(cmd, copyBtn);
    };

    box.addEventListener('click', handleCopy);
    if (copyBtn) {
      copyBtn.addEventListener('click', handleCopy);
    }
  });

  // Handle hero install box copy
  const heroBox = document.querySelector('.hero-install-box');
  if (heroBox) {
    const heroCopyBtn = heroBox.querySelector('.hero-copy-btn');
    const handleHeroCopy = async (e) => {
      if (e.target.closest('[data-pkg]')) return;
      e?.stopPropagation();
      const cmd = commands[activePkg] || 'pip install devinfra';
      await copyInstallText(cmd, heroCopyBtn);
    };

    heroBox.addEventListener('click', handleHeroCopy);
    if (heroCopyBtn) {
      heroCopyBtn.addEventListener('click', handleHeroCopy);
    }
  }
}

async function copyInstallText(text, btnElement) {
  try {
    await navigator.clipboard.writeText(text);
    if (btnElement) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span style="color:#059669;font-size:0.75rem;font-weight:600;margin-left:0.25rem;">Copied!</span>`;
      btnElement.style.color = '#059669';

      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
        btnElement.style.color = '';
      }, 2000);
    }
  } catch (err) {
    console.error('Failed to copy install command:', err);
  }
}

/* --- Code Snippet Copy --- */
function initCodeCopy() {
  document.querySelectorAll('.copy-btn, [data-copy]').forEach(button => {
    button.addEventListener('click', async (e) => {
      e.stopPropagation();
      let textToCopy = '';

      if (button.hasAttribute('data-copy')) {
        textToCopy = button.getAttribute('data-copy');
      } else {
        const termWindow = button.closest('.terminal-window');
        if (termWindow) {
          const cmdElem = termWindow.querySelector('#demo-term-cmd');
          const bodyElem = termWindow.querySelector('.terminal-body');
          const cmd = cmdElem ? `$ ${cmdElem.innerText.trim()}` : '';
          const body = bodyElem ? bodyElem.innerText.trim() : '';
          textToCopy = cmd ? `${cmd}\n\n${body}` : body;
        } else {
          const codeBlock = button.closest('.code-box')?.querySelector('pre code');
          if (!codeBlock) return;
          textToCopy = codeBlock.innerText.replace(/^\$ /gm, '');
        }
      }

      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = button.innerHTML;
        button.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span style="color:#059669;margin-left:0.25rem;font-weight:600;">Copied</span>`;
        button.classList.add('copied');

        setTimeout(() => {
          button.innerHTML = originalText;
          button.classList.remove('copied');
        }, 2000);
      } catch (err) {
        console.error('Failed to copy text:', err);
      }
    });
  });
}

/* --- Interactive Hero Terminal Simulator --- */
const TERMINAL_DEMOS = {
  init: {
    command: "devinfra init",
    output: `<span class="term-line">🔍 Inspecting directory: <span class="terminal-highlight">./my-app</span></span>
<span class="term-line"><span class="terminal-success">✓</span> Detected <span class="term-bold">Node.js / React</span> Single Page Application</span>
<span class="term-line"><span class="terminal-success">✓</span> Build output directory detected: <span class="terminal-success">./dist</span></span>
<span class="term-line"><span class="terminal-success">✓</span> Package manager: <span class="terminal-dim">npm (package.json present)</span></span>

<span class="term-line">⚙️ Generated <span class="terminal-highlight">platform.yaml</span> manifest:</span>
<span class="terminal-dim">   project:</span> <span class="terminal-success">my-react-app</span>
<span class="terminal-dim">   provider:</span> <span class="terminal-highlight">cloud</span>
<span class="terminal-dim">   services:</span>
<span class="terminal-dim">     web:</span> <span class="term-cyan">[type: static, deploy: object-storage, cdn: true]</span>

<span class="term-line">✨ Baseline configuration written to <span class="terminal-success">platform.yaml</span>!</span>`
  },
  plan: {
    command: "devinfra plan",
    output: `<span class="term-line">📋 Computing topological dependency DAG...</span>
<span class="term-line">🔒 Validating local state against <span class="terminal-highlight">.platform/state.db</span>...</span>

<span class="term-line"><span class="term-bold">Execution Plan (2 actions to provision):</span></span>
<span class="term-line">  <span class="term-badge-create">[+] CREATE</span> <span class="term-type">cloud_storage_bucket</span>        <span class="terminal-success">app-static-assets-prod</span></span>
<span class="term-line">  <span class="term-badge-create">[+] CREATE</span> <span class="term-type">edge_cdn_distribution</span>       <span class="terminal-highlight">E1A2B3C4D5E6F7</span> (Global Edge)</span>

<span class="term-line"><span class="terminal-dim">Estimated Time:</span> <span class="term-yellow">~25s</span>  <span class="terminal-dim">|</span>  <span class="terminal-dim">Destructive Actions:</span> <span class="terminal-success">0</span>  <span class="terminal-dim">|</span>  <span class="terminal-dim">Safety Gates:</span> <span class="terminal-success">PASS</span></span>
<span class="term-line"><span class="terminal-dim">Next: Run</span> <span class="terminal-cmd">devinfra deploy</span> <span class="terminal-dim">to provision cloud infrastructure.</span></span>`
  },
  deploy: {
    command: "devinfra deploy",
    output: `<span class="term-line">🚀 Executing deployment plan for <span class="terminal-highlight">my-react-app</span>...</span>
<span class="term-line"><span class="terminal-success">✓</span> Acquired local state advisory lock (PID: 4120)</span>
<span class="term-line"><span class="terminal-success">✓</span> Storage bucket provisioned: <span class="terminal-success">app-static-assets-prod</span></span>
<span class="term-line"><span class="terminal-success">✓</span> Diff sync: 48 assets uploaded (12.4 MB), 0 unchanged, MD5 verified</span>
<span class="term-line"><span class="terminal-success">✓</span> Global Edge CDN active: <span class="terminal-cmd">https://cdn.example.com</span></span>
<span class="term-line"><span class="terminal-success">✓</span> Edge cache invalidated: <span class="terminal-dim">/* (Duration: 850ms)</span></span>
<span class="term-line"><span class="terminal-success">✓</span> State committed to <span class="terminal-highlight">.platform/state.db</span> <span class="terminal-dim">(SHA-256: e3b0c442...)</span></span>

<span class="term-line">🎉 <span class="term-bold">Deployment finished in 18.4s!</span></span>
<span class="term-line"><span class="terminal-dim">Real-time URL:</span> <a href="https://cdn.example.com" target="_blank" rel="noopener noreferrer" class="term-link">https://cdn.example.com ↗</a></span>`
  },
  status: {
    command: "devinfra status --drift",
    output: `<span class="term-line">🔍 Querying live cloud resources and inspecting out-of-band drift...</span>
<span class="term-line"><span class="terminal-success">●</span> Project: <span class="terminal-highlight">my-react-app</span> <span class="terminal-dim">(Env: production, Region: default)</span></span>

<span class="terminal-dim">Service    Type    Provider Target    Live Status    Drift Detected</span>
<span class="terminal-dim">───────────────────────────────────────────────────────────────────</span>
<span class="term-line">web        static  Storage + CDN      <span class="term-badge-healthy">HEALTHY</span>        <span class="terminal-success">NONE (0 diffs)</span></span>

<span class="term-line"><span class="terminal-dim">State Hash:</span> <span class="terminal-highlight">e3b0c442...</span> <span class="terminal-dim">| Tag:</span> <span class="terminal-dim">platform:managed=true</span> <span class="terminal-dim">|</span> <span class="terminal-success">0 drift warnings</span></span>`
  }
};

function initInteractiveTerminal() {
  const terminalTabs = document.querySelectorAll('.term-tab-btn');
  const termCmdElem = document.getElementById('demo-term-cmd');
  const termBodyElem = document.getElementById('demo-term-body');

  if (!termCmdElem || !termBodyElem) return;

  terminalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const demoKey = tab.getAttribute('data-demo');
      const demo = TERMINAL_DEMOS[demoKey];
      if (!demo) return;

      terminalTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Smooth visual transition
      termBodyElem.classList.add('animating');
      setTimeout(() => {
        termCmdElem.textContent = demo.command;
        termBodyElem.innerHTML = demo.output;
        termBodyElem.classList.remove('animating');
      }, 80);
    });
  });
}

/* --- Interactive Workflow Step Inspector --- */
const WORKFLOW_DETAILS = [
  {
    title: "Step 01: Declarative Intent",
    badge: "platform.yaml",
    detail: "Define high-level application intent (static frontend, container service, serverless function, or background worker) in a simple declarative YAML file without dealing with cloud resource boilerplate.",
    code: `# platform.yaml — declarative application intent
project: my-react-app
provider: cloud
region: default

services:
  web:
    type: static
    deploy: object-storage
    cdn: true
    source: ./dist`
  },
  {
    title: "Step 02: Topological DAG Planning",
    badge: "Diff Calculation",
    detail: "The engine parses your YAML, queries local state at .platform/state.db, and calculates the minimal execution diff (CREATE, UPDATE, DELETE, UNCHANGED) with built-in destructive safety confirmation gates.",
    code: `$ devinfra plan
📋 Computing topological dependency DAG...
🔒 Validating state against .platform/state.db...

Execution Plan (2 actions to provision):
  [+] CREATE cloud_storage_bucket        app-static-assets-prod
  [+] CREATE edge_cdn_distribution       E1A2B3C4D5E6F7 (Global Edge)

Plan: 2 to add, 0 to change, 0 to destroy. Safety gates: PASS.`
  },
  {
    title: "Step 03: Direct Cloud Execution",
    badge: "Native Cloud SDK",
    detail: "Executes directly against your cloud via native SDK APIs. Ambient credentials stay in-memory on your machine. Zero SaaS intermediaries, zero Terraform state locks, and zero external credential exfiltration.",
    code: `$ devinfra deploy
🚀 Executing deployment plan for my-react-app...
✓ Acquired local state advisory lock (PID: 4120)
✓ Storage bucket provisioned: app-static-assets-prod (2.1s)
✓ Diff sync: 48 assets uploaded (12.4 MB), MD5 verified
✓ Global Edge CDN active: https://cdn.example.com
✓ Edge cache invalidated: /* (Duration: 850ms)`
  },
  {
    title: "Step 04: Authoritative Local State",
    badge: "ACID SQLite",
    detail: "State is persisted locally in an ACID SQLite database (.platform/state.db) with SHA-256 configuration hashing, advisory file locks, and cloud tag attribution (platform:managed=true).",
    code: `$ devinfra status --drift
🔍 Querying live cloud resources and inspecting out-of-band drift...
● Project: my-react-app (Env: production, Region: default)

Service    Type    Provider Target    Live Status    Drift Detected
───────────────────────────────────────────────────────────────────
web        static  Storage + CDN      HEALTHY        NONE (0 diffs)

State Hash: e3b0c442... | Tag: platform:managed=true | 0 drift warnings`
  }
];

function initWorkflowInspector() {
  const cards = document.querySelectorAll('.workflow-card');
  const detailBox = document.getElementById('workflow-detail-box');
  if (!detailBox || cards.length === 0) return;

  const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  const renderStep = (index) => {
    const info = WORKFLOW_DETAILS[index];
    if (!info) return;

    detailBox.innerHTML = `
      <div class="workflow-detail-header">
        <span class="workflow-detail-title">${info.title}</span>
        <span class="workflow-detail-badge">${info.badge}</span>
      </div>
      <p style="margin-bottom: 0.65rem; line-height: 1.6;">${info.detail}</p>
      <pre class="workflow-detail-code"><code>${escapeHtml(info.code)}</code></pre>
    `;
  };

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      renderStep(index);
    });
  });

  // Render initial step with rich code view
  renderStep(0);
}

/* --- UI Dashboard Interactive Showcase --- */
const DASHBOARD_TABS_DATA = {
  overview: {
    src: 'assets/dashboard/dashboard-overview.webp',
    alt: 'System Overview Dashboard with Health Gauges and Services Portfolio',
    path: '/overview',
    title: 'System Overview & Telemetry Health Gauges',
    desc: 'Live control plane state and normalized run-rate meters for CPU load, memory headroom, request ingress, and HTTP 5xx error rates.',
    badge: 'Real-Time Telemetry'
  },
  topology: {
    src: 'assets/dashboard/topology-dag.webp',
    alt: 'Infrastructure Topology Directed Acyclic Graph (DAG)',
    path: '/topology',
    title: 'Infrastructure Topology (Interactive DAG)',
    desc: '4-stage Directed Acyclic Graph mapping application intent across ingress, edge CDNs, compute runtimes, and storage primitives.',
    badge: 'Topological DAG'
  },
  simulation: {
    src: 'assets/dashboard/workload-simulation.webp',
    alt: 'Discrete-Event Workload and Cost Simulation',
    path: '/simulation',
    title: 'Workload & Cost Simulation (Discrete-Event Scheduler)',
    desc: 'Interactive "what-if" capacity modeling: forecast diurnal or flash-crowd latency percentiles (p50, p95, p99) and autoscaler spend before provisioning.',
    badge: 'Discrete-Event Engine'
  },
  telemetry: {
    src: 'assets/dashboard/metrics-telemetry.webp',
    alt: 'Performance & Traffic Telemetry Graphs',
    path: '/metrics',
    title: 'Performance & Traffic Telemetry',
    desc: 'Normalized compute utilization profiles, active memory saturation headroom, and throughput volume curves across 15m to 7d time windows.',
    badge: 'Normalized Metrics'
  },
  services: {
    src: 'assets/dashboard/services-catalog.webp',
    alt: 'Services Catalog & Cloud Primitives Mapping',
    path: '/services',
    title: 'Services Catalog & Cloud Primitives Mapping',
    desc: 'Inspect declared services, source roots, and port configurations with direct links and one-click copy for live cloud resource IDs.',
    badge: 'Service Discovery'
  },
  audit: {
    src: 'assets/dashboard/audit-history.webp',
    alt: 'Deployments & Audit History Ledger',
    path: '/audit',
    title: 'Deployments & Audit History',
    desc: 'Immutable local audit trail of planned and executed infrastructure operations stored in SQLite with SHA-256 configuration fingerprints.',
    badge: 'ACID Audit Trail'
  }
};

function initDashboardShowcase() {
  const tabBtns = document.querySelectorAll('.dash-tab-btn');
  const imgElem = document.getElementById('dash-showcase-img');
  const pathElem = document.getElementById('dash-showcase-path');
  const titleElem = document.getElementById('dash-showcase-title');
  const descElem = document.getElementById('dash-showcase-desc');
  const badgeElem = document.getElementById('dash-showcase-badge');

  if (!imgElem || tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabKey = btn.getAttribute('data-dash-tab');
      tabBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      const data = DASHBOARD_TABS_DATA[tabKey];
      if (!data) return;

      tabBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');

      btn.setAttribute('aria-pressed', 'true');
      imgElem.style.opacity = '0.35';
      setTimeout(() => {
        imgElem.src = data.src;
        imgElem.alt = data.alt;
        if (pathElem) pathElem.textContent = data.path;
        if (titleElem) titleElem.textContent = data.title;
        if (descElem) descElem.textContent = data.desc;
        if (badgeElem) badgeElem.textContent = data.badge;
        imgElem.style.opacity = '1';
      }, 120);
    });
  });
}

/* --- Downloads OS Auto-Detection --- */
function initDownloadsDetection() {
  const osLabel = document.getElementById('detected-os-label');
  const title = document.getElementById('detected-download-title');
  const desc = document.getElementById('detected-download-desc');
  const primaryBtn = document.getElementById('detected-primary-btn');
  const primaryText = document.getElementById('detected-primary-text');
  const primarySize = document.getElementById('detected-primary-size');
  const secondaryBtn = document.getElementById('detected-secondary-btn');
  const secondaryText = document.getElementById('detected-secondary-text');

  if (!primaryBtn) return;

  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '').toLowerCase();

  const isMac = ua.includes('mac') || platform.includes('mac');
  const isLinux = (ua.includes('linux') || platform.includes('linux')) && !ua.includes('android');

  if (isMac) {
    if (osLabel) osLabel.textContent = 'Detected: macOS (Intel / Apple Silicon via Rosetta 2)';
    if (title) title.textContent = 'DevInfra Desktop for macOS';
    if (desc) desc.textContent = 'DevInfra.app Intel bundle for macOS Monterey, Ventura, Sonoma, and Sequoia. Apple Silicon requires Rosetta 2.';
    primaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/DevInfra-darwin-x64-0.1.3.zip';
    if (primaryText) primaryText.textContent = 'Download Intel Bundle (.zip)';
    if (primarySize) primarySize.textContent = '(154.3 MB)';
    if (secondaryBtn) {
      secondaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/DevInfra-All-Platforms-v0.1.3.zip';
      if (secondaryText) secondaryText.textContent = 'All-in-One Bundle';
    }
  } else if (isLinux) {
    if (osLabel) osLabel.textContent = 'Detected: Linux 64-bit (x86_64)';
    if (title) title.textContent = 'DevInfra Desktop for Linux';
    if (desc) desc.textContent = 'Native Linux packages: Debian/Ubuntu (.deb), Universal AppImage (Fedora, Arch, openSUSE, RHEL), or standalone tarball (.tar.gz).';
    primaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/devinfra_0.1.3_amd64.deb';
    if (primaryText) primaryText.textContent = 'Download Debian / Ubuntu (.deb)';
    if (primarySize) primarySize.textContent = '(152.3 MB)';
    if (secondaryBtn) {
      secondaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/DevInfra-0.1.3.AppImage';
      if (secondaryText) secondaryText.textContent = 'Download Universal AppImage';
    }
  } else {
    // Default to Windows
    if (osLabel) osLabel.textContent = 'Detected: Windows 64-bit (x64)';
    if (title) title.textContent = 'DevInfra Desktop for Windows';
    if (desc) desc.textContent = 'Standard 1-click Windows User Installer with Desktop and Start Menu integration.';
    primaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/DevInfraSetup.exe';
    if (primaryText) primaryText.textContent = 'Download User Installer (.exe)';
    if (primarySize) primarySize.textContent = '(182.1 MB)';
    if (secondaryBtn) {
      secondaryBtn.href = 'https://github.com/Move2Move/devinfra_website/releases/download/v0.1.3/DevInfraSetup.msi';
      if (secondaryText) secondaryText.textContent = 'Download System Installer (.msi)';
    }
  }
}

/* --- Tabs Component --- */
function initTabs() {
  document.querySelectorAll('.tabs-container').forEach(container => {
    const navButtons = container.querySelectorAll('.tab-btn');
    const tabPanes = container.querySelectorAll('.tab-content');

    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');

        navButtons.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPane = container.querySelector(`#${targetId}`);
        if (targetPane) {
          targetPane.classList.add('active');
        }
      });
    });
  });
}

/* --- Documentation Search Filter --- */
function initDocSearch() {
  const searchInput = document.getElementById('doc-search');
  if (!searchInput) return;

  const docSections = document.querySelectorAll('.doc-searchable');

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    docSections.forEach(section => {
      const text = section.innerText.toLowerCase();
      if (!query || text.includes(query)) {
        section.style.display = '';
      } else {
        section.style.display = 'none';
      }
    });
  });
}

/* --- Keep the documentation outline aligned with the reading position. --- */
function initDocsScrollSpy() {
  const sidebar = document.querySelector('.docs-sidebar');
  if (!sidebar) return;

  const items = Array.from(sidebar.querySelectorAll('a[href^="#"]'))
    .map(link => ({ link, target: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.target)
    .sort((a, b) => a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  if (!items.length) return;

  let current = null;
  let pending = false;
  function update() {
    pending = false;
    const visible = items.filter(item => item.target.getClientRects().length);
    const headerBottom = document.querySelector('.navbar')?.getBoundingClientRect().bottom || 0;
    const outlineBottom = document.querySelector('.docs-outline-toggle')?.getBoundingClientRect().bottom || 0;
    const readingLine = Math.max(headerBottom + 32, outlineBottom + 32);
    let active = visible[0] || null;
    for (const item of visible) {
      if (item.target.getBoundingClientRect().top <= readingLine + 2) active = item;
      else break;
    }
    if (active === current) return;
    current = active;
    const currentLabel = document.querySelector('.docs-current-section');
    if (currentLabel) currentLabel.textContent = active?.link.textContent || 'Contents';
    items.forEach(({ link }) => {
      const selected = link === active?.link;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    // Scroll only the sidebar; scrollIntoView would also move the document.
    if (active && sidebar.getClientRects().length) {
      const bounds = sidebar.getBoundingClientRect();
      const linkBounds = active.link.getBoundingClientRect();
      if (linkBounds.top < bounds.top + 12) sidebar.scrollTop += linkBounds.top - bounds.top - 12;
      else if (linkBounds.bottom > bounds.bottom - 12) sidebar.scrollTop += linkBounds.bottom - bounds.bottom + 12;
    }
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('pageshow', schedule);
  window.addEventListener('load', schedule);
  document.getElementById('doc-search')?.addEventListener('input', schedule);
  update();
}

/* --- Mobile Menu & Drawer --- */
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-drawer');

  if (menuBtn && drawer) {
    const hamburgerSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    const closeSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    const toggleDrawer = (open) => {
      const isOpen = open !== undefined ? open : !drawer.classList.contains('open');
      if (isOpen) {
        drawer.classList.add('open');
        menuBtn.innerHTML = closeSvg;
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        drawer.classList.remove('open');
        menuBtn.innerHTML = hamburgerSvg;
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDrawer();
    });

    // Close when clicking any nav link inside drawer
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleDrawer(false));
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!drawer.contains(e.target) && !menuBtn.contains(e.target)) {
        toggleDrawer(false);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleDrawer(false);
    });
  }
}

/* --- Scroll Transitions & Scroll UX --- */
function initScrollTransitions() {
  // 1. Reveal on scroll using IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // 2. Reading progress bar & Navbar scroll elevation
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.querySelector('.navbar');
  const backToTopBtn = document.getElementById('back-to-top');

  let ticking = false;

  const handleScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Progress bar width
    if (progressBar && docHeight > 0) {
      const progress = Math.min(Math.max((scrollY / docHeight) * 100, 0), 100);
      progressBar.style.width = `${progress}%`;
    }

    // Navbar elevation on scroll
    if (navbar) {
      if (scrollY > 15) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });

  // 3. Back to top button click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Run once on load to initialize states
  handleScroll();
}

/* Mobile documentation contents, using the same outline and search as desktop. */
function initDocsOutline() {
  const button = document.querySelector('.docs-outline-toggle');
  const sidebar = document.querySelector('.docs-sidebar');
  if (!button || !sidebar) return;
  const setOpen = open => {
    button.setAttribute('aria-expanded', String(open));
    sidebar.classList.toggle('mobile-open', open);
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a') && matchMedia('(max-width: 1024px)').matches) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  matchMedia('(max-width: 1024px)').addEventListener('change', () => setOpen(false));
}
