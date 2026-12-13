/**
 * NEXUS PLAY - Lógica interactiva del catálogo, favoritos, modales y minijuego Arcade
 */

const GAMES = [
  {
    id: 'eclipse-protocol',
    title: 'Eclipse Protocol',
    studio: 'Kurogane Interactive',
    genre: 'Acción RPG',
    year: 2026,
    rating: 95,
    price: 59.99,
    featured: true,
    platforms: ['PC', 'PS5', 'Xbox'],
    cover: 'assets/hero-eclipse.jpg',
    fallbackPalette: ['#0b132b', '#00e5ff', '#ff2e93'],
    shortDesc: 'RPG ciberpunk vertical donde tus implantes neuronales transforman el combate y la narrativa.',
    synopsis: 'En Neo-Veridia, una ciudad suspendida entre tormentas eléctricas y rascacielos infinitos, encarnas a Vex, un ex-auditor de memoria atrapado en una conspiración corporativa. Combina sigilo táctico, hackeo en tiempo real y combates cuerpo a cuerpo ultrarrápidos.',
    duration: '42+ horas',
    players: '1 jugador · Co-op 3',
    engine: 'Unreal Engine 5.4'
  },
  {
    id: 'valkyria-ashes',
    title: 'Valkyria: Cenizas del Eclipse',
    studio: 'Obsidian Spire Studios',
    genre: 'Acción RPG',
    year: 2026,
    rating: 92,
    price: 49.99,
    featured: true,
    platforms: ['PC', 'PS5', 'Xbox'],
    cover: 'assets/cover-valkyria.jpg',
    fallbackPalette: ['#0e1a18', '#2ee59d', '#ffc857'],
    shortDesc: 'Fantasía oscura con combates de precisión, ruinas flotantes y jefes colosales.',
    synopsis: 'Explora un reino fracturado bajo un eclipse perpetuo. Empuña armas rúnicas que evolucionan según tus decisiones morales y domina el sistema de desvío temporal para derrotar a los Guardianes del Sol Caído.',
    duration: '55 horas',
    players: '1 jugador · PvP arena',
    engine: 'SpireCore Engine'
  },
  {
    id: 'horizon-synth',
    title: 'Horizon Synth 2099',
    studio: 'Veloce Neon Lab',
    genre: 'Carreras',
    year: 2026,
    rating: 89,
    price: 39.99,
    featured: true,
    platforms: ['PC', 'PS5', 'Switch'],
    cover: 'assets/cover-horizon.jpg',
    fallbackPalette: ['#1c0f30', '#ff2e93', '#ffa630'],
    shortDesc: 'Carreras arcade a 500 km/h sobre autopistas de cristal suspendidas al atardecer.',
    synopsis: 'Derrapa por acantilados costeros iluminados con neón, personaliza turbinas gravitacionales y compite en torneos globales con banda sonora synthwave dinámica que reacciona a tu velocidad.',
    duration: '20+ horas',
    players: '1–12 jugadores online',
    engine: 'VelocityX'
  },
  {
    id: 'starforge-tactics',
    title: 'Starforge Tactics',
    studio: 'Aetheris Works',
    genre: 'Estrategia',
    year: 2025,
    rating: 91,
    price: 34.99,
    featured: false,
    platforms: ['PC', 'Switch'],
    cover: '',
    fallbackPalette: ['#0d1829', '#38bdf8', '#818cf8'],
    shortDesc: 'Estrategia por turnos galáctica con flotas modulares y diplomacia emergente.',
    synopsis: 'Dirige una expedición interestelar a través de sectores generados procedimentalmente. Diseña cada crucero pieza por pieza, gestiona rutas de suministro y negocia tratados con cinco facciones alienígenas.',
    duration: '60+ horas',
    players: '1–4 jugadores',
    engine: 'Unity 6'
  },
  {
    id: 'hollow-signal',
    title: 'Hollow Signal',
    studio: 'Lumen Fox',
    genre: 'Indie',
    year: 2026,
    rating: 94,
    price: 19.99,
    featured: true,
    platforms: ['PC', 'PS5', 'Switch'],
    cover: '',
    fallbackPalette: ['#121324', '#a78bfa', '#2dd4bf'],
    shortDesc: 'Metroidvania atmosférico de ciencia ficción minimalista con puzles sonoros.',
    synopsis: 'Despierta como una sonda autónoma dentro de una estación espacial silenciosa. Utiliza ondas de sonar para revelar plataformas ocultas, descifrar transmisiones antiguas y reconstruir qué ocurrió con la tripulación.',
    duration: '14 horas',
    players: '1 jugador',
    engine: 'Godot 4'
  },
  {
    id: 'chronos-odyssey',
    title: 'Crónicas de Aethel',
    studio: 'Solstice Forge',
    genre: 'Aventura',
    year: 2025,
    rating: 88,
    price: 44.99,
    featured: false,
    platforms: ['PC', 'PS5', 'Xbox', 'Switch'],
    cover: '',
    fallbackPalette: ['#181c2b', '#fbbf24', '#34d399'],
    shortDesc: 'Aventura narrativa de mundo abierto con viajes entre estaciones climáticas en segundos.',
    synopsis: 'Altera el paso de las estaciones para resolver enigmas ambientales: congela cascadas en invierno para escalar templos o haz florecer puentes vegetales en primavera mientras recorres un archipiélago inolvidable.',
    duration: '28 horas',
    players: '1 jugador',
    engine: 'Unreal Engine 5'
  },
  {
    id: 'cyber-drift-zero',
    title: 'Circuit Zero: Apex',
    studio: 'Redline Collective',
    genre: 'Carreras',
    year: 2025,
    rating: 85,
    price: 29.99,
    featured: false,
    platforms: ['PC', 'Xbox'],
    cover: '',
    fallbackPalette: ['#1c1118', '#f43f5e', '#f59e0b'],
    shortDesc: 'Simcade nocturno con física de agarre realista y circuitos callejeros bajo lluvia.',
    synopsis: 'Compite en campeonatos urbanos con telemetría avanzada, desgaste real de neumáticos y clima dinámico que transforma cada curva en un reto de precisión pura.',
    duration: '30 horas',
    players: '1–16 jugadores',
    engine: 'ApexTech'
  },
  {
    id: 'pixel-alchemist',
    title: 'El Alquimista de Píxeles',
    studio: 'Boreal Indie',
    genre: 'Indie',
    year: 2026,
    rating: 90,
    price: 14.99,
    featured: false,
    platforms: ['PC', 'Switch'],
    cover: '',
    fallbackPalette: ['#151a2e', '#f472b6', '#38bdf8'],
    shortDesc: 'Roguelike táctico en pixel-art donde combinas hechizos elementales en cartas vivas.',
    synopsis: 'Mezcla pociones, forja sinergias imposibles entre reliquias y supera torres cambiantes en partidas rápidas llenas de humor y estrategia.',
    duration: 'Infinita (Roguelike)',
    players: '1 jugador',
    engine: 'Custom Pixel Engine'
  }
];

