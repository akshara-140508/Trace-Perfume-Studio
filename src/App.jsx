import { useEffect, useState } from 'react';
import './App.css';

const scentOptions = {
  Top: [
    'Bergamot', 'Lemon', 'Orange', 'Grapefruit', 'Mandarin',
    'Lime', 'Apple', 'Pear', 'Peach', 'Raspberry',
    'Blackcurrant', 'Strawberry', 'Mint', 'Pink Pepper',
    'Lavender', 'Eucalyptus'
  ],
  Middle: [
    'Rose', 'Jasmine', 'Lavender', 'Violet', 'Peony',
    'Iris', 'Orchid', 'Ylang-Ylang', 'Geranium',
    'Magnolia', 'Green Tea', 'Freesia', 'Orange Blossom',
    'Cinnamon', 'Cardamom', 'Lily'
  ],
  Base: [
    'Vanilla', 'Sandalwood', 'Musk', 'Amber', 'Cedarwood',
    'Patchouli', 'Vetiver', 'Oud', 'Tonka Bean',
    'White Musk', 'Oakmoss', 'Leather', 'Cashmere Wood',
    'Benzoin', 'Labdanum'
  ]
};

const families = [
  'Floral', 'Fruity', 'Woody', 'Aquatic', 'Fresh', 'Citrus',
  'Oriental / Amber', 'Gourmand', 'Spicy', 'Green', 'Musky', 'Aromatic'
];

const bottleColors = [
  { name: 'Champagne', color: '#D9BD91' },
  { name: 'Dusty Rose', color: '#D9A0A0' },
  { name: 'Sage Green', color: '#A4B2A0' },
  { name: 'Lavender', color: '#AAA0C5' },
  { name: 'Ocean Blue', color: '#789BAF' },
  { name: 'Amber', color: '#B77A42' },
  { name: 'Peach', color: '#E8B99D' },
  { name: 'Mint', color: '#A9CFC1' },
  { name: 'Charcoal', color: '#55565A' },
  { name: 'Ivory', color: '#E8E0CE' }
];

const CAP_FINISHES = [
  'brushed-brass', 'travertine', 'ash-wood',
  'smoked-glass', 'matte-stone'
];

const GLASS_FINISHES = [
  'clear-heavy', 'frosted-mist', 'ribbed-tint', 'satin-veil'
];

const CAP_COLOR_OPTIONS = [
  { id: 'brushed-brass', label: 'Brushed Brass', swatch: '#C9A86A' },
  { id: 'travertine', label: 'Travertine Stone', swatch: '#DFD3BE' },
  { id: 'ash-wood', label: 'Ash Wood', swatch: '#B89672' },
  { id: 'smoked-glass', label: 'Smoked Glass', swatch: '#72656A' },
  { id: 'matte-stone', label: 'Matte Stone', swatch: '#B6AEA4' }
];

const GLASS_FINISH_OPTIONS = [
  { id: 'clear-heavy', label: 'Clear Heavy' },
  { id: 'frosted-mist', label: 'Frosted Mist' },
  { id: 'ribbed-tint', label: 'Ribbed Tint' },
  { id: 'satin-veil', label: 'Satin Veil' }
];

const FAMILY_ACCORDS = {
  Floral: { freshness: 68, depth: 62, longevity: 70 },
  Fruity: { freshness: 84, depth: 46, longevity: 54 },
  Woody: { freshness: 44, depth: 88, longevity: 86 },
  Aquatic: { freshness: 92, depth: 48, longevity: 58 },
  Fresh: { freshness: 94, depth: 42, longevity: 52 },
  Citrus: { freshness: 96, depth: 38, longevity: 48 },
  'Oriental / Amber': { freshness: 34, depth: 92, longevity: 94 },
  Gourmand: { freshness: 38, depth: 86, longevity: 88 },
  Spicy: { freshness: 52, depth: 84, longevity: 82 },
  Green: { freshness: 86, depth: 56, longevity: 62 },
  Musky: { freshness: 58, depth: 78, longevity: 84 },
  Aromatic: { freshness: 76, depth: 68, longevity: 70 }
};

