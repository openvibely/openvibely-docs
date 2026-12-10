import { mkdir, readFile, rm, writeFile, copyFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = process.cwd();
const srcDir = join(root, 'src');
const pagesDir = join(srcDir, 'pages');
const publicDir = join(root, 'public');
const distDir = join(root, 'dist');
const siteUrl = 'https://docs.openvibely.ai';
const stylesVersion = createHash('sha256')
  .update(await readFile(join(publicDir, 'assets', 'styles.css')))
  .digest('hex')
  .slice(0, 12);

const outlineVersion = createHash('sha256')
  .update(await readFile(join(publicDir, 'assets', 'page-outline.js')))
  .digest('hex')
  .slice(0, 12);

const hubs = [
  {
    id: 'guides',
    label: 'Guides',
    groups: [
      {
        section: 'Get Started',
        items: [
          ['Overview', 'index.md', 'The product, the web UI, and the main workflow'],
          ['Features Overview', 'features-overview.md', 'A high-level hub for the OpenVibely app'],
          ['Install', 'installation.md', 'Run OpenVibely and open the web app'],
          ['Quickstart', 'quickstart.md', 'Use the UI to create a project and run work'],
          ['First-Time Setup', 'first-time-setup.md', 'Recommended setup order inside the app'],
          ['Learning Paths', 'learning-paths.md', 'Pick the path that matches your role'],
        ],
      },
      {
        section: 'Workspace',
        items: [
          ['Workspace Overview', 'dashboard.md', 'Find your way around project work and settings'],
          ['Projects', 'projects.md', 'Create, switch, and configure workspaces'],
          ['Chat', 'chat.md', 'Plan and orchestrate from a project conversation'],
          ['Tasks', 'tasks.md', 'Run, monitor, and review AI coding work'],
          ['Custom Pages', 'custom-pages.md', 'Build project dashboards and tools with page-aware chat'],
          ['Automations', 'automations.md', 'Connect supported capabilities in live visual graphs'],
        ],
      },
      {
        section: 'Views & Setup',
        items: [
          ['Schedule', 'schedule.md', 'Calendar-driven project work'],
          ['Alerts', 'alerts.md', 'Failures and follow-up notifications'],
          ['Analytics', 'analytics.md', 'Task outcomes, model performance, and provider usage'],
          ['Project Computers', 'project-computers.md', 'Local task desktops, browsers, and skill demonstrations'],
          ['Servers', 'servers.md', 'Connect installations and choose where work runs'],
          ['Settings', 'settings.md', 'Appearance controls and every Settings destination'],
          ['Keyboard Shortcuts', 'keyboard-shortcuts.md', 'Keyboard controls and their focus requirements'],
        ],
      },
    ],
  },
  {
    id: 'workflows',
    label: 'Workflows',
    groups: [
      {
        section: 'Agents & Learning',
        items: [
          ['Agents Overview', 'agents.md', 'Reusable AI worker profiles'],
          ['Memory', 'memory.md', 'Autonomous project memory creation, recall, updates, and consolidation'],
          ['Skill Curation', 'skills-and-learning.md', 'OpenVibely curates reusable skills from completed work'],
          ['Multi-Agent Workflows', 'workflows.md', 'Coordinate work across agents'],
          ['Lifecycle Hooks', 'lifecycle-hooks.md', 'Supporting hooks for memory, skills, routing, and learning'],
        ],
      },
      {
        section: 'Execution',
        items: [
          ['Task Lifecycle', 'task-lifecycle.md', 'From prompt to queued, running, completed, or failed'],
          ['Swarm Orchestration', 'swarm-orchestration.md', 'Coordinate planner, worker, reviewer, and merger task roles'],
          ['Task Threads & Follow-Ups', 'task-threads-followups.md', 'Continue one task through queued follow-ups and preserved context'],
          ['Task Goals', 'task-goals.md', 'Persistent objectives with autonomous continuation and evaluation'],
          ['Task Chaining & Branch Lineage', 'task-chaining.md', 'Dependent work with parent/child task and branch context'],
          ['Prompt Queue & Steering', 'prompt-queue-steering.md', 'Keep chat moving with queued follow-ups and active-turn steering'],
          ['Scheduled Task Runs', 'scheduled-tasks.md', 'Recurring, one-off, and system maintenance runs'],
        ],
      },
      {
        section: 'Review & Files',
        items: [
          ['Task Diffs & Review', 'task-diffs-review.md', 'Inspect generated file changes, live diffs, and review comments'],
          ['Review Workflows', 'review-workflows.md', 'Inspect, comment on, merge, or publish generated changes'],
          ['Git Worktrees & Merge Safety', 'git-worktrees.md', 'Isolated changes, branch safety, conflicts, and cleanup'],
          ['Attachments As Context', 'attachments.md', 'Files attached to chat, tasks, queues, and follow-ups'],
          ['Documents With Paperworks', 'documents.md', 'Create and edit Word files, spreadsheets, presentations, and PDFs'],
          ['Runtime Capabilities', 'runtime-capabilities.md', 'Mode, provider, agent, and integration action boundaries'],
          ['Insights', 'insights.md', 'Pulse and Reflection'],
        ],
      },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    groups: [
      {
        section: 'Models',
        items: [
          ['Models Overview', 'models.md', 'Provider access and model defaults'],
          ['Mixture of Models', 'mixture-of-models.md', 'Reference-model advice with an acting aggregator'],
          ['Model Selection & Tool Policy', 'model-selection-tool-policy.md', 'Mode-gated tools, provider behavior, and model choice'],
          ['Model Providers', 'model-providers.md', 'Provider-specific setup details'],
          ['Worker Capacity & Dispatch', 'workers.md', 'Capacity controls for active execution'],
        ],
      },
      {
        section: 'Channels',
        items: [
          ['Channels Overview', 'channels.md', 'How external channels connect to projects'],
          ['Outbound Messaging', 'outbound-messaging.md', 'Project-scoped destinations and proactive agent sends'],
          ['GitHub', 'github.md', 'Repository access and pull request workflows'],
          ['Slack', 'slack.md', 'Team chat integration'],
          ['Telegram', 'telegram.md', 'Mobile bot control'],
          ['Discord', 'discord.md', 'Bot DMs, mentioned server messages, threads, and attachments'],
          ['Email', 'email.md', 'Authorized inbox intake and threaded SMTP replies'],
          ['X', 'x.md', 'Mention-driven project work through X'],
          ['Webhook Triggers', 'webhooks.md', 'Create one project task from trusted external systems'],
        ],
      },
    ],
  },
  {
    id: 'reference',
    label: 'Reference',
    groups: [
      {
        section: 'Platforms',
        items: [
          ['Deployment Modes', 'deployment.md', 'Server, desktop, Docker, and VPS setups'],
          ['Updates', 'updates.md', 'Desktop, binary, Docker, and source update paths'],
          ['Authentication', 'authentication.md', 'Local auth, OAuth, and access control'],
          ['Configuration', 'configuration.md', 'Runtime settings for operators'],
          ['Environment Variables', 'environment.md', 'Complete environment variable reference'],
        ],
      },
      {
        section: 'Gateway & Ops',
        items: [
          ['API Reference', 'api-reference.md', 'Swagger and integration endpoints'],
          ['Routes', 'routes.md', 'Implemented web and API routes'],
          ['Troubleshooting', 'troubleshooting.md', 'Common setup and runtime issues'],
          ['Glossary', 'glossary.md', 'Product terms and meanings'],
          ['LLM Index', 'llms.md', 'Machine-readable docs entry points'],
        ],
      },
    ],
  },
];

const allGroups = hubs.flatMap(hub => hub.groups);

function slugFor(file) {
  if (file === 'index.md') return 'index.html';
  return file.replace(/\.md$/, '.html');
}

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inlineMarkdown(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return out;
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let inCode = false;
  let codeLang = '';
  let code = [];
  let inList = false;
  let inTable = false;
  let tableRows = [];

  function closeList() {
    if (inList) {
      html += '</ul>\n';
      inList = false;
    }
  }

  function closeTable() {
    if (!inTable) return;
    html += '<div class="table-wrap"><table>\n';
    tableRows.forEach((row, index) => {
      const tag = index === 0 ? 'th' : 'td';
      if (index === 1 && row.every(cell => /^:?-{3,}:?$/.test(cell.trim()))) return;
      html += '<tr>' + row.map(cell => `<${tag}>${inlineMarkdown(cell.trim())}</${tag}>`).join('') + '</tr>\n';
    });
    html += '</table></div>\n';
    inTable = false;
    tableRows = [];
  }

  for (const line of lines) {
    if (line.startsWith('```')) {
      closeList();
      closeTable();
      if (!inCode) {
        inCode = true;
        codeLang = line.slice(3).trim();
        code = [];
      } else {
        html += `<div class="code-block"><pre><code class="language-${escapeHtml(codeLang)}">${escapeHtml(code.join('\n'))}</code></pre><button class="code-copy" type="button" data-copy-code aria-label="Copy code">Copy</button></div>\n`;
        inCode = false;
        codeLang = '';
        code = [];
      }
      continue;
    }

    if (inCode) {
      code.push(line);
      continue;
    }

    if (/^\|.*\|$/.test(line.trim())) {
      closeList();
      inTable = true;
      tableRows.push(line.trim().slice(1, -1).split('|'));
      continue;
    }
    closeTable();

    if (line.trim() === '') {
      closeList();
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      html += `<h${level} id="${id}">${inlineMarkdown(text)}</h${level}>\n`;
      continue;
    }

    const bullet = line.match(/^-\s+(.*)$/);
    if (bullet) {
      if (!inList) {
        html += '<ul>\n';
        inList = true;
      }
      html += `<li>${inlineMarkdown(bullet[1])}</li>\n`;
      continue;
    }

    html += `<p>${inlineMarkdown(line.trim())}</p>\n`;
  }

  closeList();
  closeTable();
  return html;
}

function titleFromMarkdown(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : 'OpenVibely Docs';
}

function seoTitle(title) {
  const candidates = [
    `${title} | OpenVibely Documentation`,
    `${title} Guide | OpenVibely Documentation`,
    `${title} | OpenVibely Docs`,
    `${title} Guide | OpenVibely AI Coding Documentation`,
    `${title} Guide | OpenVibely AI Docs`,
    `${title} | OpenVibely AI Coding Platform Documentation`,
    `${title} Documentation | OpenVibely AI Coding Platform`,
  ];
  return candidates.find(candidate => candidate.length >= 50 && candidate.length <= 60)
    || candidates.reduce((best, candidate) => Math.abs(candidate.length - 55) < Math.abs(best.length - 55) ? candidate : best);
}

function seoDescription(title, summary) {
  const base = `Learn how to use ${title} in OpenVibely. ${summary.replace(/[.!?]+$/, '')}.`;
  const closings = [
    'Explore next steps.',
    'Explore practical next steps.',
    'Explore practical setup and next steps.',
    'Get practical workflow guidance and next steps.',
    'Get practical, UI-first workflow guidance and next steps.',
    'Get practical, UI-first guidance for secure AI coding workflows.',
    'Use practical guidance for secure, self-hosted AI coding workflows.',
    'Get practical, UI-first guidance for secure AI coding workflows and teams.',
    'Get practical, UI-first guidance for secure, self-hosted AI coding workflows.',
    'Get practical, UI-first guidance for secure, self-hosted AI coding workflows and teams.',
    'Use practical, UI-first guidance to build secure, self-hosted AI coding workflows for your team.',
  ];
  const description = closings
    .map(closing => `${base} ${closing}`)
    .find(candidate => candidate.length >= 150 && candidate.length <= 160);
  if (!description) throw new Error(`SEO description length cannot be satisfied for ${title}`);
  return description;
}

function canonicalUrl(file) {
  return file === 'index.md' ? `${siteUrl}/` : `${siteUrl}/${slugFor(file)}`;
}

function sourceModifiedDate(file) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', join('src', 'pages', file)], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return date || null;
  } catch {
    return null;
  }
}

