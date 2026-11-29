const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const path = require('node:path');
const root = path.join(__dirname, '..');
function load(relative, overrides = {}) {
  const filename = path.join(root, relative);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }
  }).outputText;
  const module = { exports: {} };
  new Function('require', 'module', 'exports', code)(name => Object.hasOwn(overrides, name) ? { __esModule: true, ...overrides[name] } : require(name), module, module.exports);
  return module.exports;
}
const stub = () => null;
test('footer and metadata match the Product Engineer positioning', () => {
  const { default: Footer } = load('components/Footer.tsx', {
    '@/data': {socialMedia: []}, './MagicButton': {default: stub}, './icons': {Icons: {}}
  });
  const html = renderToStaticMarkup(React.createElement(Footer));
  assert.match(html, /Product<\/span> Engineer/);
  assert.match(load('lib/config.ts').siteConfig.description, /Product Engineer/);
});
test('six T4 cards render with truthful status, optional links and preserved older projects', () => {
  const data = load('data/index.ts');
  assert.deepEqual(data.projects.slice(0, 6).map(p => p.title), ['SpreadSheetGym', 'Cursed Alarm v2', 'PolyClips V2', 'Qahwa contributions', 'Content Factory contributions', 'Upvote Chat']);
  assert.equal(data.projects.length, 10);
  const { RecentProjects } = load('components/RecentProjects.tsx', {
    '@/data': data, '@/lib/utils': { cn: (...args) => args.join(' ') },
    './icons': { Icons: {} }, 'next/image': { default: ({src, alt}) => React.createElement('img', {src, alt}) },
    'next/link': { default: ({children, ...props}) => React.createElement('a', props, children) }
  });
  const html = renderToStaticMarkup(React.createElement(RecentProjects));
  assert.match(html, /Closed testing/);
  assert.match(html, /Local-first prototype/);
  assert.match(html, /Team contribution/);
  assert.match(html, /Twitch prototype/);
  assert.doesNotMatch(html, /href="(?:#|undefined|null)"/);
  assert.match(html, /https:\/\/spreadsheetgym.com/);
  assert.match(html, /https:\/\/cursedalarm.polymad.dev/);
  assert.equal((html.match(/No public demo/g) || []).length, 4);
});
test('Imense is the newest experience with evidence-bounded copy and no client screenshots', () => {
  const { default: Experience } = load('components/Experience.tsx', {
    'next/image': { default: stub },
    './ui/sticky-scroll-reveal': { StickyScroll: ({content}) => React.createElement('section', null,
      content.map((item, index) => React.createElement('article', {key: index}, item.title, item.badge, item.description, item.content))) }
  });
  const html = renderToStaticMarkup(React.createElement(Experience));
  assert.ok(html.indexOf('Im&#x27;enSe') >= 0 && html.indexOf('Im&#x27;enSe') < html.indexOf('Junior-Prep'));
  assert.match(html, /2024-07 \/ Present/);
  for (const phrase of ['65 new specs', 'Laravel Echo/Reverb', 'Mapbox', 'AI-Agent Delivery', 'Reusable UI']) assert.ok(html.includes(phrase), phrase);
  assert.doesNotMatch(html, /before shipping/);
});
test('hero renders the approved Product Engineer positioning', () => {
  const { default: Hero } = load('components/Hero.tsx', {
    './MagicButton': { default: stub }, './ui/Spotlight': { Spotlight: stub },
    './ui/TextGenerateEffect': { TextGenerateEffect: ({words}) => React.createElement('h1', null, words) },
    'next/link': { default: ({children}) => React.createElement('span', null, children) },
    './ui/text-reveal-card': {}, '@/data': { socialMedia: [] }, './icons': { Icons: {} },
    'nextjs-google-analytics': { event: stub }
  });
  const html = renderToStaticMarkup(React.createElement(Hero));
  assert.match(html, /Product Experiences, Tested and Shipped\./);
  assert.match(html, /Product Engineer/);
  assert.match(html, /E2E tests and CI/);
});