const INTENSITY_LONGEVITY_DELTA = {
  Light: -12,
  Moderate: 0,
  Strong: 12
};

function clampPercent(value) {
  return Math.max(15, Math.min(100, Math.round(value)));
}

function getAccordMetrics(family, intensity) {
  const base = FAMILY_ACCORDS[family] || {
    freshness: 65,
    depth: 65,
    longevity: 70
  };
  const delta = INTENSITY_LONGEVITY_DELTA[intensity] || 0;

  return [
    { label: 'Freshness', value: clampPercent(base.freshness - delta * 0.35) },
    { label: 'Depth', value: clampPercent(base.depth + delta * 0.5) },
    { label: 'Longevity', value: clampPercent(base.longevity + delta) }
  ];
}

function createOriginalBottle(style, seedSource = Date.now()) {
  const randomPart = Math.floor(Math.random() * 9000 + 1000);

  const numericSeed = typeof seedSource === 'number'
    ? seedSource
    : String(seedSource).split('').reduce(
        (acc, ch) => acc + ch.charCodeAt(0), 0
      );

  const styleMap = {
    Classic: 'flacon',
    Modern: 'monolith',
    Rounded: 'amphora',
    Slim: 'cylinder',
    Wide: 'apothecary',
    Crystal: 'prism'
  };

  const silhouette = styleMap[style] || 'flacon';

  const capFinish =
    CAP_FINISHES[(numericSeed + randomPart) % CAP_FINISHES.length];

  const glassFinish =
    GLASS_FINISHES[(numericSeed * 3 + randomPart) % GLASS_FINISHES.length];

  const serial = `TRC-${String(numericSeed).slice(-4)}-${randomPart}`;

  return {
    serial,
    editionCode: `NO. ${String(((numericSeed + randomPart) % 99) + 1).padStart(2, '0')}`,
    silhouette,
    capFinish,
    glassFinish
  };
}

function normalizeBottleMeta(meta, style, seedSource = Date.now()) {
  const fallback = createOriginalBottle(style, seedSource);
  return {
    serial: meta?.serial || fallback.serial,
    editionCode: meta?.editionCode || fallback.editionCode,
    silhouette: meta?.silhouette || fallback.silhouette,
    capFinish: meta?.capFinish || fallback.capFinish,
    glassFinish: meta?.glassFinish || fallback.glassFinish
  };
}

function regenerateBottleMeta(style, currentMeta) {
  const fresh = createOriginalBottle(style, Date.now());
  return {
    ...fresh,
    capFinish: currentMeta?.capFinish || fresh.capFinish,
    glassFinish: currentMeta?.glassFinish || fresh.glassFinish
  };
}

function getColorName(hex) {
  const match = bottleColors.find(
    item => item.color.toUpperCase() === hex.toUpperCase()
  );

  return match ? match.name : 'Custom Colour';
}