function pageDetails(file) {
  for (const hub of hubs) {
    for (const group of hub.groups) {
      const item = group.items.find(([, itemFile]) => itemFile === file);
      if (item) return { hub, group: group.section, label: item[0], summary: item[2] };
    }
  }
  throw new Error(`Navigation details missing for ${file}`);
}

function hubFirstSlug(hub) {
  return slugFor(hub.groups[0].items[0][1]);
}

function hubLinks(activeHubId) {
  return hubs.map(hub => {
    const current = hub.id === activeHubId ? ' aria-current="true"' : '';
    return `<a href="${hubFirstSlug(hub)}" data-hub="${hub.id}"${current}>${escapeHtml(hub.label)}</a>`;
  }).join('');
}

function sidebar(activeHub, activeFile) {
  return activeHub.groups.map(group => {
    const items = group.items.map(([label, file]) => {
      const active = file === activeFile ? ' active' : '';
      return `<a class="nav-link${active}" href="${slugFor(file)}"${active ? ' aria-current="page"' : ''}><span>${escapeHtml(label)}</span></a>`;
    }).join('\n');
    return `<div class="side-group"><div class="side-group-title">${escapeHtml(group.section)}</div><div class="side-items">${items}</div></div>`;
  }).join('\n');
}

function tableOfContents(html) {
  // Use rendered headings so fenced examples cannot become phantom sections.
  const headings = [...html.matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)];
  if (headings.filter(match => match[1] === '2').length < 3) return '';
  const items = headings.map(([, level, id, label]) => {
    const text = label.replace(/<[^>]*>/g, '');
    return `<li class="toc-level-${level}"><a href="#${id}">${text}</a></li>`;
  });
  return `<nav class="table-of-contents" aria-label="On this page"><ul>${items.join('')}</ul></nav>`;
}

