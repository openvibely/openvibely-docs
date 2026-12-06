import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'pipe' });

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const installation = await readFile(new URL('../dist/installation.html', import.meta.url), 'utf8');
const deployment = await readFile(new URL('../dist/deployment.html', import.meta.url), 'utf8');
const styles = await readFile(new URL('../public/assets/styles.css', import.meta.url), 'utf8');

test('documentation navigation preserves the shell and brand image', () => {
  assert.match(html, /document\.addEventListener\('click'/, 'delegated link handling is missing');
  assert.match(html, /fetch\(url\.href/, 'internal pages are not fetched client-side');
  assert.match(html, /currentContent\.replaceChildren/, 'page content is not updated independently');
  assert.doesNotMatch(html, /sidebar\.replaceChildren/, 'the persistent sidebar must not be replaced');
  assert.doesNotMatch(html, /brand-mark[^\n]+replace/, 'the brand image must not be replaced');
});

test('client-side navigation preserves history and browser navigation', () => {
  assert.match(html, /history\.pushState/, 'navigations are not added to browser history');
  assert.match(html, /window\.addEventListener\('popstate'/, 'back and forward navigation is not handled');
  assert.match(html, /history\.scrollRestoration = 'manual'/, 'native scroll restoration can race asynchronous content replacement');
  assert.match(html, /state\[scrollStateKey\] = \{ x: window\.scrollX, y: window\.scrollY \}/, 'outgoing history entries do not retain their scroll position');
  assert.match(html, /navigate\([^\n]+event\.state/, 'back and forward navigation does not receive the destination history state');
});

test('client-side navigation keeps accessible focus and native-link fallbacks', () => {
  assert.match(html, /class="content" tabindex="-1"/, 'content is not programmatically focusable');
  assert.match(html, /event\.defaultPrevented[^\n]+event\.button[^\n]+event\.metaKey/, 'modified and non-primary clicks are not preserved');
  assert.match(html, /window\.location\.assign\(url\.href\)/, 'failed client navigation has no native fallback');
});

test('hosted OpenVibely actions, hub pill, and brand home link match hosted order', () => {
  assert.match(
    html,
    /<a class="brand-home" href="https:\/\/openvibely\.ai\/" aria-label="OpenVibely home"><img class="brand-mark" src="assets\/avatar\.png" alt="" width="32" height="32" decoding="async" fetchpriority="high"><span>OpenVibely<\/span><\/a>/,
    'top-left OpenVibely wordmark should link to the hosted home page without a Docs badge'
  );
  assert.match(
    html,
    /<nav class="nav-pill" aria-label="Documentation areas"><a href="index\.html" data-hub="guides" aria-current="true">Guides<\/a><a href="agents\.html" data-hub="workflows">Workflows<\/a><a href="models\.html" data-hub="integrations">Integrations<\/a><a href="deployment\.html" data-hub="reference">Reference<\/a><\/nav>/,
    'top pill should expose the four top-level documentation hubs'
  );
  assert.match(
    html,
    /id="open-search"[\s\S]*?<a class="icon-btn nav-desktop-only" href="https:\/\/github\.com\/openvibely\/openvibely" aria-label="GitHub">[\s\S]*?<a class="nav-link-top nav-desktop-only" href="https:\/\/openvibely\.ai\/login">Log in<\/a>/,
    'right header actions should follow hosted order: search icon, GitHub icon, then Log in'
  );
  assert.doesNotMatch(html, /style="/, 'generated HTML must not use inline style attributes blocked by CSP style-src self');
});

test('install chooser detects the platform and exposes every supported option', () => {
  assert.match(installation, /data-install-chooser/, 'installation page is missing the install chooser');
  assert.match(installation, /data-value="macos"/, 'macOS option is missing');
  assert.match(installation, /data-value="linux"/, 'Linux option is missing');
  assert.match(installation, /data-value="windows"/, 'Windows option is missing');
  assert.match(installation, /data-value="desktop"/, 'desktop option is missing');
  assert.match(installation, /data-value="binary"/, 'server option is missing');
  assert.match(installation, /navigator\.userAgentData/, 'browser platform detection is missing');
  assert.match(installation, /getHighEntropyValues\(\['architecture', 'bitness'\]\)/, 'browser architecture detection is missing');
  assert.match(installation, /openvibely\.ai\/install\.sh/, 'macOS and Linux install command is missing');
  assert.match(installation, /openvibely\.ai\/install\.ps1/, 'Windows install command is missing');
  assert.match(installation, /initInstallChooser\(\);[\s\S]*?currentContent\.replaceChildren|currentContent\.replaceChildren[\s\S]*?initInstallChooser\(\);/, 'client navigation does not initialize the chooser');
  assert.match(html, /assets\/styles\.css\?v=[a-f0-9]{12}/, 'stylesheet URL is not content-versioned');
  assert.match(styles, /\.install-chooser-title/, 'install chooser presentation styles are missing');
});

test('installation code blocks provide copy controls', () => {
  const article = installation.split('</article>', 1)[0];
  const codeBlocks = article.match(/<div class="code-block"><pre>/g) || [];
  const copyControls = article.match(/data-copy-code/g) || [];

  assert.ok(codeBlocks.length > 0, 'installation page has no rendered code blocks');
  assert.equal(copyControls.length, codeBlocks.length, 'every installation code block must have a copy control');
  assert.doesNotMatch(
    article,
    /<code class="language-(?:bash|powershell)">[^<]*(?:desktop[^<]*binary|binary[^<]*desktop)[^<]*<\/code>/,
    'desktop and server install variants must render as separate commands',
  );
});

test('deployment commands explain launch behavior and provide copy controls', () => {
  assert.match(deployment, /start the server in the current terminal/, 'server command purpose is not explained');
  assert.match(deployment, /<code class="language-bash">openvibely<\/code>/, 'server launch command is missing');
  assert.match(deployment, /On Linux or Windows/, 'desktop launch platforms are not explained');
  assert.equal((deployment.match(/<code class="language-text">openvibely-desktop<\/code>/g) || []).length, 1, 'desktop launch command must appear once');
  assert.match(deployment, /data-copy-code/, 'deployment commands do not provide copy controls');
  assert.match(html, /navigator\.clipboard\.writeText\(code\.textContent\)/, 'code copy controls are not wired');
  assert.match(styles, /\.code-copy/, 'code copy controls are not styled');
});

test('mobile layout reveals menu toggle, hub switcher, and drawer actions', () => {
  const mobileStyles = styles.match(/@media \(max-width: 900px\) \{([\s\S]*?)\n\}/)?.[1];
  assert.ok(mobileStyles, 'mobile navigation styles are missing');
  assert.match(mobileStyles, /\.menu-toggle\s*\{\s*display:\s*inline-flex;\s*\}/, 'mobile menu button is not shown');
  assert.match(mobileStyles, /\.mobile-hubs\s*\{\s*display:\s*grid;\s*\}/, 'mobile hub switcher is not exposed in drawer');
  assert.match(mobileStyles, /\.mobile-nav-actions\s*\{\s*display:\s*flex;\s*\}/, 'mobile GitHub and Log in links are not exposed in drawer');
});

test('mobile sidebar is inert when closed and manages keyboard focus', () => {
  assert.match(html, /sidebar\.toggleAttribute\('inert', mobileNav\.matches && !open\)/, 'closed mobile navigation remains keyboard focusable');
  assert.match(html, /var firstLink = sidebar\.querySelector\('a'\);\s*if \(firstLink\) firstLink\.focus\(\);/, 'opening mobile navigation does not move focus into it');
  assert.match(html, /if \(restoreFocus && mobileNav\.matches && toggle\) toggle\.focus\(\)/, 'closing mobile navigation does not restore focus');
  assert.match(html, /setNavOpen\(false, true\)/, 'dismissal controls do not request focus restoration');
});

test('popup search uses an icon trigger, accessible dialog, and complete versioned index', async () => {
  assert.match(
    html,
    /<button class="icon-btn" type="button" id="open-search" aria-label="Search documentation" aria-haspopup="dialog" aria-controls="docs-search-dialog"/,
    'header search trigger should be an accessible icon button that opens the search dialog'
  );
  assert.match(
    html,
    /<div class="cmdk-backdrop" id="cmdk-backdrop" data-search-index="assets\/search-index\.json\?v=[a-f0-9]{12}" hidden>/,
    'search dialog should reference a content-versioned search index'
  );
  assert.match(
    html,
    /<input id="docs-search" type="search"[^>]+aria-label="Search documentation"[^>]*>/,
    'search dialog input does not have an accessible name'
  );
  const index = JSON.parse(await readFile(new URL('../dist/assets/search-index.json', import.meta.url), 'utf8'));
  assert.equal(index.length, 62, 'global search index must cover every documentation page');
  const hubNames = new Set(index.map(item => item.hub));
  assert.deepEqual([...hubNames], ['Guides', 'Workflows', 'Integrations', 'Reference']);
});

test('sidebar is scoped to the active hub and updates cleanly on cross-hub navigation', () => {
  assert.match(html, /<nav class="sidebar-nav" data-hub="guides">/, 'Guides page should scope sidebar to the Guides hub');
  assert.doesNotMatch(html, /<nav class="sidebar-nav" data-hub="guides">[\s\S]*?href="deployment\.html"/, 'Guides sidebar should not dump Reference pages');
  assert.match(deployment, /<nav class="sidebar-nav" data-hub="reference">/, 'Reference page should scope sidebar to the Reference hub');
  assert.match(
    html,
    /if \(nextSidebarNav && sidebarNav && nextSidebarNav\.dataset\.hub !== sidebarNav\.dataset\.hub\)[\s\S]*?sidebarNav\.replaceChildren/,
    'cross-hub navigation must swap sidebar groups inside .sidebar-nav without replacing the outer shell'
  );
});

test('search hides nonmatching grid navigation links', () => {
  assert.match(
    styles,
    /\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/,
    'author display styles can override hidden search results'
  );
});

test('back navigation restores scroll only after delayed content replacement', async () => {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script, 'generated client script is missing');

  const events = [];
  const windowListeners = new Map();
  const documentListeners = new Map();
  let currentUrl = new URL('https://docs.example/quickstart.html');
  let resolveFetch;
  let fetchCount = 0;
  let historyWrites = 0;
  let timerId = 0;
  const timers = new Map();
  const delayedResponse = new Promise(resolve => { resolveFetch = resolve; });
  const currentContent = {
    replaceChildren() { events.push('replace'); },
    focus() {}
  };
  const sidebar = {
    scrollTop: 0,
    addEventListener() {},
    setAttribute() {},
    toggleAttribute() {}
  };
  const location = {
    get href() { return currentUrl.href; },
    get origin() { return currentUrl.origin; },
    get pathname() { return currentUrl.pathname; },
    get search() { return currentUrl.search; },
    assign(url) { throw new Error(`unexpected native navigation to ${url}`); }
  };
  const history = {
    state: {},
    scrollRestoration: 'auto',
    replaceState(state) { historyWrites++; this.state = state; },
    pushState(state, _unused, url) {
      this.state = state;
      currentUrl = new URL(url);
    }
  };
  const window = {
    location,
    history,
    scrollX: 0,
    scrollY: 120,
    setTimeout(callback) { timers.set(++timerId, callback); return timerId; },
    clearTimeout(id) { timers.delete(id); },
    matchMedia() { return { matches: false, addEventListener() {} }; },
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    scrollTo(x, y) {
      if (typeof x === 'object') {
        assert.equal(x.behavior, 'instant');
        y = x.top;
        x = x.left;
      }
      this.scrollX = x;
      this.scrollY = y;
      events.push(`scroll:${x},${y}`);
    }
  };
  const document = {
    title: 'Quickstart - OpenVibely Docs',
    body: { classList: { toggle() {}, contains() { return false; } } },
    querySelector(selector) {
      if (selector === '.sidebar') return sidebar;
      if (selector === '.content') return currentContent;
      return null;
    },
    querySelectorAll() { return []; },
    addEventListener(type, listener) { documentListeners.set(type, listener); },
    dispatchEvent(event) { documentListeners.get(event.type)?.(event); return true; },
    getElementById(id) { return id === 'section' ? { hasAttribute() { return false; }, setAttribute() {}, removeAttribute() {}, addEventListener() {}, focus(options) { assert.equal(options.preventScroll, true); events.push('focus-section'); }, scrollIntoView() { events.push('section'); } } : null; }
  };
  const sessionStorage = {
    getItem() { return null; },
    setItem() {}
  };
  class FakeDOMParser {
    parseFromString() {
      return {
        title: 'Overview - OpenVibely Docs',
        querySelector(selector) {
          return selector === '.content' ? { childNodes: [{ page: 'overview' }] } : null;
        }
      };
    }
  }

  Function(
    'window', 'document', 'history', 'sessionStorage', 'fetch', 'DOMParser',
    'AbortController', 'URL', script
  )(
    window, document, history, sessionStorage, () => { fetchCount++; return delayedResponse; }, FakeDOMParser,
    AbortController, URL
  );

  assert.equal(history.scrollRestoration, 'manual');
  const initialWrites = historyWrites;
  for (let i = 0; i < 500; i++) {
    window.scrollY = i;
    windowListeners.get('scroll')();
  }
  assert.equal(historyWrites, initialWrites, 'animated scrolling must not flood browser history');
  assert.equal(timers.size, 1);
  [...timers.values()][0]();
  assert.equal(historyWrites, initialWrites + 1);
  assert.equal(history.state.openvibelyDocsScroll.y, 499);
  windowListeners.get('scroll')();
  const sectionLink = { href: 'https://docs.example/quickstart.html#section', hasAttribute() { return false; } };
  const click = { button: 0, detail: 0, target: { closest(selector) { return selector === 'a' ? sectionLink : null; } }, preventDefault() {} };
  documentListeners.get('click')(click);
  assert.equal(timers.size, 0, 'navigation must flush the pending scroll save');
  assert.equal(history.state.openvibelyDocsScroll, undefined, 'destination must not inherit the old scroll position');
  documentListeners.get('click')(click);
  assert.equal(fetchCount, 0, 'section clicks must not reload the article or indicator');
  assert.deepEqual(events, ['focus-section', 'section', 'focus-section', 'section'], 'repeated section clicks should still scroll');
  windowListeners.get('popstate')({ state: {} });
  assert.equal(fetchCount, 0, 'same-page history must not reload the article');
  events.length = 0;
  const destinationState = { openvibelyDocsScroll: { x: 0, y: 1400 } };
  currentUrl = new URL('https://docs.example/index.html#section');
  history.state = destinationState;
  windowListeners.get('popstate')({ state: destinationState });

  await Promise.resolve();
  assert.deepEqual(events, [], 'scroll restoration ran before the destination was available');

  resolveFetch({ ok: true, text: async () => '<html></html>' });
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(events, ['replace', 'scroll:0,1400']);
  assert.equal(document.title, 'Overview - OpenVibely Docs');
});


test('page outlines use real heading anchors and include nested sections', async () => {
  const projects = await readFile(new URL('../dist/projects.html', import.meta.url), 'utf8');
  const article = projects.match(/<article[^>]*>([\s\S]*?)<\/article>/)[1];
  const rail = projects.match(/<aside class="page-outline"[^>]*>([\s\S]*?)<\/aside>/)[1];
  const anchors = [...rail.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  const headings = [...article.matchAll(/<h[23] id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(anchors, headings);
  assert.match(article, /<details class="mobile-contents"><summary>On this page<\/summary>/);
  assert.match(rail, /class="toc-level-3"/);
  assert.match(projects, /assets\/page-outline\.js\?v=[a-f0-9]{12}/);
});
