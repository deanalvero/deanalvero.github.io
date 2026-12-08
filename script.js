(() => {
  const projectShowcase = [
    {
      id: 'remote-compose-player', name: 'Remote Compose Player', iosName: 'RemoteComposeUI', glyph: 'RC', category: 'FLAGSHIP MULTIPLATFORM LIBRARY',
      description: 'A Kotlin Multiplatform player for Remote Compose documents. It renders a shared UI payload across Android, iOS, web, and desktop, with an interactive playground and sample screens.',
      iosCategory: 'SWIFTUI LIBRARY',
      iosDescription: 'A SwiftUI library for rendering AndroidX Remote Compose documents on iOS or macOS.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Remote Compose'],
      iosTags: ['Swift', 'SwiftUI', 'AndroidX Remote Compose'],
      platforms: ['android', 'ios', 'web', 'desktop'], iosPlatforms: ['ios', 'macos'],
      repo: 'https://github.com/deanalvero/remotecomposeplayer-cmp',
      iosRepo: 'https://github.com/deanalvero/RemoteComposeUI',
      demo: 'https://deanalvero.github.io/remotecomposeplayer-cmp/', iosDemo: null, hue: 'remote'
    },
    {
      id: 'cartocanvas', name: 'CartoCanvas', glyph: 'CC', category: 'KOTLIN MULTIPLATFORM MAP LIBRARY',
      description: 'A Kotlin Multiplatform + Compose Multiplatform library for rendering map tiles from OpenStreetMap.',
      tags: ['Kotlin', 'Kotlin Multiplatform', 'Compose Multiplatform', 'OpenStreetMap'],
      platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/cartocanvas', demo: 'https://deanalvero.github.io/cartocanvas/', hue: 'carto'
    },
    {
      id: 'rn-compose-multiplatform', name: 'React Native Compose', glyph: 'RN', category: 'CROSS-PLATFORM UI LIBRARY',
      description: 'A declarative rendering engine that brings React Native-style JSX syntax to Jetpack Compose and Compose Multiplatform, combining a familiar component model with native Compose rendering.',
      tags: ['Kotlin', 'JSX', 'Compose Multiplatform', 'Declarative UI'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/rn-compose-multiplatform', demo: 'https://deanalvero.github.io/rn-compose-multiplatform/', hue: 'react'
    },
    {
      id: 'swiftycompose', name: 'SwiftyCompose', glyph: 'Sw', category: 'ANDROID UI TOOLING',
      description: 'A SwiftUI-inspired syntax layer for building Jetpack Compose interfaces in Kotlin, with familiar stack layouts, controls, and view modifiers. This repository is the Android Jetpack Compose variant.',
      tags: ['Kotlin', 'Jetpack Compose', 'SwiftUI-inspired DSL'], platforms: ['android'],
      repo: 'https://github.com/deanalvero/swiftycompose', demo: null, hue: 'swifty'
    },
    {
      id: 'swiftycompose-cmp', name: 'SwiftyCompose CMP', glyph: 'Sw', category: 'MULTIPLATFORM UI LIBRARY',
      description: 'The Compose Multiplatform edition of SwiftyCompose brings the SwiftUI-inspired Kotlin DSL to iOS, Android, desktop, and web, with familiar stack layouts and controls.',
      tags: ['Kotlin', 'Compose Multiplatform', 'SwiftUI-inspired DSL'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/swiftycompose-compose-multiplatform', demo: 'https://deanalvero.github.io/swiftycompose-compose-multiplatform/', hue: 'swifty'
    },
    {
      id: 'jsx-parser', name: 'JSX Parser', glyph: '<>', category: 'KOTLIN MULTIPLATFORM LIBRARY',
      description: 'A lightweight, zero-dependency Kotlin Multiplatform parser that turns JSX syntax into a type-safe Abstract Syntax Tree. The parser is implemented in commonMain and supports Kotlin targets including iOS and Android.',
      tags: ['Kotlin', 'Kotlin Multiplatform', 'Parser', 'AST'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/jsx-parser', demo: 'https://deanalvero.github.io/jsx-parser/', hue: 'parser'
    },
    {
      id: 'line-chart-cmp', name: 'Line Chart CMP', glyph: '↗', category: 'DATA VISUALIZATION',
      description: 'A customizable line-chart library for Compose Multiplatform. It brings a consistent charting experience to Android, iOS, desktop, and web, with support for custom markers and interaction.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Charts', 'Data Visualization'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/line-chart-cmp', demo: 'https://deanalvero.github.io/line-chart-cmp/', hue: 'chart'
    },
    {
      id: 'dota2-xr-heroes', name: 'Dota 2 XR Heroes', glyph: 'XR', category: 'ANDROID XR EXPERIMENT',
      description: 'An Android XR concept for exploring Dota 2 hero information and 3D models, with an immersive full-space presentation alongside the standard home-space experience.',
      tags: ['Kotlin', 'Android XR', '3D', 'Spatial UI'], platforms: ['android'],
      repo: 'https://github.com/deanalvero/dota2-xr-heroes', demo: null, hue: 'xr'
    },
    {
      id: 'horizontal-cylinder-chess', name: 'Horizontal Cylinder Chess', glyph: '♜', category: 'MULTIPLATFORM GAME',
      description: 'A chess variant where the top and bottom ranks are adjacent, wrapping the board into a horizontal cylinder. The game is playable on Android, iOS, desktop, and web.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Chess', 'Game'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/horizontal-cylinder-chess', demo: 'https://deanalvero.github.io/horizontal-cylinder-chess/', hue: 'chess'
    },
    {
      id: 'tic-tac-toe-family', name: 'Tic Tac Toe Family', glyph: '×○', category: 'MULTIPLATFORM GAME',
      description: 'A tactical take on tic-tac-toe with movable, ranked pieces that can stack on top of one another, plus bot support for solo play. The game is playable on Android, iOS, desktop, and web.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Game Logic', 'AI Opponent'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/tic-tac-toe-family', demo: 'https://deanalvero.github.io/tic-tac-toe-family/', hue: 'ttt'
    }
  ];

  const showcase = document.getElementById('device-stage');
  if (!showcase) return;

  const appGrid = document.getElementById('platform-app-grid');
  const gridPanel = document.getElementById('app-grid-panel');
  const detailPanel = document.getElementById('app-detail-panel');
  const choices = Array.from(document.querySelectorAll('[data-platform-choice]'));
  const switchRoot = document.querySelector('.platform-switch');
  const appCount = document.getElementById('device-app-count');
  const screenHeading = document.getElementById('screen-heading');
  let activePlatform = 'android';

  const colorMap = {
    remote: ['#54b8a8', '#205b72'], carto: ['#58b6a4', '#246a72'], react: ['#50a7ce', '#263d83'], swifty: ['#c17ec3', '#5d4b9c'],
    parser: ['#e2a65d', '#8c5139'], chart: ['#54b991', '#28577b'], xr: ['#9099df', '#3f4b81'],
    chess: ['#d5a35d', '#76513a'], ttt: ['#ce7896', '#684779']
  };

  function makeNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function getProjectName(project) {
    return activePlatform === 'ios' && project.iosName ? project.iosName : project.name;
  }

  function getProjectContent(project) {
    const useIOSVariant = activePlatform === 'ios';
    return {
      category: useIOSVariant && project.iosCategory ? project.iosCategory : project.category,
      description: useIOSVariant && project.iosDescription ? project.iosDescription : project.description,
      tags: useIOSVariant && project.iosTags ? project.iosTags : project.tags,
      platforms: useIOSVariant && project.iosPlatforms ? project.iosPlatforms : project.platforms,
      repo: useIOSVariant && Object.prototype.hasOwnProperty.call(project, 'iosRepo') ? project.iosRepo : project.repo,
      demo: useIOSVariant && Object.prototype.hasOwnProperty.call(project, 'iosDemo') ? project.iosDemo : project.demo
    };
  }

  const platformLabels = { android: 'Android', ios: 'iOS', web: 'Web', desktop: 'Desktop', macos: 'macOS' };

  function setAppColors(node, project) {
    const colors = colorMap[project.hue] || ['#64748b', '#334155'];
    node.style.setProperty('--app-a', colors[0]);
    node.style.setProperty('--app-b', colors[1]);
  }

  function showGrid() {
    detailPanel.hidden = true;
    gridPanel.hidden = false;
    screenHeading.textContent = activePlatform === 'android' ? 'Your apps' : 'Your apps';
  }

  function addExternalLink(container, href, label, secondary = false) {
    if (!href) return;
    const link = makeNode('a', `detail-link${secondary ? ' secondary' : ''}`, label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.appendChild(makeNode('span', '', '↗'));
    container.appendChild(link);
  }

  function showDetails(project) {
    gridPanel.hidden = true;
    detailPanel.hidden = false;
    detailPanel.replaceChildren();
    screenHeading.textContent = getProjectName(project);

    const back = makeNode('button', 'detail-back', '← Back to apps');
    back.type = 'button';
    back.addEventListener('click', showGrid);
    detailPanel.appendChild(back);

    const content = getProjectContent(project);
    const layout = makeNode('div', 'detail-layout');
    const icon = makeNode('div', 'detail-app-icon', project.glyph);
    setAppColors(icon, project);
    layout.appendChild(icon);

    const summary = makeNode('div', 'detail-summary');
    summary.appendChild(makeNode('span', 'detail-type', content.category));
    summary.appendChild(makeNode('h2', 'detail-title', getProjectName(project)));
    summary.appendChild(makeNode('p', 'detail-description', content.description));
    layout.appendChild(summary);
    detailPanel.appendChild(layout);

    const tags = makeNode('div', 'detail-tags');
    content.tags.forEach((tag) => tags.appendChild(makeNode('span', '', tag)));
    detailPanel.appendChild(tags);

    const support = makeNode('p', 'detail-support');
    support.appendChild(makeNode('strong', '', 'Platform support: '));
    support.appendChild(document.createTextNode(content.platforms.map((platform) => platformLabels[platform] || platform).join(' · ')));
    detailPanel.appendChild(support);

    const links = makeNode('div', 'detail-links');
    addExternalLink(links, content.repo, 'View repository');
    addExternalLink(links, content.demo, 'Open live demo', true);
    detailPanel.appendChild(links);
  }

  function renderPlatform(platform) {
    activePlatform = platform;
    const isAndroid = platform === 'android';
    const compatibleApps = projectShowcase.filter((project) => project.platforms.includes(platform));
    showcase.dataset.platform = platform;
    switchRoot.dataset.active = platform;
    document.body.dataset.activePlatform = platform;

    choices.forEach((button) => {
      const selected = button.dataset.platformChoice === platform;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    appCount.textContent = `${compatibleApps.length} apps`;
    appGrid.setAttribute('aria-label', `${isAndroid ? 'Android' : 'iOS'}-compatible projects`);
    appGrid.replaceChildren();

    compatibleApps.forEach((project) => {
      const tile = makeNode('button', 'app-tile');
      tile.type = 'button';
      tile.setAttribute('aria-label', `Open details for ${getProjectName(project)}`);
      const icon = makeNode('span', 'app-icon');
      setAppColors(icon, project);
      icon.appendChild(makeNode('span', 'app-glyph', project.glyph));
      tile.appendChild(icon);
      tile.appendChild(makeNode('span', 'app-name', getProjectName(project)));
      tile.addEventListener('click', () => showDetails(project));
      appGrid.appendChild(tile);
    });
    showGrid();
  }

  function updateStatusWidgets() {
    const now = new Date();
    const androidTime = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit', hour12: false }).format(now);
    const iosTime = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit', hour12: true }).format(now).replace(/\s*[ap]\.?\s?m\.?/i, '');
    document.getElementById('android-clock').textContent = androidTime;
    document.getElementById('ios-clock').textContent = iosTime;
    document.querySelector('.android-widget-time').textContent = androidTime;

    const weekday = new Intl.DateTimeFormat('en-CA', { weekday: 'long' }).format(now);
    const day = new Intl.DateTimeFormat('en-CA', { day: 'numeric' }).format(now);
    const month = new Intl.DateTimeFormat('en-CA', { month: 'long' }).format(now);
    const year = now.getFullYear();
    document.getElementById('android-date').textContent = `${weekday}, ${month} ${day}`;
    document.getElementById('ios-weekday').textContent = weekday.toUpperCase();
    document.getElementById('ios-day-number').textContent = day;
    document.getElementById('ios-month-year').textContent = `${month} ${year}`.toUpperCase();
  }

  choices.forEach((button) => {
    button.addEventListener('click', () => renderPlatform(button.dataset.platformChoice));
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  updateStatusWidgets();
  window.setInterval(updateStatusWidgets, 30000);
  renderPlatform('android');
})();
