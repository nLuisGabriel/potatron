/** The four drawn clips. Everything here was made for this site, so nobody else's video is shown. */
(() => {
  const scene = (body, label) => `<svg viewBox="0 0 270 480" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;

  const CLIPS = [
    {
      key: 'cooking', tab: 'Cooking', title: 'Butter. Then more butter.', name: 'Smoke Alarm Regular', color: '#fb923c',
      first: '200 recipes saved. Dinner: cereal.', likes: '12K', comment: 'nobody is going to eat all that butter', answer: "That's how I ended up smelling like toast.",
      art: scene(`<rect width="270" height="480" fill="#ffc46b"/><g fill="#ffd48f"><path d="M0 60h270v6H0zM0 130h270v6H0zM0 200h270v6H0zM0 270h270v6H0z"/></g>
        <rect y="352" width="270" height="128" fill="#7b3f1d"/><rect y="352" width="270" height="12" fill="#5d2e14"/>
        <rect x="58" y="336" width="150" height="16" rx="4" fill="#2b2b33"/>
        <g class="flames" fill="#ff5a36"><path d="M88 336q6-18 12 0zM116 336q8-24 16 0zM148 336q6-18 12 0z"/></g>
        <g class="egg"><path d="M92 288c-10-14 12-26 26-20 10-14 40-10 44 4 18 2 18 22 2 24-14 10-60 8-72-8z" fill="#fff"/><circle cx="130" cy="282" r="13" fill="#ffb300"/><circle cx="126" cy="278" r="4" fill="#ffd866"/></g>
        <g class="pan"><path d="M66 300h136l-12 28H78z" fill="#1f1f27"/><rect x="196" y="302" width="84" height="11" rx="5" fill="#1f1f27"/></g>
        <g transform="translate(30 372)"><rect width="84" height="34" rx="3" fill="#ffe27a"/><path d="M0 0h52v34H0z" fill="#fff6d6"/><path d="M52 0h6v34h-6z" fill="#f2c94c"/></g>
        <g transform="translate(150 384)"><rect width="76" height="28" rx="3" fill="#ffe27a"/></g>`, 'Drawing of an egg jumping in a pan')
    },
    {
      key: 'cat', tab: 'Cat', title: 'He looked me in the eyes', name: 'Unpaid Cat Butler', color: '#8bd17c',
      first: 'That cat has never paid rent and it shows.', likes: '88K', comment: 'the cat knew exactly what it was doing', answer: "It can't read this. It knows anyway.",
      art: scene(`<rect width="270" height="480" fill="#a9d8d2"/><rect x="24" y="50" width="96" height="120" fill="#e9f7f5"/><path d="M72 50v120M24 110h96" stroke="#7fb8b1" stroke-width="6"/>
        <rect y="330" width="270" height="18" fill="#b5673a"/><path d="M26 348h16v132H26zM228 348h16v132h-16z" fill="#8f4d28"/>
        <g class="tail"><path d="M58 322c-34-6-34-54-12-62" fill="none" stroke="#24232b" stroke-width="13" stroke-linecap="round"/></g>
        <path d="M52 330c-6-60 14-96 50-96s52 40 46 96z" fill="#24232b"/>
        <path d="M66 190l4-36 26 18h16l26-18 4 36c4 36-12 54-38 54s-42-18-38-54z" fill="#24232b"/>
        <g class="cat-eyes"><ellipse cx="90" cy="200" rx="9" ry="11" fill="#ffe14d"/><ellipse cx="122" cy="200" rx="9" ry="11" fill="#ffe14d"/><path d="M90 191v18M122 191v18" stroke="#111" stroke-width="4"/></g>
        <path d="M102 216h8l-4 5z" fill="#ff8fa3"/>
        <g class="paw"><path d="M136 300c20-4 34 2 44 12" fill="none" stroke="#24232b" stroke-width="19" stroke-linecap="round"/></g>
        <g class="mug"><rect x="196" y="292" width="32" height="38" rx="4" fill="#e2483d"/><path d="M228 300c14 0 14 20 0 20" fill="none" stroke="#e2483d" stroke-width="6"/></g>`, 'Drawing of a black cat pushing a mug off a table')
    },
    {
      key: 'football', tab: 'Football', title: 'Open goal. What could go wrong', name: "Would've Scored That", color: '#34d399',
      first: 'The referee is blind. You are just lying down.', likes: '5.1K', comment: 'bro had one job', answer: 'Somebody check on bro.',
      art: scene(`<rect width="270" height="480" fill="#78c6f2"/><path d="M0 170q30-22 60 0t60 0 60 0 60 0 60 0v60H0z" fill="#3f6fb5"/><g fill="#ffd866"><circle cx="30" cy="186" r="6"/><circle cx="78" cy="192" r="6"/><circle cx="150" cy="188" r="6"/><circle cx="204" cy="194" r="6"/></g>
        <rect y="222" width="270" height="258" fill="#3fa650"/><path d="M0 270h270v44H0zM0 366h270v52H0z" fill="#48b85b"/>
        <path d="M52 256V132h166v124" fill="none" stroke="#fff" stroke-width="9"/><path d="M70 140v112M94 140v112M118 140v112M142 140v112M166 140v112M190 140v112M58 160h154M58 184h154M58 208h154M58 232h154" stroke="#fff" stroke-width="1.5" opacity=".7"/>
        <g class="player"><circle cx="92" cy="330" r="15" fill="#8d5535"/><path d="M76 348h32l5 48H71z" fill="#e2483d"/><path d="M78 396l-6 44M104 396l10 38" stroke="#8d5535" stroke-width="11" stroke-linecap="round"/><path d="M76 356l-20 26M108 356l22 20" stroke="#8d5535" stroke-width="9" stroke-linecap="round"/></g>
        <g class="ball"><circle cx="140" cy="430" r="14" fill="#fff"/><path d="M140 422l8 6-3 9h-10l-3-9z" fill="#1d1d26"/></g>`, 'Drawing of a player hitting the goal post')
    },
    {
      key: 'diy', tab: 'DIY', title: 'Shelf in 5 minutes', name: 'Shelf Leaner', color: '#e0915c',
      first: 'There is always one screw left. It is always important.', likes: '940', comment: 'built this once. it lives on the floor now 😭', answer: 'My fan is spinning. That means I laughed.',
      art: scene(`<rect width="270" height="480" fill="#cdb7ee"/><rect y="410" width="270" height="70" fill="#8a6bbd"/><rect y="400" width="270" height="12" fill="#f4effc"/>
        <g class="shelf"><rect x="38" y="220" width="194" height="16" rx="2" fill="#c98144"/><path d="M58 236v28l22-28zM212 236v28l-22-28z" fill="#5d5470"/>
          <g class="plant"><path d="M70 220l-6-34h40l-6 34z" fill="#e2483d"/><path d="M84 186c-26-10-26-40-10-52 4 18 10 30 10 52zm0 0c-4-26 6-52 26-56 4 22-6 44-26 56z" fill="#2f8f4e"/></g>
          <g class="books"><rect x="128" y="162" width="16" height="58" fill="#ffd23f"/><rect x="146" y="172" width="20" height="48" fill="#2f6fd0"/><rect x="168" y="156" width="14" height="64" fill="#fff"/></g></g>
        <circle cx="58" cy="244" r="4" fill="#332b45"/>
        <g class="screw"><path d="M0 0h14v7H0zM14 1h20l5 2.500-5 2.500H14z" fill="#6c6c78"/></g>`, 'Drawing of a shelf tipping over')
    }
  ];

  globalThis.PotatronClips = CLIPS;
})();