const NEWS = [
  {
    category: 'Análisis · 9.5/10',
    date: '12 Dic 2026',
    title: 'Eclipse Protocol redefine el diseño vertical en los RPG de ciencia ficción',
    excerpt: 'Probamos 40 horas de campaña en PC y consola: su sistema de implantes intercambiables y la iluminación dinámica de Neo-Veridia marcan un nuevo estándar.'
  },
  {
    category: 'Industria Indie',
    date: '09 Dic 2026',
    title: 'Hollow Signal supera las 500.000 copias en su primera semana',
    excerpt: 'El estudio independiente Lumen Fox confirma una expansión gratuita centrada en desafíos contrarreloj y modo creador de niveles.'
  },
  {
    category: 'Hardware & Rendimiento',
    date: '04 Dic 2026',
    title: 'Guía rápida: cómo optimizar 120 FPS estables en lanzamientos Unreal Engine 5',
    excerpt: 'Analizamos qué ajustes gráficos ofrecen el mejor equilibrio visual sin sacrificar fluidez en monitores de alta tasa de refresco.'
  }
];

const RELEASES = [
  {
    date: '22 ENE 2027',
    title: 'Solaris Drifters',
    details: 'Aventura espacial cooperativa · PC, PS5, Xbox Series X|S',
    genre: 'Aventura'
  },
  {
    date: '14 FEB 2027',
    title: 'Mecha Bastion IX',
    details: 'Estrategia táctica con mechas personalizables · PC, Switch',
    genre: 'Estrategia'
  },
  {
    date: '03 MAR 2027',
    title: 'Nightfall Rhapsody',
    details: 'Acción rítmica ciberpunk · PC, PS5',
    genre: 'Indie'
  }
];

