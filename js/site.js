(() => {
  // The extension's page in the store.
  const STORE_URL = 'https://microsoftedge.microsoft.com/addons/detail/ldnonmpjjojmdgbidfdlgdfhnpbdaeob';

  const Robot = globalThis.ShortsRobot;
  const RANKS = [
    [0, 'Total Stranger', null], [10, 'Couch Guest', 'bowtie'], [25, 'Snack Holder', 'cap'], [50, 'Blanket Sharer', 'scarf'], [100, 'Co-Pilot', 'goggles'],
    [200, 'Scroll Buddy', 'headphones'], [350, 'Inside Joke Owner', 'shades'], [500, 'Partner in Crime', 'mask'], [1000, 'Honorary Robot', 'antennas'],
    [2500, 'Legend of the Feed', 'crown'], [5000, 'One With the Feed', 'halo']
  ];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (selector) => document.querySelector(selector);
  const el = (tag, className, ...children) => {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  };

  document.head.append(el('style', '', Robot.CSS));

  // --- install ---
  for (const link of document.querySelectorAll('.get')) {
    if (STORE_URL) { link.href = STORE_URL; continue; }
    link.addEventListener('click', (event) => {
      event.preventDefault();
      link.parentElement.querySelector('.get-note').textContent = "Not in the store yet. It's still looking for its other bow tie.";
    });
  }

  /** Arrow keys move between the tabs of a list, as in any tab list. */
  function makeTabs(list, onSelect) {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const select = (tab) => {
      tabs.forEach((other) => { other.setAttribute('aria-selected', String(other === tab)); other.tabIndex = other === tab ? 0 : -1; });
      onSelect(tabs.indexOf(tab));
    };
    list.addEventListener('click', (event) => { const tab = event.target.closest('[role=tab]'); if (tab) select(tab); });
    list.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
    select(tabs[0]);
  }

  const tab = (...content) => {
    const node = el('button', '', ...content);
    node.type = 'button';
    node.setAttribute('role', 'tab');
    return node;
  };

  // --- the couch ---
  if ($('.stage')) {
    const talk = $('.talk');
    const phone = $('.phone');
    let robot;
    let timers = [];

    const say = (node) => {
      talk.append(node);
      Robot.play(robot, 'talking');
    };
    const show = (index) => {
      const clip = globalThis.PotatronClips[index];
      timers.forEach(clearTimeout);
      const screen = el('div', 'clip enter');
      screen.innerHTML = clip.art; // our own drawing, from clips.js
      const caption = el('div', 'caption', clip.title, el('b', '', clip.name));
      phone.style.setProperty('--type', clip.color);
      phone.replaceChildren(screen, caption);
      $('.stage .bot').style.setProperty('--type', clip.color);
      $('.stage .bot').replaceChildren(robot = Robot.create('bowtie'));
      talk.replaceChildren();
      const steps = [
        () => say(el('div', 'say', clip.first)),
        () => talk.append(el('div', 'quote', el('small', '', `Comment, ${clip.likes} likes`), clip.comment)),
        () => say(el('div', 'say', clip.answer))
      ];
      if (calm) return steps.forEach((step) => step());
      timers = steps.map((step, i) => setTimeout(step, [500, 2300, 3200][i]));
    };
    const channels = $('.channels');
    channels.append(...globalThis.PotatronClips.map((clip) => tab(clip.tab)));
    makeTabs(channels, show);
  }

  // --- the wardrobe ---
  if ($('.rail')) {
    const rail = $('.rail');
    rail.append(...RANKS.map(([, name, gear]) => tab(Robot.create(gear), name)));
    makeTabs(rail, (index) => {
      const [at, name, gear] = RANKS[index];
      const robot = Robot.create(gear);
      $('.now').replaceChildren(robot, el('h3', '', name), el('p', '', at ? `After ${at.toLocaleString('en')} clips together.` : "You've just met. Give it ten clips."));
      if (index) Robot.play(robot, 'party');
    });
  }

  if ($('.last .bot')) $('.last .bot').append(Robot.create('scarf'));

  // --- the film plays only while somebody can see it ---
  const film = $('.film video');
  if (film && !calm) {
    new IntersectionObserver(([entry]) => { if (entry.isIntersecting) film.play().catch(() => {}); else film.pause(); }, { threshold: 0.5 }).observe(film);
  }
})();