function installChooser() {
  return `<section class="install-chooser" data-install-chooser aria-label="Install OpenVibely">
    <div class="install-chooser-heading">
      <div>
        <span class="install-chooser-label">Recommended command</span>
        <strong class="install-chooser-title" data-install-selection>Desktop app for your system</strong>
        <p data-install-detection aria-live="polite">Detecting your system...</p>
      </div>
      <span class="install-architecture" data-install-architecture>Architecture: auto</span>
    </div>
    <div class="install-options">
      <fieldset>
        <legend>Operating system</legend>
        <div class="install-segments" data-install-os>
          <button type="button" data-value="macos" aria-pressed="false">macOS</button>
          <button type="button" data-value="linux" aria-pressed="false">Linux</button>
          <button type="button" data-value="windows" aria-pressed="false">Windows</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>App type</legend>
        <div class="install-segments" data-install-variant>
          <button type="button" data-value="desktop" aria-pressed="true">Desktop</button>
          <button type="button" data-value="binary" aria-pressed="false">Server</button>
        </div>
      </fieldset>
    </div>
    <div class="install-command">
      <span class="prompt-sigil" aria-hidden="true">$</span>
      <code data-install-command>curl -fsSL https://openvibely.ai/install.sh | bash -s -- --variant desktop</code>
      <button type="button" data-install-copy title="Copy install command">Copy</button>
    </div>
    <p class="install-note" data-install-note>The installer selects the matching amd64 or arm64 artifact.</p>
  </section>`;
}