const state = {
  genre: 'Todos',
  platform: 'Todas',
  search: '',
  sort: 'featured',
  wishlist: JSON.parse(localStorage.getItem('nexus_wishlist') || '[]'),
  reminders: JSON.parse(localStorage.getItem('nexus_reminders') || '[]')
};

const dom = {
  gamesGrid: document.getElementById('gamesGrid'),
  emptyState: document.getElementById('emptyState'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  newsGrid: document.getElementById('newsGrid'),
  releasesList: document.getElementById('releasesList'),
  wishlistToggleBtn: document.getElementById('wishlistToggleBtn'),
  wishlistDrawer: document.getElementById('wishlistDrawer'),
  closeWishlistBtn: document.getElementById('closeWishlistBtn'),
  wishlistItems: document.getElementById('wishlistItems'),
  wishlistCount: document.getElementById('wishlistCount'),
  wishlistTotal: document.getElementById('wishlistTotal'),
  clearWishlistBtn: document.getElementById('clearWishlistBtn'),
  gameModal: document.getElementById('gameModal'),
  modalBody: document.getElementById('modalBody'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  heroDetailBtn: document.getElementById('heroDetailBtn'),
  heroWishlistBtn: document.getElementById('heroWishlistBtn'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileMenu: document.getElementById('mobileMenu'),
  toast: document.getElementById('toast')
};

let toastTimer;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 2500);
}

/**
 * Genera una portada SVG estilizada cuando el juego no usa imagen bitmap o falla la carga
 */
function buildProceduralCover(game) {
  const [bg, c1, c2] = game.fallbackPalette;
  return `
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${game.title}">
      <defs>
        <linearGradient id="g-${game.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}" />
          <stop offset="100%" stop-color="#070910" />
        </linearGradient>
        <radialGradient id="r-${game.id}" cx="70%" cy="35%" r="60%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="${c1}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#g-${game.id})" />
      <rect width="640" height="400" fill="url(#r-${game.id})" />
      <g opacity="0.22" stroke="${c1}" stroke-width="1">
        <path d="M0 300 L640 300 M0 330 L640 330 M0 360 L640 360" />
        <path d="M120 260 L40 400 M240 260 L200 400 M360 260 L380 400 M480 260 L560 400" />
      </g>
      <circle cx="470" cy="145" r="78" fill="none" stroke="${c2}" stroke-width="3" opacity="0.7" />
      <circle cx="470" cy="145" r="52" fill="${c2}" opacity="0.16" />
      <polygon points="150,245 235,115 320,245" fill="none" stroke="${c1}" stroke-width="3" opacity="0.75" />
      <text x="36" y="72" fill="#ffffff" font-family="Orbitron, sans-serif" font-size="22" font-weight="700" opacity="0.88">${game.title.toUpperCase()}</text>
      <text x="36" y="100" fill="${c1}" font-family="Inter, sans-serif" font-size="14" font-weight="600" opacity="0.85">${game.studio}</text>
    </svg>
  `;
}

function renderCoverMarkup(game) {
  if (!game.cover) {
    return buildProceduralCover(game);
  }
  return `<img src="${game.cover}" alt="Portada de ${game.title}" loading="lazy" onerror="this.outerHTML=window.__fallbackCover('${game.id}')" />`;
}

window.__fallbackCover = (id) => {
  const game = GAMES.find((g) => g.id === id);
  return game ? buildProceduralCover(game) : '';
};

function getFilteredGames() {
  const q = state.search.trim().toLowerCase();
  const filtered = GAMES.filter((game) => {
    const matchGenre = state.genre === 'Todos' || game.genre === state.genre;
    const matchPlatform = state.platform === 'Todas' || game.platforms.includes(state.platform);
    const matchQuery =
      !q ||
      game.title.toLowerCase().includes(q) ||
      game.studio.toLowerCase().includes(q) ||
      game.genre.toLowerCase().includes(q);
    return matchGenre && matchPlatform && matchQuery;
  });

  filtered.sort((a, b) => {
    switch (state.sort) {
      case 'rating':
        return b.rating - a.rating;
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'year':
        return b.year - a.year || b.rating - a.rating;
      default:
        return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
    }
  });

  return filtered;
}

function isInWishlist(id) {
  return state.wishlist.includes(id);
}

function toggleWishlist(id) {
  const game = GAMES.find((g) => g.id === id);
  if (!game) return;

  if (isInWishlist(id)) {
    state.wishlist = state.wishlist.filter((item) => item !== id);
    showToast(`"${game.title}" eliminado de favoritos`);
  } else {
    state.wishlist.push(id);
    showToast(`"${game.title}" añadido a favoritos`);
  }

  localStorage.setItem('nexus_wishlist', JSON.stringify(state.wishlist));
  renderGames();
  renderWishlist();
  syncHeroWishlistBtn();
}

function syncHeroWishlistBtn() {
  const active = isInWishlist('eclipse-protocol');
  dom.heroWishlistBtn.textContent = active ? '♥ En tus Favoritos' : '+ Añadir a Favoritos';
}

function renderGames() {
  const list = getFilteredGames();
  dom.gamesGrid.innerHTML = '';

  if (list.length === 0) {
    dom.emptyState.classList.remove('hidden');
    return;
  }

  dom.emptyState.classList.add('hidden');

  const fragment = document.createDocumentFragment();
  list.forEach((game) => {
    const fav = isInWishlist(game.id);
    const card = document.createElement('article');
    card.className = 'game-card';
    card.innerHTML = `
      <div class="card-cover" data-open="${game.id}">
        ${renderCoverMarkup(game)}
        <span class="score-badge">${game.rating}</span>
        <span class="genre-tag">${game.genre}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title" data-open="${game.id}">${game.title}</h3>
        <p class="card-studio">${game.studio} · ${game.year}</p>
        <p class="card-desc">${game.shortDesc}</p>
        <div class="platform-pills">
          ${game.platforms.map((p) => `<span class="plat-pill">${p}</span>`).join('')}
        </div>
        <div class="card-footer">
          <span class="card-price">$${game.price.toFixed(2)}</span>
          <div class="card-actions">
            <button class="btn-fav ${fav ? 'active' : ''}" data-fav="${game.id}" type="button" aria-label="Guardar ${game.title} en favoritos">
              ${fav ? '♥' : '♡'}
            </button>
            <button class="btn btn-secondary btn-sm" data-open="${game.id}" type="button">
              Detalles
            </button>
          </div>
        </div>
      </div>
    `;
    fragment.appendChild(card);
  });

  dom.gamesGrid.appendChild(fragment);
}

function renderNews() {
  dom.newsGrid.innerHTML = NEWS.map(
    (item) => `
      <article class="news-card">
        <div class="news-meta">
          <span>${item.category}</span>
          <span>${item.date}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.excerpt}</p>
      </article>
    `
  ).join('');
}

function renderReleases() {
  dom.releasesList.innerHTML = RELEASES.map((rel) => {
    const active = state.reminders.includes(rel.title);
    return `
      <div class="release-row">
        <div class="release-date">${rel.date}</div>
        <div class="release-info">
          <h3>${rel.title} <span class="plat-pill">${rel.genre}</span></h3>
          <p>${rel.details}</p>
        </div>
        <button class="btn ${active ? 'btn-primary' : 'btn-secondary'} btn-sm" data-remind="${rel.title}" type="button">
          ${active ? '✓ Recordatorio activo' : 'Avisarme'}
        </button>
      </div>
    `;
  }).join('');
}

function renderWishlist() {
  dom.wishlistCount.textContent = String(state.wishlist.length);

  if (state.wishlist.length === 0) {
    dom.wishlistItems.innerHTML = '<p style="color: var(--text-muted);">Tu lista de deseos está vacía. Guarda tus títulos favoritos desde el catálogo.</p>';
    dom.wishlistTotal.textContent = '$0.00';
    return;
  }

  let total = 0;
  dom.wishlistItems.innerHTML = state.wishlist
    .map((id) => {
      const game = GAMES.find((g) => g.id === id);
      if (!game) return '';
      total += game.price;
      return `
        <div class="wishlist-item">
          <div>
            <h4>${game.title}</h4>
            <span>$${game.price.toFixed(2)} · ${game.platforms.join(', ')}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-remove-fav="${game.id}" type="button">Quitar</button>
        </div>
      `;
    })
    .join('');

  dom.wishlistTotal.textContent = `$${total.toFixed(2)}`;
}

function openGameModal(id) {
  const game = GAMES.find((g) => g.id === id);
  if (!game) return;
  const fav = isInWishlist(game.id);

  dom.modalBody.innerHTML = `
    <div class="modal-cover">${renderCoverMarkup(game)}</div>
    <div class="modal-content">
      <div class="hero-badges">
        <span class="pill pill-score">${game.rating} / 100</span>
        <span class="pill pill-platform">${game.genre}</span>
        <span class="pill">${game.year}</span>
      </div>
      <h2 id="modalTitle">${game.title}</h2>
      <p class="card-studio">Desarrollado por ${game.studio}</p>
      <p>${game.synopsis}</p>

      <div class="modal-specs">
        <div class="spec-item">
          <span>Plataformas</span>
          <strong>${game.platforms.join(' · ')}</strong>
        </div>
        <div class="spec-item">
          <span>Duración estimada</span>
          <strong>${game.duration}</strong>
        </div>
        <div class="spec-item">
          <span>Modos</span>
          <strong>${game.players}</strong>
        </div>
        <div class="spec-item">
          <span>Motor gráfico</span>
          <strong>${game.engine}</strong>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.8rem; align-items:center; justify-content:space-between;">
        <span class="card-price" style="font-size:1.4rem;">$${game.price.toFixed(2)}</span>
        <button class="btn ${fav ? 'btn-secondary' : 'btn-primary'}" id="modalFavBtn" type="button">
          ${fav ? '♥ Quitar de Favoritos' : '+ Añadir a Favoritos'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('modalFavBtn').addEventListener('click', () => {
    toggleWishlist(game.id);
    openGameModal(game.id);
  });

  dom.gameModal.classList.remove('hidden');
}

function closeGameModal() {
  dom.gameModal.classList.add('hidden');
}

/* Eventos de filtros, búsqueda, modales y navegación */
document.querySelectorAll('.filter-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.genre = btn.dataset.genre;
    renderGames();
  });
});

document.querySelectorAll('.platform-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.platform-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.platform = btn.dataset.platform;
    renderGames();
  });
});

dom.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderGames();
});

dom.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderGames();
});

dom.resetFiltersBtn.addEventListener('click', () => {
  state.genre = 'Todos';
  state.platform = 'Todas';
  state.search = '';
  state.sort = 'featured';
  dom.searchInput.value = '';
  dom.sortSelect.value = 'featured';
  document.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('active', b.dataset.genre === 'Todos'));
  document.querySelectorAll('.platform-chip').forEach((b) => b.classList.toggle('active', b.dataset.platform === 'Todas'));
  renderGames();
});

dom.gamesGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    toggleWishlist(favBtn.dataset.fav);
    return;
  }
  const openEl = e.target.closest('[data-open]');
  if (openEl) {
    openGameModal(openEl.dataset.open);
  }
});

dom.releasesList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-remind]');
  if (!btn) return;
  const title = btn.dataset.remind;
  if (state.reminders.includes(title)) {
    state.reminders = state.reminders.filter((t) => t !== title);
    showToast(`Recordatorio desactivado para ${title}`);
  } else {
    state.reminders.push(title);
    showToast(`Te avisaremos en el lanzamiento de ${title}`);
  }
  localStorage.setItem('nexus_reminders', JSON.stringify(state.reminders));
  renderReleases();
});

dom.wishlistToggleBtn.addEventListener('click', () => dom.wishlistDrawer.classList.remove('hidden'));
dom.closeWishlistBtn.addEventListener('click', () => dom.wishlistDrawer.classList.add('hidden'));
dom.wishlistDrawer.addEventListener('click', (e) => {
  if (e.target === dom.wishlistDrawer) dom.wishlistDrawer.classList.add('hidden');
});

dom.wishlistItems.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-remove-fav]');
  if (btn) toggleWishlist(btn.dataset.removeFav);
});

dom.clearWishlistBtn.addEventListener('click', () => {
  state.wishlist = [];
  localStorage.setItem('nexus_wishlist', '[]');
  renderGames();
  renderWishlist();
  syncHeroWishlistBtn();
  showToast('Lista de deseos vaciada');
});

dom.closeModalBtn.addEventListener('click', closeGameModal);
dom.gameModal.addEventListener('click', (e) => {
  if (e.target === dom.gameModal) closeGameModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeGameModal();
    dom.wishlistDrawer.classList.add('hidden');
  }
});

dom.heroDetailBtn.addEventListener('click', () => openGameModal('eclipse-protocol'));
dom.heroWishlistBtn.addEventListener('click', () => toggleWishlist('eclipse-protocol'));

dom.mobileMenuBtn.addEventListener('click', () => {
  const isOpen = dom.mobileMenu.classList.toggle('open');
  dom.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});
dom.mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => dom.mobileMenu.classList.remove('open'));
});

/* =====================================================================
 * MINIJUEGO HTML5: NEON DODGER
 * ===================================================================== */
const canvas = document.getElementById('arcadeCanvas');
const ctx = canvas.getContext('2d');
const arcadeOverlay = document.getElementById('arcadeOverlay');
const arcadeOverlayTitle = document.getElementById('arcadeOverlayTitle');
const arcadeOverlaySub = document.getElementById('arcadeOverlaySub');
const scoreEl = document.getElementById('arcadeScore');
const bestEl = document.getElementById('arcadeBest');
const levelEl = document.getElementById('arcadeLevel');
const startArcadeBtn = document.getElementById('startArcadeBtn');
const moveLeftBtn = document.getElementById('moveLeftBtn');
const moveRightBtn = document.getElementById('moveRightBtn');

const arcade = {
  running: false,
  score: 0,
  best: Number(localStorage.getItem('nexus_arcade_best') || 0),
  level: 1,
  player: { x: 220, y: 298, w: 42, h: 16, speed: 6 },
  keys: { left: false, right: false },
  items: [],
  particles: [],
  spawnTimer: 0,
  frameId: null
};

bestEl.textContent = String(arcade.best);

function spawnArcadeItem() {
  const isEnergy = Math.random() < 0.28;
  arcade.items.push({
    x: 16 + Math.random() * (canvas.width - 32),
    y: -18,
    r: isEnergy ? 9 : 11 + Math.random() * 6,
    speed: 2.4 + arcade.level * 0.45 + Math.random() * 1.2,
    type: isEnergy ? 'energy' : 'hazard'
  });
}

function createBurst(x, y, color) {
  for (let i = 0; i < 10; i++) {
    arcade.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 4.5,
      vy: (Math.random() - 0.5) * 4.5,
      life: 24,
      color
    });
  }
}

function startArcade() {
  cancelAnimationFrame(arcade.frameId);
  arcade.running = true;
  arcade.score = 0;
  arcade.level = 1;
  arcade.items = [];
  arcade.particles = [];
  arcade.player.x = canvas.width / 2 - arcade.player.w / 2;
  arcade.spawnTimer = 0;
  scoreEl.textContent = '0';
  levelEl.textContent = '1';
  arcadeOverlay.classList.add('hidden');
  startArcadeBtn.textContent = 'Reiniciar';
  arcadeLoop();
}

function endArcade() {
  arcade.running = false;
  cancelAnimationFrame(arcade.frameId);
  if (arcade.score > arcade.best) {
    arcade.best = arcade.score;
    localStorage.setItem('nexus_arcade_best', String(arcade.best));
    bestEl.textContent = String(arcade.best);
  }
  arcadeOverlayTitle.textContent = 'GAME OVER';
  arcadeOverlaySub.textContent = `Puntuación final: ${arcade.score} · Pulsa "Reiniciar"`;
  arcadeOverlay.classList.remove('hidden');
}

function arcadeLoop() {
  if (!arcade.running) return;

  // Fondo con rejilla sutil
  ctx.fillStyle = '#060811';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Movimiento del jugador
  if (arcade.keys.left) arcade.player.x -= arcade.player.speed;
  if (arcade.keys.right) arcade.player.x += arcade.player.speed;
  arcade.player.x = Math.max(8, Math.min(canvas.width - arcade.player.w - 8, arcade.player.x));

  // Dibujar nave del jugador
  const p = arcade.player;
  ctx.fillStyle = '#00e5ff';
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(p.x + p.w / 2, p.y - 6);
  ctx.lineTo(p.x + p.w, p.y + p.h);
  ctx.lineTo(p.x, p.y + p.h);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  // Generación de objetos
  arcade.spawnTimer++;
  const spawnInterval = Math.max(16, 38 - arcade.level * 3);
  if (arcade.spawnTimer >= spawnInterval) {
    spawnArcadeItem();
    arcade.spawnTimer = 0;
  }

  // Actualizar y dibujar ítems
  for (let i = arcade.items.length - 1; i >= 0; i--) {
    const item = arcade.items[i];
    item.y += item.speed;

    ctx.beginPath();
    ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
    if (item.type === 'energy') {
      ctx.fillStyle = '#2ee59d';
      ctx.shadowColor = '#2ee59d';
    } else {
      ctx.fillStyle = '#ff2e93';
      ctx.shadowColor = '#ff2e93';
    }
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Colisión simple AABB vs círculo
    const hitX = item.x + item.r > p.x + 4 && item.x - item.r < p.x + p.w - 4;
    const hitY = item.y + item.r > p.y && item.y - item.r < p.y + p.h;
    if (hitX && hitY) {
      if (item.type === 'energy') {
        arcade.score += 25;
        createBurst(item.x, item.y, '#2ee59d');
        arcade.items.splice(i, 1);
      } else {
        createBurst(p.x + p.w / 2, p.y, '#ff2e93');
        endArcade();
        return;
      }
    } else if (item.y - item.r > canvas.height) {
      if (item.type === 'hazard') arcade.score += 2;
      arcade.items.splice(i, 1);
    }
  }

  // Partículas
  for (let i = arcade.particles.length - 1; i >= 0; i--) {
    const pt = arcade.particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.life / 24);
    ctx.fillRect(pt.x, pt.y, 3, 3);
    ctx.globalAlpha = 1;
    if (pt.life <= 0) arcade.particles.splice(i, 1);
  }

  arcade.level = 1 + Math.floor(arcade.score / 120);
  scoreEl.textContent = String(arcade.score);
  levelEl.textContent = String(arcade.level);

  arcade.frameId = requestAnimationFrame(arcadeLoop);
}

startArcadeBtn.addEventListener('click', startArcade);

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') arcade.keys.left = true;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') arcade.keys.right = true;
});

document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') arcade.keys.left = false;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') arcade.keys.right = false;
});

function bindHoldControl(btn, dir) {
  const on = () => { arcade.keys[dir] = true; };
  const off = () => { arcade.keys[dir] = false; };
  btn.addEventListener('mousedown', on);
  btn.addEventListener('mouseup', off);
  btn.addEventListener('mouseleave', off);
  btn.addEventListener('touchstart', (e) => { e.preventDefault(); on(); });
  btn.addEventListener('touchend', off);
}

bindHoldControl(moveLeftBtn, 'left');
bindHoldControl(moveRightBtn, 'right');

/* Inicialización */
renderGames();
renderNews();
renderReleases();
renderWishlist();
syncHeroWishlistBtn();
