(() => {
  const projectShowcase = [
    {
      id: 'remote-compose-player', name: 'Remote Compose Player', iosName: 'RemoteComposeUI', category: 'FLAGSHIP MULTIPLATFORM LIBRARY',
      description: 'A Kotlin Multiplatform player for Remote Compose documents. It renders a shared UI payload across Android, iOS, web, and desktop, with an interactive playground and sample screens.',
      iosCategory: 'SWIFTUI LIBRARY',
      iosDescription: 'A SwiftUI library for rendering AndroidX Remote Compose documents on iOS or macOS.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Remote Compose'],
      iosTags: ['Swift', 'SwiftUI', 'AndroidX Remote Compose'],
      platforms: ['android', 'ios', 'web', 'desktop'], iosPlatforms: ['ios', 'macos'],
      repo: 'https://github.com/deanalvero/remotecomposeplayer-cmp',
      iosRepo: 'https://github.com/deanalvero/RemoteComposeUI',
      demo: 'https://deanalvero.github.io/remotecomposeplayer-cmp/', iosDemo: null, icon: 'remote'
    },
    {
      id: 'cartocanvas', name: 'CartoCanvas', category: 'KOTLIN MULTIPLATFORM MAP LIBRARY',
      description: 'A Kotlin Multiplatform + Compose Multiplatform library for rendering map tiles from OpenStreetMap.',
      tags: ['Kotlin', 'Kotlin Multiplatform', 'Compose Multiplatform', 'OpenStreetMap'],
      platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/cartocanvas', demo: 'https://deanalvero.github.io/cartocanvas/', icon: 'carto'
    },
    {
      id: 'rn-compose-multiplatform', name: 'React Native Compose', category: 'CROSS-PLATFORM UI LIBRARY',
      description: 'A declarative rendering engine that brings React Native-style JSX syntax to Jetpack Compose and Compose Multiplatform, combining a familiar component model with native Compose rendering.',
      tags: ['Kotlin', 'JSX', 'Compose Multiplatform', 'Declarative UI'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/rn-compose-multiplatform', demo: 'https://deanalvero.github.io/rn-compose-multiplatform/', icon: 'react'
    },
    {
      id: 'swiftycompose', name: 'SwiftyCompose', category: 'ANDROID UI TOOLING',
      description: 'A SwiftUI-inspired syntax layer for building Jetpack Compose interfaces in Kotlin, with familiar stack layouts, controls, and view modifiers. This repository is the Android Jetpack Compose variant.',
      tags: ['Kotlin', 'Jetpack Compose', 'SwiftUI-inspired DSL'], platforms: ['android'],
      repo: 'https://github.com/deanalvero/swiftycompose', demo: null, icon: 'swifty'
    },
    {
      id: 'swiftycompose-cmp', name: 'SwiftyCompose CMP', category: 'MULTIPLATFORM UI LIBRARY',
      description: 'The Compose Multiplatform edition of SwiftyCompose brings the SwiftUI-inspired Kotlin DSL to iOS, Android, desktop, and web, with familiar stack layouts and controls.',
      tags: ['Kotlin', 'Compose Multiplatform', 'SwiftUI-inspired DSL'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/swiftycompose-compose-multiplatform', demo: 'https://deanalvero.github.io/swiftycompose-compose-multiplatform/', icon: 'swifty-cmp'
    },
    {
      id: 'jsx-parser', name: 'JSX Parser', category: 'KOTLIN MULTIPLATFORM LIBRARY',
      description: 'A lightweight, zero-dependency Kotlin Multiplatform parser that turns JSX syntax into a type-safe Abstract Syntax Tree. The parser is implemented in commonMain and supports Kotlin targets including iOS and Android.',
      tags: ['Kotlin', 'Kotlin Multiplatform', 'Parser', 'AST'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/jsx-parser', demo: 'https://deanalvero.github.io/jsx-parser/', icon: 'parser'
    },
    {
      id: 'line-chart-cmp', name: 'Line Chart CMP', category: 'DATA VISUALIZATION',
      description: 'A customizable line-chart library for Compose Multiplatform. It brings a consistent charting experience to Android, iOS, desktop, and web, with support for custom markers and interaction.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Charts', 'Data Visualization'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/line-chart-cmp', demo: 'https://deanalvero.github.io/line-chart-cmp/', icon: 'chart'
    },
    {
      id: 'dota2-xr-heroes', name: 'Dota 2 XR Heroes', category: 'ANDROID XR EXPERIMENT',
      description: 'An Android XR concept for exploring Dota 2 hero information and 3D models, with an immersive full-space presentation alongside the standard home-space experience.',
      tags: ['Kotlin', 'Android XR', '3D', 'Spatial UI'], platforms: ['android'],
      repo: 'https://github.com/deanalvero/dota2-xr-heroes', demo: null, icon: 'xr'
    },
    {
      id: 'horizontal-cylinder-chess', name: 'Horizontal Cylinder Chess', category: 'MULTIPLATFORM GAME',
      description: 'A chess variant where the top and bottom ranks are adjacent, wrapping the board into a horizontal cylinder. The game is playable on Android, iOS, desktop, and web.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Chess', 'Game'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/horizontal-cylinder-chess', demo: 'https://deanalvero.github.io/horizontal-cylinder-chess/', icon: 'chess'
    },
    {
      id: 'tic-tac-toe-family', name: 'Tic Tac Toe Family', category: 'MULTIPLATFORM GAME',
      description: 'A tactical take on tic-tac-toe with movable, ranked pieces that can stack on top of one another, plus bot support for solo play. The game is playable on Android, iOS, desktop, and web.',
      tags: ['Kotlin', 'Compose Multiplatform', 'Game Logic', 'AI Opponent'], platforms: ['android', 'ios', 'web', 'desktop'],
      repo: 'https://github.com/deanalvero/tic-tac-toe-family', demo: 'https://deanalvero.github.io/tic-tac-toe-family/', icon: 'ttt'
    },
    {
      id: 'bug-orchestra', name: 'Bug Orchestra: Marching Band', category: 'MARCHING BAND GAME',
      description: 'A Snake-style auto battler. Lead a marching band of bugs around a tiny Earth, rescue new players onto the line, and choose the order that makes the whole band play.',
      tags: ['Game', 'Snake', 'Auto Battler'], platforms: ['android', 'ios'],
      playStore: 'https://play.google.com/store/apps/details?id=io.github.deanalvero.bugorchestra',
      appStore: 'https://apps.apple.com/us/app/bug-orchestra-marching-band/id6850986585',
      icon: 'bug-orchestra'
    },
    {
      id: 'drivesafeto', name: 'DriveSafeTO: Road Test Sim', category: 'DRIVING SIMULATOR',
      description: 'Practice the Ontario G2 and G road tests on Toronto streets, with examiner scoring, working mirrors, and routes through Downsview and Metro East. An independent simulator, not affiliated with DriveTest.',
      tags: ['Driving', 'Simulation', 'Toronto'], platforms: ['android'],
      playStore: 'https://play.google.com/store/apps/details?id=io.github.deanalvero.drivesafeto',
      icon: 'drivesafe'
    },
    {
      id: 'line-the-walls', name: 'Line the Walls', category: 'SPATIAL PUZZLE',
      description: 'A room-scale puzzle. Stand among lettered dots on the walls, floor, and ceiling, then join each pair with a line that covers every open panel, including the ones behind you.',
      tags: ['Puzzle', 'Spatial'], platforms: ['android', 'ios'],
      playStore: 'https://play.google.com/store/apps/details?id=io.github.deanalvero.linethewalls',
      appStore: 'https://apps.apple.com/us/app/line-the-walls/id6851379138',
      icon: 'walls'
    },
    {
      id: 'age-calculator', name: 'Age Calculator', category: 'ANDROID UTILITY',
      description: 'Keeps a birthday list and shows each age in years, months, days, hours, and minutes, with countdowns, age differences, and milestone dates. Works offline.',
      tags: ['Utility', 'Birthdays', 'Offline'], platforms: ['android'],
      playStore: 'https://play.google.com/store/apps/details?id=com.lowbottgames.agecalculator',
      icon: 'age'
    },
    {
      id: 'philippine-constitution', name: 'Philippine Constitution', category: 'REFERENCE',
      description: 'The 1987 Philippine Constitution for offline reading, with search, notes, and a quiz. The text follows the official edition proclaimed on February 11, 1987.',
      tags: ['Reference', 'Offline', 'Philippines'], platforms: ['android'],
      playStore: 'https://play.google.com/store/apps/details?id=com.lowbottgames.ph.constitution',
      icon: 'constitution'
    },
    {
      id: 'pricewise', name: 'Pricewise: Unit Price Compare', category: 'SHOPPING UTILITY',
      description: 'Compares the price per unit of products you are choosing between, converting weight, volume, or count so the cheaper option is obvious before it goes in the basket.',
      tags: ['Utility', 'Shopping', 'Unit Price'], platforms: ['android'],
      playStore: 'https://play.google.com/store/apps/details?id=com.lowbottgames.pricewise',
      icon: 'pricewise'
    },
    {
      id: 'tide-spell', name: 'Tide Spell', category: 'WORD PUZZLE',
      description: 'Guess a five-letter word in seven tries, except the word drifts into a different real word while you play. Track the changes and catch it before it settles.',
      tags: ['Puzzle', 'Word Game'], platforms: ['ios'],
      appStore: 'https://apps.apple.com/us/app/tide-spell/id6850455136',
      icon: 'tide'
    }
  ];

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
      demo: useIOSVariant && Object.prototype.hasOwnProperty.call(project, 'iosDemo') ? project.iosDemo : project.demo,
      store: useIOSVariant ? project.appStore : project.playStore,
      storeLabel: useIOSVariant ? 'App Store' : 'Google Play'
    };
  }

  const platformLabels = { android: 'Android', ios: 'iOS', web: 'Web', desktop: 'Desktop', macos: 'macOS' };

  const devices = {
    android: {
      model: 'Galaxy Z Fold8', system: 'One UI 9 · Android 17', wallpaper: 'wings',
      languages: ['Kotlin', 'Java'],
      tools: ['Jetpack Compose', 'MVVM', 'Coroutines', 'Flows', 'Gradle', 'Kotlin Multiplatform', 'Compose Multiplatform']
    },
    ios: {
      model: 'iPhone Duo', system: 'iOS 27', wallpaper: 'dunes',
      languages: ['Swift', 'Objective-C'],
      tools: ['SwiftUI', 'MVVM', 'Kotlin Multiplatform', 'Compose Multiplatform']
    }
  };

  const $ = selector => document.querySelector(selector);
  const stage = $('#device-stage');
  const shell = $('.device-shell');
  const home = $('.home');
  const grid = $('#platform-app-grid');
  const overlay = $('.overlay');
  const content = $('.sheet-content');
  const back = $('.return');
  const posture = $('#posture');
  const choices = document.querySelectorAll('[data-platform-choice]');
  const isNarrow = () => window.innerWidth <= 700;
  let narrow = isNarrow();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let folded = narrow;
  let activePlatform = 'android';
  let projects = [];
  let origin;
  let returnToResults = null;

  function animate(node, frames, duration = 280) {
    if (reduceMotion.matches || !node.animate) return;
    node.animate(frames, { duration, easing: 'cubic-bezier(.2,.78,.26,1)' });
  }

  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#' + id);
    svg.append(use);
    return svg;
  }

  function artwork(project) {
    const image = makeNode('img', 'app-icon');
    image.src = 'assets/icons/' + project.icon + '.svg';
    image.alt = '';
    image.draggable = false;
    return image;
  }

  function openSheet(title, trigger) {
    const wasOpen = !overlay.hidden;
    if (!wasOpen) {
      origin = trigger;
      home.inert = true;
      overlay.hidden = false;
      animate($('.sheet'), [{transform: 'translateY(16px) scale(.94)', opacity: 0}, {transform: 'none', opacity: 1}]);
    }
    back.hidden = !returnToResults;
    content.replaceChildren();
    content.scrollTop = 0;
    const heading = makeNode('h2', '', title);
    heading.id = 'sheet-title';
    heading.tabIndex = -1;
    content.append(heading);
    $('#hint span').textContent = 'Close to return to the home screen';
    return heading;
  }

  function closeSheet(restoreFocus = true) {
    if (overlay.hidden) return;
    overlay.hidden = true;
    home.inert = false;
    returnToResults = null;
    $('#hint span').textContent = 'Tap an app to explore a project';
    if (restoreFocus) origin?.focus({ preventScroll: true });
  }

  function addLink(container, url, label, primary) {
    if (!url) return;
    const link = makeNode('a', 'detail-link' + (primary ? ' primary' : ''), label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(icon('arrow'));
    container.append(link);
  }

  function tags(items) {
    const row = makeNode('div', 'tags');
    items.forEach(item => row.append(makeNode('span', '', item)));
    return row;
  }

  function showDetails(project, trigger) {
    const info = getProjectContent(project);
    const heading = openSheet(getProjectName(project), trigger);
    heading.before(artwork(project), makeNode('p', 'category', info.category));
    content.append(makeNode('p', 'description', info.description), tags(info.tags));
    const support = makeNode('p', 'support');
    support.append(makeNode('strong', '', 'Platforms'), info.platforms.map(id => platformLabels[id]).join(' · '));
    const links = makeNode('div', 'links');
    addLink(links, info.store, info.storeLabel, true);
    addLink(links, info.repo, 'View repository', !info.store);
    addLink(links, info.demo, 'Live demo', false);
    content.append(support, links);
    heading.focus({ preventScroll: true });
  }

  function showToolkit(trigger) {
    const device = devices[activePlatform];
    const heading = openSheet(platformLabels[activePlatform] + ' toolkit', trigger);
    const mark = makeNode('span', 'shortcut skills');
    mark.append(icon('tools'));
    heading.before(mark);
    content.append(makeNode('h3', '', 'Languages'), tags(device.languages),
      makeNode('h3', '', 'Tools and technologies'), tags(device.tools));
    heading.focus({ preventScroll: true });
  }

  function showSearch(query = '', selected = null, scroll = 0) {
    returnToResults = null;
    openSheet('Search projects', $('.finder'));
    const search = makeNode('div', 'search-box');
    const field = makeNode('input');
    field.type = 'search';
    field.autocomplete = 'off';
    field.placeholder = 'Project or technology';
    field.setAttribute('aria-label', 'Search by name, language or technology');
    field.value = query;
    const count = makeNode('p', 'count');
    count.setAttribute('role', 'status');
    const results = makeNode('div', 'results');
    search.append(icon('search'), field);
    content.append(search, count, results);

    function filter() {
      results.replaceChildren();
      const terms = field.value.trim().toLowerCase().split(/\s+/);
      for (const project of projects) {
        const name = getProjectName(project);
        const info = getProjectContent(project);
        const text = [name, info.category, ...info.tags, ...info.platforms].join(' ').toLowerCase();
        if (!terms.every(term => text.includes(term))) continue;
        const button = makeNode('button', 'result');
        const copy = makeNode('span');
        copy.append(makeNode('strong', '', name), makeNode('small', '', info.tags.join(' · ')));
        button.append(artwork(project), copy, icon('back'));
        button.addEventListener('click', () => {
          const offset = content.scrollTop;
          returnToResults = () => showSearch(field.value, project.id, offset);
          showDetails(project);
        });
        results.append(button);
        if (project.id === selected) button.focus({ preventScroll: true });
      }
      const total = results.childElementCount;
      count.textContent = total ? total + (total === 1 ? ' project' : ' projects') : 'No matches. Try a different name or technology.';
    }

    filter();
    if (selected) content.scrollTop = scroll;
    else field.focus({ preventScroll: true });
    field.addEventListener('input', filter);
    field.addEventListener('keydown', event => {
      if (event.key === 'Enter') results.firstElementChild?.click();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        results.firstElementChild?.focus();
      }
    });
  }

  function syncGridFade() {
    const leftover = grid.scrollHeight - grid.clientHeight - grid.scrollTop;
    grid.classList.toggle('more-below', leftover > 12);
  }

  function updatePosture() {
    const compact = folded || narrow;
    stage.classList.toggle('compact', compact);
    stage.classList.toggle('cover', folded);
    stage.classList.toggle('portrait-open', !folded && compact);
    posture.querySelector('span').textContent = folded ? 'Unfold' : 'Fold';
    posture.querySelector('use').setAttribute('href', folded ? '#open' : '#fold');
    posture.title = folded ? 'Show inner display' : 'Show cover display';
    shell.setAttribute('aria-label', devices[activePlatform].model + (folded ? ' cover display' : ' inner display'));
    syncGridFade();
  }

  function renderPlatform(platform) {
    closeSheet(false);
    activePlatform = platform;
    const device = devices[platform];
    stage.dataset.platform = platform;
    stage.dataset.wallpaper = device.wallpaper;
    $('#model').textContent = device.model;
    $('#version').textContent = device.system;
    choices.forEach(button => button.setAttribute('aria-pressed', button.dataset.platformChoice === platform));
    projects = projectShowcase.filter(project => project.platforms.includes(platform));
    grid.setAttribute('aria-label', platformLabels[platform] + ' projects');
    grid.replaceChildren();
    projects.forEach(project => {
      const tile = makeNode('button', 'app-tile');
      const name = getProjectName(project);
      const label = makeNode('span', 'app-name', name.replace(/([a-z])([A-Z])/g, '$1\u200B$2'));
      tile.append(artwork(project), label);
      tile.setAttribute('aria-label', 'Open details for ' + name);
      tile.addEventListener('click', () => showDetails(project, tile));
      grid.append(tile);
    });
    const storeLink = $('#store-link');
    const onIOS = platform === 'ios';
    storeLink.href = onIOS
      ? 'https://apps.apple.com/us/developer/dean-vernon-alvero/id1104305285'
      : 'https://play.google.com/store/apps/developer?id=Dean+Vernon+Alvero';
    storeLink.title = onIOS ? 'App Store' : 'Google Play';
    storeLink.setAttribute('aria-label', (onIOS ? 'App Store' : 'Google Play') + ' developer page');
    storeLink.querySelector('use').setAttribute('href', onIOS ? '#appstore' : '#play');
    storeLink.classList.toggle('appstore', onIOS);
    storeLink.classList.toggle('play', !onIOS);
    updatePosture();
    $('#announcement').textContent = device.model + ', ' + projects.length + ' projects';
  }

  function updateTime() {
    const now = new Date();
    const local = (options, toronto = true) => new Intl.DateTimeFormat('en-US', {
      timeZone: toronto ? 'America/Toronto' : undefined, ...options
    }).format(now);
    const time = {hour: 'numeric', minute: '2-digit', hour12: true};
    $('#status-time').textContent = local(time, false).split(/\s/)[0];
    const [digits, period] = local(time).split(/\s/);
    $('.clock-time').replaceChildren(digits, makeNode('small', '', period));
    $('.date').textContent = local({weekday: 'short', month: 'short', day: 'numeric'});
    $('.day').textContent = local({weekday: 'long'});
    $('.number').textContent = local({day: 'numeric'});
    $('.month').textContent = local({month: 'long'});
    $('#year').textContent = now.getFullYear();
  }

  choices.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.platformChoice === activePlatform) return;
    renderPlatform(button.dataset.platformChoice);
    animate(home, [{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'none'}]);
  }));
  $('#wallpaper').addEventListener('click', () => {
    const options = ['wings', 'prism', 'dunes'];
    const device = devices[activePlatform];
    device.wallpaper = options[(options.indexOf(device.wallpaper) + 1) % options.length];
    stage.dataset.wallpaper = device.wallpaper;
    $('#announcement').textContent = 'Wallpaper changed to ' + device.wallpaper;
    animate($('.wallpaper'), [{opacity: .4}, {opacity: 1}]);
  });
  posture.addEventListener('click', () => {
    folded = !folded;
    updatePosture();
    animate(shell, [
      { transform: 'perspective(1400px) rotateY(' + (folded ? -25 : 25) + 'deg) scale(.92)', opacity: .6 },
      { transform: 'perspective(1400px) rotateY(0deg) scale(1)', opacity: 1 }
    ], 400);
    $('#announcement').textContent = shell.getAttribute('aria-label');
  });
  function syncViewport() {
    const next = isNarrow();
    if (narrow === next) return;
    narrow = next;
    folded = narrow;
    updatePosture();
  }

  grid.addEventListener('scroll', syncGridFade, { passive: true });
  window.addEventListener('resize', () => {
    syncViewport();
    syncGridFade();
  });
  $('.finder').addEventListener('click', () => showSearch());
  document.querySelectorAll('[data-tools]').forEach(button => button.addEventListener('click', () => showToolkit(button)));
  $('.dismiss').addEventListener('click', () => closeSheet());
  back.addEventListener('click', () => returnToResults?.());
  overlay.addEventListener('click', event => { if (event.target === overlay) closeSheet(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !overlay.hidden) {
      event.preventDefault();
      if (returnToResults) returnToResults();
      else closeSheet();
    } else if (event.key === '/' && overlay.hidden && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      showSearch();
    }
  });

  // Refresh on the minute and recover from missed viewport events in embedded browsers.
  let lastMinute;
  function syncDisplay() {
    if (document.hidden) return;
    syncViewport();
    const minute = Math.floor(Date.now() / 60000);
    if (minute === lastMinute) return;
    lastMinute = minute;
    updateTime();
  }

  renderPlatform('android');
  syncDisplay();
  document.addEventListener('visibilitychange', syncDisplay);
  window.setInterval(syncDisplay, 1000);
})();