function getData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function PerfumeBottle({ name, color, style, bottleMeta, notesKey }) {
  const [dropKey, setDropKey] = useState(0);
  const [isPouring, setIsPouring] = useState(false);

  const meta = normalizeBottleMeta(bottleMeta, style, 'preview');

  useEffect(() => {
    setDropKey(prev => prev + 1);
    setIsPouring(true);

    const timer = setTimeout(() => {
      setIsPouring(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [color, style, notesKey]);

  return (
    <div
      className={`perfume-bottle ${(style || 'Classic').toLowerCase()} silhouette-${meta.silhouette} cap-${meta.capFinish} glass-${meta.glassFinish}`}
      style={{ '--bottle-color': color || '#D9BD91' }}
    >
      <div className="bottle-cap"></div>
      <div className="bottle-neck"></div>

      <div className="bottle-body">
        {isPouring && (
          <div className="pour-effect" key={dropKey}>
            <span className="liquid-drop"></span>
            <span className="liquid-ripple"></span>
            <span className="liquid-fill-wave"></span>
          </div>
        )}

        <span className="bottle-brand">Trace</span>
        <strong>{name || 'YOUR SCENT'}</strong>
        <small>EAU DE PARFUM</small>
        <em className="bottle-serial">{meta.serial}</em>
      </div>
    </div>
  );
}

function TraceLogo() {
  return (
    <div className="trace-logo">
      <span className="trace-symbol">
        <span>T</span>
      </span>
      <span className="trace-word">
        Trace<span>.</span>
      </span>
    </div>
  );
}

const starterCreations = [
  {
    id: 1001,
    name: 'Velvet Solitude',
    description: 'Soft morning bergamot and blooming rose settling into warm, creamy vanilla—quiet, luminous, and comforting.',
    family: 'Floral',
    top: 'Bergamot',
    middle: 'Rose',
    base: 'Vanilla',
    color: '#D9A0A0',
    bottle: 'Classic',
    intensity: 'Moderate',
    originalBottle: {
      serial: 'TRC-2026-4189',
      editionCode: 'NO. 04',
      silhouette: 'flacon',
      capFinish: 'brushed-brass',
      glassFinish: 'frosted-mist'
    },
    createdAt: new Date().toLocaleDateString()
  },
  {
    id: 1002,
    name: 'Cedar Mist',
    description: 'Crisp mint and green tea resting on warm sandalwood.',
    family: 'Woody',
    top: 'Mint',
    middle: 'Green Tea',
    base: 'Sandalwood',
    color: '#A4B2A0',
    bottle: 'Modern',
    intensity: 'Light',
    originalBottle: {
      serial: 'TRC-1002-7394',
      editionCode: 'NO. 02',
      silhouette: 'monolith',
      capFinish: 'ash-wood',
      glassFinish: 'frosted-mist'
    },
    createdAt: new Date().toLocaleDateString()
  }
];

function App() {
  const [users, setUsers] = useState(() => getData('trace_users', []));
  const [currentUser, setCurrentUser] = useState(
    () => getData('trace_session', null)
  );

  const [page, setPage] = useState('dashboard');
  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedSerial, setCopiedSerial] = useState(false);

  const [creations, setCreations] = useState([]);
  const [loadedForUser, setLoadedForUser] = useState(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const [editingId, setEditingId] = useState(null);
  const [showDelete, setShowDelete] = useState(null);

  const [auth, setAuth] = useState({
    name: '',
    email: '',
    password: ''
  });

  const emptyForm = {
    name: '',
    description: '',
    family: 'Floral',
    top: 'Bergamot',
    middle: 'Rose',
    base: 'Vanilla',
    color: '#D9BD91',
    bottle: 'Classic',
    intensity: 'Moderate'
  };

  const [form, setForm] = useState(emptyForm);

  const [draftBottleMeta, setDraftBottleMeta] = useState(
    () => createOriginalBottle('Classic')
  );

  useEffect(() => {
    localStorage.setItem('trace_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('trace_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('trace_session');
    }
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
      setCreations([]);
      setLoadedForUser(null);
      return;
    }

    const storageKey = 'trace_creations_' + currentUser.email;
    const savedCreations = getData(storageKey, null);
    const sourceList = savedCreations === null ? starterCreations : savedCreations;

    const normalized = Array.isArray(sourceList)
      ? sourceList.map(item => ({
          ...item,
          originalBottle: normalizeBottleMeta(item.originalBottle, item.bottle, item.id)
        }))
      : [];

    setCreations(normalized);
    setLoadedForUser(currentUser.email);
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    if (loadedForUser !== currentUser.email) return;

    localStorage.setItem(
      'trace_creations_' + currentUser.email,
      JSON.stringify(creations)
    );
  }, [creations, currentUser, loadedForUser]);

  function handleAuth(e) {
    e.preventDefault();
    setAuthError('');

    const email = auth.email.trim().toLowerCase();
    const password = auth.password;

    const savedUsers = getData('trace_users', []);
    const userList = Array.isArray(savedUsers) ? savedUsers : [];

    if (authMode === 'register') {
      const name = auth.name.trim();

      if (!name || !email || password.length < 6) {
        setAuthError('Please enter your name, email, and a password of at least 6 characters.');
        return;
      }

      const exists = userList.some(
        user => user.email?.trim().toLowerCase() === email
      );

      if (exists) {
        setAuthError('An account with this email already exists.');
        return;
      }

      const newUser = { name, email, password };
      const updatedUsers = [...userList, newUser];

      localStorage.setItem('trace_users', JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      setCurrentUser(newUser);
      setPage('dashboard');
    } else {
      const matchedUser = userList.find(
        user =>
          user.email?.trim().toLowerCase() === email &&
          user.password === password
      );

      if (!matchedUser) {
        setAuthError('Invalid email or password. Please check your details.');
        return;
      }

      setUsers(userList);
      setCurrentUser(matchedUser);
      setPage('dashboard');
    }

    setAuth({ name: '', email: '', password: '' });
  }

  function logout() {
    setCurrentUser(null);
    setPage('dashboard');
    setCreations([]);
    setSearch('');
    setFilter('All');
    setAuthError('');
  }

  function startNew() {
    setEditingId(null);
    setFormError('');
    setCopiedSerial(false);
    setForm(emptyForm);
    setDraftBottleMeta(createOriginalBottle(emptyForm.bottle));
    setPage('studio');
  }

  function editCreation(item) {
    setEditingId(item.id);
    setFormError('');
    setCopiedSerial(false);

    setForm({
      name: item.name,
      description: item.description,
      family: item.family,
      top: item.top,
      middle: item.middle,
      base: item.base,
      color: item.color,
      bottle: item.bottle,
      intensity: item.intensity
    });

    setDraftBottleMeta(
      normalizeBottleMeta(item.originalBottle, item.bottle, item.id)
    );

    setPage('studio');
  }

  function duplicateCreation(item) {
    const id = Date.now();
    const clonedMeta = regenerateBottleMeta(item.bottle, item.originalBottle);
    const cloned = {
      ...item,
      id,
      name: `${item.name} Copy`,
      originalBottle: clonedMeta,
      createdAt: new Date().toLocaleDateString()
    };

    delete cloned.updatedAt;
    setCreations(old => [cloned, ...old]);
  }

  function handleCopySerial() {
    const payload = `${draftBottleMeta.serial} · ${draftBottleMeta.editionCode}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    setCopiedSerial(true);
    setTimeout(() => setCopiedSerial(false), 1600);
  }

  function updateForm(key, value) {
    if (formError) setFormError('');
    setForm(old => ({ ...old, [key]: value }));

    if (key === 'bottle' && !editingId) {
      setDraftBottleMeta(prev => ({
        ...prev,
        silhouette: createOriginalBottle(value).silhouette
      }));
    }
  }

  function saveCreation(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      setFormError('Please enter a fragrance name before saving.');
      return;
    }

    const finalMeta = normalizeBottleMeta(
      draftBottleMeta,
      form.bottle,
      editingId || Date.now()
    );

    if (editingId) {
      setCreations(old =>
        old.map(item =>
          item.id === editingId
            ? {
                ...form,
                name: form.name.trim(),
                id: editingId,
                originalBottle: finalMeta,
                updatedAt: new Date().toLocaleDateString()
              }
            : item
        )
      );
    } else {
      const id = Date.now();
      const newCreation = {
        ...form,
        name: form.name.trim(),
        id,
        originalBottle: normalizeBottleMeta(draftBottleMeta, form.bottle, id),
        createdAt: new Date().toLocaleDateString()
      };

      setCreations(old => [newCreation, ...old]);
    }

    setFormError('');
    setPage('dashboard');
    setEditingId(null);
    setForm(emptyForm);
    setDraftBottleMeta(createOriginalBottle(emptyForm.bottle));
  }

  function deleteCreation(id) {
    setCreations(old => old.filter(item => item.id !== id));
    setShowDelete(null);
  }

  const filteredCreations = creations.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.family.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === 'All' || item.family === filter;

    return matchesSearch && matchesFilter;
  });

  const accords = getAccordMetrics(form.family, form.intensity);

  if (!currentUser) {
    return (
      <div className="auth-page">
        <div className="auth-image">
          <div className="auth-image-text">
            <span>TRACE ATELIER</span>
            <h1>Every scent<br />tells a story.</h1>
            <p>Original Trace vessels crafted around your notes.</p>
          </div>
        </div>

        <div className="auth-panel">
          <TraceLogo />
          <div className="auth-content">
            <p className="eyebrow">TRACE FRAGRANCE STUDIO</p>

            <h2>
              {authMode === 'login'
                ? 'Welcome back.'
                : 'Create your account.'}
            </h2>

            <p className="muted">
              {authMode === 'login'
                ? 'Sign in to manage your Trace editions.'
                : 'Join Trace and launch your own signature bottles.'}
            </p>

            {authError && (
              <div className="inline-error" role="alert">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuth}>
              {authMode === 'register' && (
                <label>
                  Full name
                  <input
                    type="text"
                    placeholder="Your name"
                    value={auth.name}
                    onChange={e => {
                      setAuthError('');
                      setAuth({ ...auth, name: e.target.value });
                    }}
                    required
                  />
                </label>
              )}

              <label>
                Email address
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={auth.email}
                  onChange={e => {
                    setAuthError('');
                    setAuth({ ...auth, email: e.target.value });
                  }}
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  placeholder="Minimum 6 characters"
                  value={auth.password}
                  onChange={e => {
                    setAuthError('');
                    setAuth({ ...auth, password: e.target.value });
                  }}
                  minLength={6}
                  required
                />
              </label>

              <button className="primary-btn full-btn">
                {authMode === 'login' ? 'Sign in' : 'Create account'} &rarr;
              </button>
            </form>

            <p className="auth-switch">
              {authMode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  setAuthMode(authMode === 'login' ? 'register' : 'login');
                }}
              >
                {authMode === 'login' ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </div>

          <p className="auth-footer">TRACE STUDIO &copy; 2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <TraceLogo />
        <p className="side-label">WORKSPACE</p>

        <button
          className={page === 'dashboard' ? 'nav-link active' : 'nav-link'}
          onClick={() => setPage('dashboard')}
        >
          <span>⌂</span> Overview
        </button>

        <button className="nav-link" onClick={startNew}>
          <span>＋</span> Create fragrance
        </button>

        <button
          className="nav-link"
          onClick={() => setPage('dashboard')}
        >
          <span>◇</span> My collection
        </button>

        <div className="sidebar-bottom">
          <div className="user-info">
            <div className="avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{currentUser.name}</strong>
              <small>Trace member</small>
            </div>
          </div>

          <button className="logout-btn" onClick={logout}>
            Sign out ↗
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>TRACE PERFUME STUDIO</span>
          <span className="topbar-user">
            Welcome, {currentUser.name.split(' ')[0]}
          </span>
        </header>

        {page === 'dashboard' && (
          <section className="dashboard">
            <div className="dashboard-hero">
              <div className="dashboard-hero-content">
                <p className="eyebrow">TRACE ARCHIVE</p>
                <h1>Your fragrance<br />collection.</h1>
                <p className="muted">
                  Every creation carries an original Trace bottle ID.
                </p>
                <button className="primary-btn" onClick={startNew}>
                  + Create fragrance
                </button>
              </div>
            </div>

            <div className="stats">
              <div className="stat-card">
                <span>TOTAL CREATIONS</span>
                <strong>{creations.length}</strong>
                <small>Original Trace bottles</small>
              </div>

              <div className="stat-card">
                <span>FRAGRANCE FAMILIES</span>
                <strong>
                  {new Set(creations.map(item => item.family)).size}
                </strong>
                <small>Different scent profiles</small>
              </div>

              <div className="stat-card">
                <span>LATEST HEART NOTE</span>
                <strong className="stat-note">
                  {creations.length ? creations[0].middle : '—'}
                </strong>
                <small>From your latest creation</small>
              </div>
            </div>

            <div className="collection-heading">
              <div>
                <h2>My creations</h2>
                <p className="muted">
                  Explore and manage your Trace editions.
                </p>
              </div>

              <span>{creations.length} fragrances</span>
            </div>

            <div className="search-row">
              <input
                className="search-input"
                placeholder="Search your fragrances..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option value="All">All families</option>
                {families.map(family => (
                  <option key={family}>{family}</option>
                ))}
              </select>
            </div>

            {filteredCreations.length > 0 ? (
              <div className="fragrance-grid">
                {filteredCreations.map(item => (
                  <div className="fragrance-card" key={item.id}>
                    <div
                      className="card-preview"
                      style={{
                        background: (item.color || '#D9BD91') + '25'
                      }}
                    >
                      <PerfumeBottle
                        name={item.name}
                        color={item.color}
                        style={item.bottle}
                        bottleMeta={item.originalBottle}
                        notesKey={`${item.top}-${item.middle}-${item.base}`}
                      />
                    </div>

                    <div className="card-details">
                      <span className="family-tag">{item.family}</span>
                      <h3>{item.name}</h3>

                      <p>
                        {item.top} · {item.middle} · {item.base}
                      </p>

                      <p>
                        {item.originalBottle?.serial} · {item.originalBottle?.editionCode}
                      </p>

                      <div className="card-actions">
                        <button onClick={() => editCreation(item)}>
                          Edit
                        </button>

                        <button onClick={() => duplicateCreation(item)}>
                          Clone
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => setShowDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">◇</div>

                <h3>
                  {creations.length
                    ? 'No fragrances found.'
                    : 'Your collection is waiting.'}
                </h3>

                <p className="muted">
                  {creations.length
                    ? 'Try changing your search or filter.'
                    : 'Create your first Trace perfume to mint an original bottle.'}
                </p>

                {creations.length === 0 && (
                  <button className="primary-btn" onClick={startNew}>
                    Create your first fragrance
                  </button>
                )}
              </div>
            )}
          </section>
        )}

        {page === 'studio' && (
          <section className="studio-page">
            <button
              className="back-btn"
              onClick={() => setPage('dashboard')}
            >
              &larr; Back to collection
            </button>

            <div className="studio-heading">
              <p className="eyebrow">TRACE CREATION PROCESS</p>

              <h1>
                {editingId
                  ? 'Edit your fragrance.'
                  : 'Create your signature scent.'}
              </h1>

              <p className="muted">
                Combine notes and assign an original Trace vessel.
              </p>
            </div>

            {formError && (
              <div className="inline-error" role="alert">
                {formError}
              </div>
            )}

            <form onSubmit={saveCreation} className="studio-layout">
              <div className="editor">
                <div className="form-section">
                  <span className="section-number">01 / DETAILS</span>
                  <h2>Give it a name.</h2>

                  <label>
                    Fragrance name
                    <input
                      value={form.name}
                      onChange={e => updateForm('name', e.target.value)}
                      placeholder="e.g. Velvet Solitude"
                      required
                    />
                  </label>

                  <label>
                    Description
                    <textarea
                      value={form.description}
                      onChange={e =>
                        updateForm('description', e.target.value)
                      }
                      placeholder="Describe the feeling of your fragrance..."
                      rows="3"
                    />
                  </label>

                  <label>
                    Fragrance family
                    <select
                      value={form.family}
                      onChange={e => updateForm('family', e.target.value)}
                    >
                      {families.map(family => (
                        <option key={family}>{family}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="form-section">
                  <span className="section-number">02 / SCENT PROFILE</span>
                  <h2>Choose your notes.</h2>

                  {['Top', 'Middle', 'Base'].map((type, index) => (
                    <div className="note-field" key={type}>
                      <div className="note-heading">
                        <strong>{type} notes</strong>
                        <span>
                          {[
                            'First impression',
                            'Heart of the scent',
                            'Lasting impression'
                          ][index]}
                        </span>
                      </div>

                      <select
                        value={form[type.toLowerCase()]}
                        onChange={e =>
                          updateForm(type.toLowerCase(), e.target.value)
                        }
                      >
                        {scentOptions[type].map(note => (
                          <option key={note}>{note}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="form-section">
                  <span className="section-number">03 / BOTTLE DESIGN</span>
                  <h2>Make it yours.</h2>

                  <label>Bottle style</label>

                  <div className="bottle-options">
                    {[
                      'Classic', 'Modern', 'Rounded',
                      'Slim', 'Wide', 'Crystal'
                    ].map(style => (
                      <button
                        type="button"
                        key={style}
                        className={
                          form.bottle === style
                            ? 'option-btn selected'
                            : 'option-btn'
                        }
                        onClick={() => updateForm('bottle', style)}
                      >
                        {style}
                      </button>
                    ))}
                  </div>

                  <label>Choose bottle colour</label>

                  <div className="color-picker-container">
                    <div className="gradient-picker">
                      <input
                        type="color"
                        className="full-color-picker"
                        value={
                          /^#[0-9A-Fa-f]{6}$/.test(form.color)
                            ? form.color
                            : '#D9BD91'
                        }
                        onChange={e =>
                          updateForm('color', e.target.value.toUpperCase())
                        }
                        aria-label="Choose any bottle colour"
                      />
                    </div>

                    <div className="color-input-row">
                      <div
                        className="selected-color-preview"
                        style={{
                          background: /^#[0-9A-Fa-f]{6}$/.test(form.color)
                            ? form.color
                            : '#D9BD91'
                        }}
                      />

                      <div className="color-code-field">
                        <span>HEX CODE</span>

                        <input
                          type="text"
                          value={form.color}
                          placeholder="#D9BD91"
                          maxLength={7}
                          onChange={e =>
                            updateForm('color', e.target.value)
                          }
                          onBlur={() => {
                            let value = form.color.trim();

                            if (!value.startsWith('#')) {
                              value = '#' + value;
                            }

                            updateForm(
                              'color',
                              /^#[0-9A-Fa-f]{6}$/.test(value)
                                ? value.toUpperCase()
                                : '#D9BD91'
                            );
                          }}
                        />
                      </div>
                    </div>

                    <div className="selected-color-name">
                      <span>Selected colour</span>

                      <strong>
                        {/^#[0-9A-Fa-f]{6}$/.test(form.color)
                          ? getColorName(form.color)
                          : 'Enter a valid HEX code'}
                      </strong>
                    </div>

                    <div className="preset-colors">
                      <span>Popular colours</span>

                      <div className="color-options">
                        {bottleColors.map(item => (
                          <button
                            type="button"
                            key={item.name}
                            title={item.name}
                            aria-label={item.name}
                            className={
                              form.color.toUpperCase() === item.color.toUpperCase()
                                ? 'color-choice chosen'
                                : 'color-choice'
                            }
                            style={{ background: item.color }}
                            onClick={() => updateForm('color', item.color)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pairing-box">
                    <div className="pairing-header">
                      <span>EDITION &amp; SERIAL</span>
                      <div className="pairing-actions">
                        <button
                          type="button"
                          className="mini-btn"
                          onClick={handleCopySerial}
                        >
                          {copiedSerial ? '✓ Copied' : 'Copy ID'}
                        </button>
                        <button
                          type="button"
                          className="mini-btn"
                          onClick={() =>
                            setDraftBottleMeta(prev =>
                              regenerateBottleMeta(form.bottle, prev)
                            )
                          }
                        >
                          ↻ New serial
                        </button>
                      </div>
                    </div>

                    <div className="pairing-grid">
                      <label>
                        Serial number
                        <input
                          type="text"
                          value={draftBottleMeta.serial}
                          onChange={e =>
                            setDraftBottleMeta(prev => ({
                              ...prev,
                              serial: e.target.value.toUpperCase()
                            }))
                          }
                        />
                      </label>

                      <label>
                        Edition code
                        <input
                          type="text"
                          value={draftBottleMeta.editionCode}
                          onChange={e =>
                            setDraftBottleMeta(prev => ({
                              ...prev,
                              editionCode: e.target.value.toUpperCase()
                            }))
                          }
                        />
                      </label>
                    </div>

                    <label>
                      Glass finish
                      <select
                        value={draftBottleMeta.glassFinish}
                        onChange={e =>
                          setDraftBottleMeta(prev => ({
                            ...prev,
                            glassFinish: e.target.value
                          }))
                        }
                      >
                        {GLASS_FINISH_OPTIONS.map(g => (
                          <option key={g.id} value={g.id}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="cap-color-row">
                      <span>Cap colour &amp; finish</span>
                      <div className="cap-swatches">
                        {CAP_COLOR_OPTIONS.map(cap => (
                          <button
                            type="button"
                            key={cap.id}
                            className={
                              draftBottleMeta.capFinish === cap.id
                                ? 'cap-swatch-btn active'
                                : 'cap-swatch-btn'
                            }
                            onClick={() =>
                              setDraftBottleMeta(prev => ({
                                ...prev,
                                capFinish: cap.id
                              }))
                            }
                          >
                            <span
                              className="cap-dot"
                              style={{ background: cap.swatch }}
                            />
                            {cap.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <label>Fragrance intensity</label>

                  <select
                    value={form.intensity}
                    onChange={e =>
                      updateForm('intensity', e.target.value)
                    }
                  >
                    <option>Light</option>
                    <option>Moderate</option>
                    <option>Strong</option>
                  </select>
                </div>

                <button className="primary-btn full-btn save-btn">
                  {editingId ? 'Update fragrance' : 'Save fragrance'} &rarr;
                </button>
              </div>

              <div className="preview-panel">
                <div className="preview-top">
                  <span>LIVE PREVIEW</span>
                  <span className="live-dot">● LIVE</span>
                </div>

                <div className="bottle-stage">
                  <PerfumeBottle
                    name={form.name}
                    color={form.color}
                    style={form.bottle}
                    bottleMeta={draftBottleMeta}
                    notesKey={`${form.top}-${form.middle}-${form.base}`}
                  />
                </div>

                <div className="preview-info">
                  <span className="family-tag">{form.family}</span>

                  <h2>{form.name || 'Untitled fragrance'}</h2>

                  <p>
                    {form.description || 'Your personal Trace creation.'}
                  </p>

                  <div className="preview-notes">
                    <div>
                      <span>TOP</span>
                      <strong>{form.top}</strong>
                    </div>

                    <div>
                      <span>HEART</span>
                      <strong>{form.middle}</strong>
                    </div>

                    <div>
                      <span>BASE</span>
                      <strong>{form.base}</strong>
                    </div>
                  </div>

                  <div className="accord-box">
                    <span className="accord-title">SCENT ACCORD BALANCE</span>
                    {accords.map(metric => (
                      <div className="accord-row" key={metric.label}>
                        <div className="accord-label">
                          <span>{metric.label}</span>
                          <strong>{metric.value}%</strong>
                        </div>
                        <div className="accord-track">
                          <div
                            className="accord-fill"
                            style={{
                              width: `${metric.value}%`,
                              background: /^#[0-9A-Fa-f]{6}$/.test(form.color)
                                ? form.color
                                : '#D9BD91'
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="intensity-info">
                    <span>INTENSITY</span>
                    <strong>{form.intensity}</strong>
                  </div>

                  <div className="intensity-info">
                    <span>EDITION / SERIAL</span>
                    <strong>
                      {draftBottleMeta.serial} · {draftBottleMeta.editionCode}
                    </strong>
                  </div>

                  <div className="intensity-info">
                    <span>GLASS &amp; CAP</span>
                    <strong>
                      {draftBottleMeta.glassFinish} · {draftBottleMeta.capFinish}
                    </strong>
                  </div>
                </div>
              </div>
            </form>
          </section>
        )}

        <footer className="main-footer">
          TRACE STUDIO <span>CRAFTED WITH CREATIVITY</span>
        </footer>
      </main>

      {showDelete && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <h2>Delete fragrance?</h2>
            <p>
              This creation will be removed from your collection.
            </p>

            <div className="modal-actions">
              <button onClick={() => setShowDelete(null)}>
                Cancel
              </button>

              <button
                className="confirm-delete"
                onClick={() => deleteCreation(showDelete)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;