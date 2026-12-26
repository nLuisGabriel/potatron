/** The robot itself: a small SVG character that blinks, talks and dresses up as the friendship grows. */
(() => {
  const SVG = 'http://www.w3.org/2000/svg';

  const CSS = `
    .robot { width: 56px; height: 61px; flex: none; margin: -4px 0 -4px -2px; overflow: visible; color: var(--type); }
    .robot .eyes { transform-box: fill-box; transform-origin: center; animation: blink 4.6s infinite; }
    .robot .bulb { animation: glow 2.2s ease-in-out infinite; }
    .robot .mouth { transform-box: fill-box; transform-origin: center; }
    .robot.talking .mouth { animation: talk .22s ease-in-out 6; }
    .robot.talking .head { animation: nod .44s ease-in-out 3; transform-box: fill-box; transform-origin: 50% 100%; }
    .robot.party { animation: party .5s ease-in-out 5; }
    @keyframes blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
    @keyframes glow { 50% { opacity: .45; } }
    @keyframes talk { 50% { transform: scaleY(2.6); } }
    @keyframes nod { 50% { transform: rotate(-4deg); } }
    @keyframes party { 25% { transform: translateY(-9px) rotate(-9deg); } 75% { transform: translateY(-5px) rotate(9deg); } }
    @media (prefers-reduced-motion: reduce) { .robot, .robot * { animation: none !important; } }`;

  const shape = (tag, attributes, children = []) => {
    const node = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    node.append(...children);
    return node;
  };

  const GEAR = {
    bowtie: () => [shape('path', { d: 'M23 45l-7-4v8zM23 45l7-4v8z', fill: '#ef4444' }), shape('circle', { cx: 23, cy: 45, r: 1.8, fill: '#b91c1c' })],
    cap: () => [shape('path', { d: 'M9 15c0-9 28-9 28 0z', fill: '#2563eb' }), shape('rect', { x: 30, y: 12.5, width: 13, height: 3, rx: 1.5, fill: '#1d4ed8' })],
    scarf: () => [shape('rect', { x: 10, y: 40, width: 26, height: 5.5, rx: 2.7, fill: '#f97316' }), shape('rect', { x: 27, y: 42, width: 5.5, height: 9, rx: 2, fill: '#ea580c' })],
    goggles: () => [shape('rect', { x: 6, y: 13, width: 34, height: 3, fill: '#78350f' }), shape('circle', { cx: 17, cy: 14, r: 5, fill: '#bae6fd', stroke: '#92400e', 'stroke-width': 2 }), shape('circle', { cx: 29, cy: 14, r: 5, fill: '#bae6fd', stroke: '#92400e', 'stroke-width': 2 })],
    headphones: () => [shape('path', { d: 'M6 27C6 5 40 5 40 27', fill: 'none', stroke: '#f43f5e', 'stroke-width': 3 }), shape('rect', { x: 2, y: 22, width: 7, height: 12, rx: 3, fill: '#f43f5e' }), shape('rect', { x: 37, y: 22, width: 7, height: 12, rx: 3, fill: '#f43f5e' })],
    shades: () => [shape('path', { d: 'M9 22h28v3c0 7-11 7-12 0h-4c-1 7-12 7-12 0z', fill: '#09090b', stroke: '#52525b' })],
    mask: () => [shape('path', { d: 'M8 21c10-3 20-3 30 0v8c-6 4-11 1-15-2-4 3-9 6-15 2z', fill: '#7c3aed' }), shape('circle', { cx: 16, cy: 25, r: 2.6, fill: '#fff' }), shape('circle', { cx: 30, cy: 25, r: 2.6, fill: '#fff' })],
    antennas: () => [shape('path', { d: 'M12 14L7 5M34 14l5-9', stroke: '#f1f1f1', 'stroke-width': 2 }), shape('circle', { cx: 7, cy: 4, r: 2.6, fill: '#22d3ee' }), shape('circle', { cx: 39, cy: 4, r: 2.6, fill: '#22d3ee' })],
    crown: () => [shape('path', { d: 'M11 14V3l6 5 6-7 6 7 6-5v11z', fill: '#f97316', stroke: '#9a3412' })],
    halo: () => [shape('ellipse', { cx: 23, cy: 3, rx: 13, ry: 3.6, fill: 'none', stroke: '#fef08a', 'stroke-width': 2.6 })]
  };

  function create(gear = null) {
    const head = shape('g', { class: 'head' }, [
      shape('path', { d: 'M23 14L26 6', stroke: '#8a8a8a', 'stroke-width': 2 }),
      shape('circle', { class: 'bulb', cx: 26.5, cy: 5, r: 3, fill: '#ff4e45' }),
      shape('rect', { x: 2, y: 22, width: 5, height: 10, fill: '#8a8a8a' }),
      shape('rect', { x: 39, y: 22, width: 5, height: 10, fill: '#8a8a8a' }),
      shape('rect', { x: 6, y: 13, width: 34, height: 28, rx: 4, fill: '#ffd23f' }),
      shape('path', { d: 'M6 36h34v1a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z', fill: '#e0a800' }),
      shape('rect', { x: 10, y: 17, width: 26, height: 17, rx: 2, fill: '#0f0f0f' }),
      // One eye is bigger than the other: it is a cheap robot.
      shape('g', { class: 'eyes' }, [
        shape('rect', { x: 14, y: 20.5, width: 6, height: 7, fill: 'currentColor' }),
        shape('rect', { x: 27, y: 22, width: 4.5, height: 5.5, fill: 'currentColor' })
      ]),
      shape('rect', { class: 'mouth', x: 19, y: 30, width: 9, height: 1.7, fill: 'currentColor' }),
      shape('path', { d: 'M13 41h7v4h-7zM26 41h7v4h-7z', fill: '#8a8a8a' }),
      ...(GEAR[gear]?.() ?? [])
    ]);
    return shape('svg', { class: 'robot', viewBox: '0 0 46 50', 'aria-hidden': 'true' }, [head]);
  }

  /** Plays a mood ("talking" or "party") once, even if it is already playing. */
  function play(robot, mood) {
    robot.classList.remove('talking', 'party');
    void robot.getBoundingClientRect(); // restarts the CSS animation
    robot.classList.add(mood);
  }

  globalThis.ShortsRobot = { create, play, shape, CSS };
})();