function clientScript() {
  return `<script>
    (function () {
      var sidebar = document.querySelector('.sidebar');
      var sidebarNav = document.querySelector('.sidebar-nav');
      var topbar = document.querySelector('.topbar');
      function syncTopbar() {
        if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 8);
      }
      syncTopbar();
      window.addEventListener('pageshow', syncTopbar);
      var docsShell = document.querySelector('.docs-shell');
      var skipLink = document.querySelector('.skip-link');
      var toggle = document.querySelector('.menu-toggle');
      var backdrop = document.querySelector('.nav-backdrop');
      var mobileNav = window.matchMedia('(max-width: 900px)');
      var searchTrigger = document.querySelector('#open-search');
      var cmdkBackdrop = document.querySelector('#cmdk-backdrop');
      var cmdkInput = document.querySelector('#docs-search');
      var cmdkList = document.querySelector('#cmdk-list');
      var searchIndex = null;
      var searchPromise = null;
      var searchFailed = false;
      var selectedHit = -1;
      var lastFocusedBeforeSearch = null;

      function setNavOpen(open, restoreFocus) {
        document.body.classList.toggle('nav-open', open);
        if (sidebar) {
          sidebar.setAttribute('aria-hidden', mobileNav.matches && !open ? 'true' : 'false');
          sidebar.toggleAttribute('inert', mobileNav.matches && !open);
        }
        if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && mobileNav.matches && sidebar) {
          var firstLink = sidebar.querySelector('a');
          if (firstLink) firstLink.focus();
        }
        if (restoreFocus && mobileNav.matches && toggle) toggle.focus();
      }

      function escapeText(value) {
        return String(value)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function loadSearchIndex() {
        if (searchIndex) return Promise.resolve(searchIndex);
        if (!cmdkBackdrop || !cmdkBackdrop.dataset || !cmdkBackdrop.dataset.searchIndex) return Promise.resolve([]);
        searchFailed = false;
        if (!searchPromise) {
          searchPromise = fetch(cmdkBackdrop.dataset.searchIndex, { headers: { Accept: 'application/json' } })
            .then(function (res) {
              if (!res.ok) throw new Error('Search index request failed');
              return res.json();
            })
            .then(function (data) {
              if (!Array.isArray(data)) throw new Error('Search index payload is invalid');
              searchIndex = data;
              searchFailed = false;
              return searchIndex;
            })
            .catch(function () {
              searchPromise = null;
              searchFailed = true;
              return null;
            });
        }
        return searchPromise;
      }

      function syncActiveOption(options) {
        options.forEach(function (el, index) {
          el.setAttribute('aria-selected', index === selectedHit ? 'true' : 'false');
        });
        if (cmdkInput) {
          if (selectedHit >= 0 && options[selectedHit] && options[selectedHit].id) {
            cmdkInput.setAttribute('aria-activedescendant', options[selectedHit].id);
          } else {
            cmdkInput.removeAttribute('aria-activedescendant');
          }
        }
      }

      function renderSearchResults(query) {
        if (!cmdkList) return;
        if (searchIndex === null) {
          selectedHit = -1;
          if (cmdkInput) cmdkInput.removeAttribute('aria-activedescendant');
          cmdkList.innerHTML = searchFailed
            ? '<div class="cmdk-empty">Unable to load search index. Reopen search to retry.</div>'
            : '<div class="cmdk-empty">Loading documentation index…</div>';
          return;
        }
        var items = searchIndex;
        var term = (query || '').trim().toLowerCase();
        var hits = items.filter(function (item) {
          if (!term) return true;
          return item.label.toLowerCase().includes(term)
            || item.group.toLowerCase().includes(term)
            || item.hub.toLowerCase().includes(term)
            || item.summary.toLowerCase().includes(term);
        }).slice(0, 16);
        selectedHit = hits.length ? 0 : -1;
        if (!hits.length) {
          if (cmdkInput) cmdkInput.removeAttribute('aria-activedescendant');
          cmdkList.innerHTML = '<div class="cmdk-empty">No matching documentation pages</div>';
          return;
        }
        cmdkList.innerHTML = hits.map(function (hit, index) {
          return '<a class="cmdk-item" id="cmdk-opt-' + index + '" role="option" tabindex="-1" aria-selected="' + (index === 0 ? 'true' : 'false') + '" href="' + escapeText(hit.href) + '">'
            + '<span>' + escapeText(hit.label) + '</span>'
            + '<small>' + escapeText(hit.hub + ' · ' + hit.group) + '</small>'
            + '</a>';
        }).join('');
        if (cmdkInput) cmdkInput.setAttribute('aria-activedescendant', 'cmdk-opt-0');
      }

      function setSearchBackgroundInert(inert) {
        [topbar, docsShell, skipLink].forEach(function (el) {
          if (!el) return;
          el.toggleAttribute('inert', inert);
          if (inert) el.setAttribute('aria-hidden', 'true');
          else el.removeAttribute('aria-hidden');
        });
      }

      function setSearchOpen(open, restoreFocus) {
        if (!cmdkBackdrop) return;
        if (!open && cmdkBackdrop.hidden) return;
        if (open) {
          var active = document.activeElement;
          lastFocusedBeforeSearch = active && active !== document.body ? active : searchTrigger;
          setNavOpen(false, false);
        }
        cmdkBackdrop.hidden = !open;
        document.body.classList.toggle('search-open', open);
        setSearchBackgroundInert(open);
        if (cmdkInput) cmdkInput.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          if (cmdkInput) {
            cmdkInput.value = '';
            cmdkInput.focus();
          }
          renderSearchResults('');
          loadSearchIndex().then(function () {
            if (!cmdkBackdrop.hidden) renderSearchResults(cmdkInput ? cmdkInput.value : '');
          });
        } else {
          if (cmdkInput) cmdkInput.removeAttribute('aria-activedescendant');
          if (restoreFocus) {
            var target = lastFocusedBeforeSearch;
            var blocked = !target
              || target === document.body
              || target.isConnected === false
              || (typeof target.closest === 'function' && Boolean(target.closest('[inert]')));
            if (blocked || typeof target.focus !== 'function') target = searchTrigger;
            if (target && typeof target.focus === 'function') target.focus();
          }
        }
      }

      if (searchTrigger) {
        searchTrigger.addEventListener('click', function () {
          setSearchOpen(true, false);
        });
      }
      if (cmdkBackdrop) {
        cmdkBackdrop.addEventListener('click', function (event) {
          if (event.target === cmdkBackdrop) setSearchOpen(false, true);
        });
        cmdkBackdrop.addEventListener('keydown', function (event) {
          if (event.key === 'Tab' && !cmdkBackdrop.hidden && cmdkInput) {
            event.preventDefault();
            cmdkInput.focus();
          }
        });
      }
      if (cmdkList) {
        cmdkList.addEventListener('mousemove', function (event) {
          var item = event.target.closest('.cmdk-item');
          if (!item) return;
          var options = Array.from(cmdkList.querySelectorAll('.cmdk-item'));
          var index = options.indexOf(item);
          if (index >= 0 && index !== selectedHit) {
            selectedHit = index;
            syncActiveOption(options);
          }
        });
      }
      if (cmdkInput) {
        cmdkInput.addEventListener('input', function () {
          renderSearchResults(cmdkInput.value);
        });
        cmdkInput.addEventListener('keydown', function (event) {
          if (!cmdkList) return;
          var options = Array.from(cmdkList.querySelectorAll('.cmdk-item'));
          if (!options.length) return;
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            selectedHit = (selectedHit + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
            syncActiveOption(options);
            if (typeof options[selectedHit].scrollIntoView === 'function') {
              options[selectedHit].scrollIntoView({ block: 'nearest' });
            }
          } else if (event.key === 'Enter' && selectedHit >= 0 && options[selectedHit]) {
            event.preventDefault();
            var url = new URL(options[selectedHit].href, window.location.href);
            setSearchOpen(false, false);
            navigate(url, true, true);
          }
        });
      }

      if (toggle) {
        toggle.addEventListener('click', function () {
          setNavOpen(!document.body.classList.contains('nav-open'), false);
        });
      }
      if (backdrop) {
        backdrop.addEventListener('click', function () {
          setNavOpen(false, true);
        });
      }
      document.addEventListener('keydown', function (event) {
        if ((event.metaKey || event.ctrlKey) && event.key && event.key.toLowerCase() === 'k') {
          event.preventDefault();
          setSearchOpen(cmdkBackdrop ? cmdkBackdrop.hidden : false, true);
          return;
        }
        if (event.key === 'Escape') {
          if (cmdkBackdrop && !cmdkBackdrop.hidden) {
            setSearchOpen(false, true);
            return;
          }
          if (document.body.classList.contains('nav-open')) setNavOpen(false, true);
        }
      });
      mobileNav.addEventListener('change', function () {
        setNavOpen(false, false);
      });

      if (sidebar) {
        var savedScroll = sessionStorage.getItem('openvibely-docs-sidebar-scroll');
        if (savedScroll !== null) sidebar.scrollTop = Number(savedScroll) || 0;
        sidebar.addEventListener('scroll', function () {
          sessionStorage.setItem('openvibely-docs-sidebar-scroll', String(sidebar.scrollTop));
        }, { passive: true });
        window.addEventListener('beforeunload', function () {
          sessionStorage.setItem('openvibely-docs-sidebar-scroll', String(sidebar.scrollTop));
        });
      }

      var navigationController;
      var renderedPage = window.location.pathname + window.location.search;
      var scrollStateKey = 'openvibelyDocsScroll';

      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

      var scrollSaveTimer;
      function saveScrollPosition() {
        window.clearTimeout(scrollSaveTimer);
        var state = Object.assign({}, history.state || {});
        state[scrollStateKey] = { x: window.scrollX, y: window.scrollY };
        history.replaceState(state, '', window.location.href);
      }

      saveScrollPosition();
      // History writes on every animation frame can trigger browser navigation
      // throttling, dropping later pushState calls while the article changes.
      // Navigation still saves immediately; scrolling saves once it settles.
      window.addEventListener('scroll', function () {
        syncTopbar();
        window.clearTimeout(scrollSaveTimer);
        scrollSaveTimer = window.setTimeout(saveScrollPosition, 200);
      }, { passive: true });

      function normalizePath(pathname) {
        return pathname === '/' ? '/index.html' : pathname;
      }

      function updateActiveHub(hubId) {
        if (!hubId) return;
        document.querySelectorAll('[data-hub]').forEach(function (link) {
          if (link.tagName !== 'A') return;
          if (link.dataset.hub === hubId) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      }

      function updateActiveLink(url) {
        var targetPath = normalizePath(url.pathname);
        document.querySelectorAll('.nav-link').forEach(function (link) {
          var active = normalizePath(new URL(link.href, window.location.href).pathname) === targetPath;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }

      function syncSeo(nextDocument) {
        ['meta[name="description"]', 'meta[name="robots"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]'].forEach(function (selector) {
          var current = document.querySelector(selector);
          var next = nextDocument.querySelector(selector);
          if (current && next) current.setAttribute('content', next.getAttribute('content'));
        });
        var currentCanonical = document.querySelector('link[rel="canonical"]');
        var nextCanonical = nextDocument.querySelector('link[rel="canonical"]');
        if (currentCanonical && nextCanonical) currentCanonical.setAttribute('href', nextCanonical.getAttribute('href'));
        var currentStructuredData = document.querySelector('[data-seo="structured-data"]');
        var nextStructuredData = nextDocument.querySelector('[data-seo="structured-data"]');
        if (currentStructuredData && nextStructuredData) currentStructuredData.textContent = nextStructuredData.textContent;
      }

      function initInstallChooser() {
        var chooser = document.querySelector('[data-install-chooser]');
        if (!chooser || chooser.dataset.ready === 'true') return;
        chooser.dataset.ready = 'true';

        var userAgent = navigator.userAgent || '';
        var platform = navigator.userAgentData && navigator.userAgentData.platform
          ? navigator.userAgentData.platform
          : (navigator.platform || userAgent);
        var os = /win/i.test(platform) ? 'windows' : /mac/i.test(platform) ? 'macos' : /linux|x11/i.test(platform) ? 'linux' : 'macos';
        var variant = 'desktop';
        var architecture = /arm64|aarch64/i.test(userAgent) ? 'arm64' : /x86_64|x64|win64|amd64/i.test(userAgent) ? 'amd64' : '';
        var detection = chooser.querySelector('[data-install-detection]');
        var selection = chooser.querySelector('[data-install-selection]');
        var architectureBadge = chooser.querySelector('[data-install-architecture]');
        var command = chooser.querySelector('[data-install-command]');
        var note = chooser.querySelector('[data-install-note]');
        var copy = chooser.querySelector('[data-install-copy]');

        function osLabel(value) {
          return value === 'windows' ? 'Windows' : value === 'linux' ? 'Linux' : 'macOS';
        }

        function installCommand() {
          if (os === 'windows') {
            return '& ([scriptblock]::Create((irm https://openvibely.ai/install.ps1))) -Variant ' + variant;
          }
          return 'curl -fsSL https://openvibely.ai/install.sh | bash -s -- --variant ' + variant;
        }

        function render() {
          chooser.querySelectorAll('[data-install-os] button').forEach(function (button) {
            button.setAttribute('aria-pressed', button.dataset.value === os ? 'true' : 'false');
          });
          chooser.querySelectorAll('[data-install-variant] button').forEach(function (button) {
            button.setAttribute('aria-pressed', button.dataset.value === variant ? 'true' : 'false');
          });
          command.textContent = installCommand();
          selection.textContent = osLabel(os) + (variant === 'binary' ? ' server' : ' desktop app');
          architectureBadge.textContent = 'Architecture: ' + (architecture || 'auto');
          detection.textContent = architecture
            ? 'Detected ' + osLabel(os) + ' / ' + architecture
            : 'Detected ' + osLabel(os) + '; architecture will be detected during install';
          note.textContent = os === 'windows'
            ? 'Run in a normal PowerShell window. The installer selects the matching amd64 or arm64 artifact.'
            : 'Run in a normal terminal. The installer selects the matching amd64 or arm64 artifact.';
        }

        chooser.querySelectorAll('[data-install-os] button').forEach(function (button) {
          button.addEventListener('click', function () {
            os = button.dataset.value;
            architecture = '';
            render();
          });
        });
        chooser.querySelectorAll('[data-install-variant] button').forEach(function (button) {
          button.addEventListener('click', function () {
            variant = button.dataset.value;
            render();
          });
        });
        copy.addEventListener('click', function () {
          navigator.clipboard.writeText(command.textContent).then(function () {
            copy.textContent = 'Copied';
            window.setTimeout(function () { copy.textContent = 'Copy'; }, 1500);
          });
        });

        render();
        if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
          navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness']).then(function (values) {
            if (/arm/i.test(values.architecture || '')) architecture = 'arm64';
            if (/x86/i.test(values.architecture || '') && values.bitness === '64') architecture = 'amd64';
            render();
          }).catch(function () {});
        }
      }

      async function navigate(url, push, moveFocus, destinationState) {
        if (navigationController) navigationController.abort();
        navigationController = new AbortController();
        if (push) saveScrollPosition();
        try {
          var response = await fetch(url.href, {
            headers: { Accept: 'text/html' },
            signal: navigationController.signal
          });
          if (!response.ok) throw new Error('Documentation page request failed');

          var nextDocument = new DOMParser().parseFromString(await response.text(), 'text/html');
          var nextContent = nextDocument.querySelector('.content');
          var currentContent = document.querySelector('.content');
          if (!nextContent || !currentContent) throw new Error('Documentation page content is missing');

          var nextSidebarNav = nextDocument.querySelector('.sidebar-nav');
          if (nextSidebarNav && sidebarNav && nextSidebarNav.dataset.hub !== sidebarNav.dataset.hub) {
            sidebarNav.replaceChildren(...Array.from(nextSidebarNav.childNodes));
            sidebarNav.dataset.hub = nextSidebarNav.dataset.hub;
            updateActiveHub(nextSidebarNav.dataset.hub);
            if (sidebar) sidebar.scrollTop = 0;
          }

          currentContent.replaceChildren(...Array.from(nextContent.childNodes));
          renderedPage = url.pathname + url.search;
          document.dispatchEvent(new Event('docs:content-changed'));
          initInstallChooser();
          document.title = nextDocument.title;
          syncSeo(nextDocument);
          updateActiveLink(url);
          setNavOpen(false);
          setSearchOpen(false, false);
          if (push) {
            var nextState = {};
            nextState[scrollStateKey] = { x: 0, y: 0 };
            history.pushState(nextState, '', url.href);
          }

          var savedPosition = destinationState && destinationState[scrollStateKey];
          if (!push && savedPosition) {
            window.scrollTo({ left: savedPosition.x, top: savedPosition.y, behavior: 'instant' });
          } else if (url.hash) {
            var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (target) target.scrollIntoView();
          } else {
            window.scrollTo(0, 0);
          }
          if (moveFocus) currentContent.focus({ preventScroll: true });
        } catch (error) {
          if (error.name !== 'AbortError') window.location.assign(url.href);
        }
      }

      document.addEventListener('click', function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        var copyButton = event.target.closest('[data-copy-code]');
        if (copyButton) {
          var code = copyButton.parentElement && copyButton.parentElement.querySelector('code');
          if (!code || !navigator.clipboard) return;
          navigator.clipboard.writeText(code.textContent).then(function () {
            copyButton.textContent = 'Copied';
            window.setTimeout(function () { copyButton.textContent = 'Copy'; }, 1500);
          }).catch(function () {});
          return;
        }
        var link = event.target.closest('a');
        if (!link || link.target || link.hasAttribute('download')) return;

        var url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin || !url.pathname.endsWith('.html')) return;
        if (url.pathname + url.search === renderedPage && url.hash) {
          var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (!target) return;
          event.preventDefault();
          if (navigationController) navigationController.abort();
          saveScrollPosition();
          if (url.href !== window.location.href) history.pushState({}, '', url.href);
          if (event.detail === 0) {
            var temporaryTabIndex = !target.hasAttribute('tabindex');
            if (temporaryTabIndex) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
            if (temporaryTabIndex) target.addEventListener('blur', function () {
              target.removeAttribute('tabindex');
            }, { once: true });
          }
          target.scrollIntoView();
          return;
        }

        event.preventDefault();
        if (cmdkBackdrop && !cmdkBackdrop.hidden && cmdkList && typeof cmdkList.contains === 'function' && cmdkList.contains(link)) {
          setSearchOpen(false, false);
        }
        navigate(url, true, true);
      });

      window.addEventListener('popstate', function (event) {
        var url = new URL(window.location.href);
        if (url.pathname + url.search === renderedPage) {
          if (navigationController) navigationController.abort();
          var saved = event.state && event.state[scrollStateKey];
          var target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (saved) window.scrollTo({ left: saved.x, top: saved.y, behavior: 'instant' });
          else if (target) target.scrollIntoView({ behavior: 'instant' });
          else window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
          return;
        }
        navigate(url, false, false, event.state);
      });

      setNavOpen(false);
      initInstallChooser();
    })();
  </script>`;
}

function pageTemplate({ title, body, activeFile, modified, contents, searchIndexVersion }) {
  const details = pageDetails(activeFile);
  const pageTitle = seoTitle(title);
  const description = seoDescription(title, details.summary);
  const canonical = canonicalUrl(activeFile);
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: title,
        description,
        ...(modified ? { dateModified: modified } : {}),
        inLanguage: 'en',
        mainEntityOfPage: canonical,
        author: { '@type': 'Organization', name: 'OpenVibely', url: 'https://openvibely.ai/' },
        publisher: { '@type': 'Organization', name: 'OpenVibely', url: 'https://openvibely.ai/' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'OpenVibely Docs', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: title, item: canonical },
        ],
      },
    ],
  }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="theme-color" content="#06070b">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="OpenVibely Docs">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta name="twitter:card" content="summary">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="icon" type="image/png" href="assets/avatar.png">
  <link rel="stylesheet" href="assets/styles.css?v=${stylesVersion}">
  <script type="application/ld+json" data-seo="structured-data">${structuredData}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <svg class="icon-sprite" aria-hidden="true">
    <symbol id="i-github" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  </svg>
  <header class="topbar">
    <div class="nav-inner">
      <div class="brand"><a class="brand-home" href="https://openvibely.ai/" aria-label="OpenVibely home"><img class="brand-mark" src="assets/avatar.png" alt="" width="32" height="32" decoding="async" fetchpriority="high"><span>OpenVibely</span></a></div>
      <nav class="nav-pill" aria-label="Documentation areas">${hubLinks(details.hub.id)}</nav>
      <div class="nav-right">
        <button class="icon-btn" type="button" id="open-search" aria-label="Search documentation" aria-haspopup="dialog" aria-controls="docs-search-dialog" title="Search docs (⌘K)"><svg class="i" aria-hidden="true"><use href="#i-search"/></svg></button>
        <a class="icon-btn nav-desktop-only" href="https://github.com/openvibely/openvibely" aria-label="GitHub"><svg class="i" aria-hidden="true"><use href="#i-github"/></svg></a>
        <a class="nav-link-top nav-desktop-only" href="https://openvibely.ai/login">Log in</a>
        <button class="menu-toggle" type="button" aria-label="Menu" aria-controls="docs-sidebar" aria-expanded="false"><svg class="i" aria-hidden="true"><use href="#i-menu"/></svg></button>
      </div>
    </div>
  </header>
  <div class="docs-shell">
    <aside id="docs-sidebar" class="sidebar" aria-label="Documentation navigation">
      <nav class="mobile-hubs" aria-label="Documentation areas">${hubLinks(details.hub.id)}</nav>
      <nav class="sidebar-nav" data-hub="${details.hub.id}">${sidebar(details.hub, activeFile)}</nav>
      <div class="mobile-nav-actions"><a href="https://github.com/openvibely/openvibely">GitHub</a><a href="https://openvibely.ai/login">Log in</a></div>
    </aside>
    <div class="nav-backdrop" aria-hidden="true"></div>
    <main id="main-content" class="main">
      <div class="doc-layout${contents ? ' has-toc' : ''}">
        <article class="content" tabindex="-1">${body}</article>
        <aside class="page-outline" aria-label="Page sections"${contents ? '' : ' hidden'}>${contents}</aside>
      </div>
    </main>
  </div>
  <div class="cmdk-backdrop" id="cmdk-backdrop" data-search-index="assets/search-index.json?v=${searchIndexVersion}" hidden>
    <div class="cmdk" id="docs-search-dialog" role="dialog" aria-modal="true" aria-label="Search documentation">
      <div class="cmdk-head">
        <svg class="i" aria-hidden="true"><use href="#i-search"/></svg>
        <input id="docs-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="cmdk-list" placeholder="Search all docs..." aria-label="Search documentation" autocomplete="off">
        <kbd>Esc</kbd>
      </div>
      <div class="cmdk-list" id="cmdk-list" role="listbox" aria-label="Search results"></div>
    </div>
  </div>
  <script src="assets/page-outline.js?v=${outlineVersion}" defer></script>
  ${clientScript()}
</body>
</html>`;
}

async function copyDir(from, to) {
  try {
    await mkdir(to, { recursive: true });
    const entries = await readdir(from, { withFileTypes: true });
    for (const entry of entries) {
      const src = join(from, entry.name);
      const dest = join(to, entry.name);
      if (entry.isDirectory()) await copyDir(src, dest);
      else await copyFile(src, dest);
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

async function main() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(join(distDir, 'assets'), { recursive: true });
  await copyDir(publicDir, distDir);

  const searchIndex = hubs.flatMap(hub =>
    hub.groups.flatMap(group =>
      group.items.map(([label, file, summary]) => ({
        label,
        href: slugFor(file),
        hub: hub.label,
        group: group.section,
        summary,
      })),
    ),
  );
  const searchIndexJson = JSON.stringify(searchIndex);
  const searchIndexVersion = createHash('sha256')
    .update(searchIndexJson)
    .digest('hex')
    .slice(0, 12);
  await writeFile(join(distDir, 'assets', 'search-index.json'), searchIndexJson);

  const pageFiles = allGroups.flatMap(group => group.items.map(item => item[1]));
  const allMarkdown = [];
  const sitemapEntries = [];
  for (const file of pageFiles) {
    const sourcePath = join(pagesDir, file);
    const source = await readFile(sourcePath, 'utf8');
    const modified = sourceModifiedDate(file);
    const title = titleFromMarkdown(source);
    let body = markdownToHtml(source);
    body = body.replace('<p>[[install-chooser]]</p>', installChooser());
    const contents = tableOfContents(body);
    if (contents) body = body.replace(/<\/h1>\n/, `</h1>\n<details class="mobile-contents"><summary>On this page</summary>${contents}</details>`);
    await writeFile(join(distDir, slugFor(file)), pageTemplate({ title, body, activeFile: file, modified, contents, searchIndexVersion }));
    sitemapEntries.push(`  <url><loc>${escapeHtml(canonicalUrl(file))}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ''}</url>`);
    allMarkdown.push(`# ${title}\n\nSource: /${slugFor(file)}\n\n${source.replace(/^#\s+.+$/m, '').trim()}\n`);
  }

  const shortIndex = allGroups.map(group => {
    const links = group.items.map(([label, file, description]) => `- [${label}](${canonicalUrl(file)}): ${description || ''}`).join('\n');
    return `## ${group.section}\n${links}`;
  }).join('\n\n');
  await writeFile(join(distDir, 'llms.txt'), `# OpenVibely Documentation\n\n${shortIndex}\n`);
  await writeFile(join(distDir, 'llms-full.txt'), allMarkdown.join('\n\n---\n\n'));
  await writeFile(join(distDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`);
  await writeFile(join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
