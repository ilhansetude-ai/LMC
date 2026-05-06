// Reusable building blocks for the Life Moment Company site
const { useState, useEffect, useRef } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Image placeholder — subtle striped SVG with monospace caption
// ─────────────────────────────────────────────────────────────────────────────
function ImagePlaceholder({ caption, ratio = "4/3", tone = "stone", className = "" }) {
  const tones = {
    stone: { bg: "#E8D9C2", stripe: "#DBC9AD", text: "#7A6B5C" },
    sand: { bg: "#EDE0CC", stripe: "#DEC8AB", text: "#8A7866" },
    sienna: { bg: "#E8C5A0", stripe: "#C9A04A", text: "#6B4A35" },
    olive: { bg: "#D4C4A0", stripe: "#C9B690", text: "#7A6B4A" },
    charcoal: { bg: "#3A332C", stripe: "#4A4138", text: "#E8D9C2" }
  };
  const t = tones[tone] || tones.stone;
  const id = `stripes-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, backgroundColor: t.bg }}>

      <svg width="100%" height="100%" className="absolute inset-0">
        <defs>
          <pattern id={id} patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="14" stroke={t.stripe} strokeWidth="6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.55" />
      </svg>
      <div className="absolute inset-0 flex items-end p-5">
        <span
          className="text-[10px] tracking-[0.18em] uppercase font-mono"
          style={{ color: t.text }}>
          {caption}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Header — transparent over hero, solid on scroll
// ─────────────────────────────────────────────────────────────────────────────
function Header({ onReserve }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Les appartements", "À voir à Aix", "Avis", "Contact"];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#F5EDE0]/95 backdrop-blur-md border-b border-[#E8D9C2]"
          : "bg-transparent"
      }`}>

      <div className="max-w-[1480px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span
            className={`font-serif text-[22px] tracking-tight transition-colors ${
              scrolled ? "text-[#3A332C]" : "text-[#F5EDE0]"
            }`}>
            LifeMoment<span className="italic font-light">Company</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className={`text-[13px] tracking-wide transition-colors hover:opacity-100 ${
                scrolled ? "text-[#3A332C]/80 hover:text-[#A06850]" : "text-[#F5EDE0]/85 hover:text-white"
              }`}>
              {l}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-4">
          <button
            className={`hidden md:flex items-center gap-2 text-[12px] tracking-wide transition-colors ${
              scrolled ? "text-[#3A332C]/70" : "text-[#F5EDE0]/80"
            }`}>
            <span>FR</span>
            <span className="opacity-30">/</span>
            <span className="opacity-50">EN</span>
          </button>

          <button
            onClick={onReserve}
            className={`group relative overflow-hidden px-6 py-3 text-[12px] tracking-[0.18em] uppercase transition-all duration-300 ${
              scrolled
                ? "bg-[#3A332C] text-[#F5EDE0] hover:bg-[#A06850]"
                : "bg-[#F5EDE0] text-[#3A332C] hover:bg-[#A06850] hover:text-white"
            }`}>
            <span className="relative z-10">Réserver</span>
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            className={`lg:hidden p-2 ${scrolled ? "text-[#3A332C]" : "text-[#F5EDE0]"}`}
            aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <line x1="2" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="1.4" />
              <line x1="2" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.4" />
              <line x1="2" y1="18" x2="20" y2="18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#F5EDE0] lg:hidden flex flex-col">
          <div className="flex items-center justify-between px-6 h-20 border-b border-[#E8D9C2]">
            <span className="font-serif text-2xl text-[#3A332C]">LifeMoment<span className="italic font-light">Company</span></span>
            <button onClick={() => setMenuOpen(false)} className="text-[#3A332C] text-2xl">×</button>
          </div>
          <nav className="flex flex-col p-8 gap-6">
            {links.map((l) => (
              <a key={l} href="#" className="font-serif text-3xl text-[#3A332C]">{l}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Search form — glassy card overlapping the hero
// ─────────────────────────────────────────────────────────────────────────────
function SearchForm({ compact = false }) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(2);
  const [open, setOpen] = useState(null);

  const fields = [
    {
      key: "arrival",
      label: "Arrivée",
      value: arrival || "Sélectionner",
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="1.5" y="2.5" width="11" height="10" stroke="currentColor" strokeWidth="1" />
          <line x1="1.5" y1="5.5" x2="12.5" y2="5.5" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="1" x2="4" y2="4" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="1" />
        </svg>
      )
    },
    {
      key: "departure",
      label: "Départ",
      value: departure || "Sélectionner",
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="1.5" y="2.5" width="11" height="10" stroke="currentColor" strokeWidth="1" />
          <line x1="1.5" y1="5.5" x2="12.5" y2="5.5" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="1" x2="4" y2="4" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="1" />
        </svg>
      )
    },
    {
      key: "guests",
      label: "Voyageurs",
      value: `${guests} ${guests > 1 ? "adultes" : "adulte"}`,
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M2.5 12.5C2.5 10.5 4.5 9 7 9C9.5 9 11.5 10.5 11.5 12.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      )
    }
  ];

  const today = new Date(2026, 4, 4);
  const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const dayNames = ["L", "M", "M", "J", "V", "S", "D"];
  const buildMonth = (offset) => {
    const d = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const days = [];
    const startDay = (d.getDay() + 6) % 7;
    for (let i = 0; i < startDay; i++) days.push(null);
    const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return { month: monthNames[d.getMonth()], year: d.getFullYear(), days };
  };
  const month = buildMonth(0);

  const pickDate = (day) => {
    const str = `${day} ${month.month.toLowerCase()} ${month.year}`;
    if (open === "arrival") { setArrival(str); setOpen("departure"); }
    else if (open === "departure") { setDeparture(str); setOpen(null); }
  };

  return (
    <div className={`bg-[#F5EDE0] ${compact ? "p-2" : "p-3"} shadow-[0_30px_80px_-20px_rgba(42,40,38,0.35)]`}>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] divide-y md:divide-y-0 md:divide-x divide-[#E8D9C2]">
        {fields.map((f) => (
          <button
            key={f.key}
            onClick={() => setOpen(open === f.key ? null : f.key)}
            className={`group text-left px-6 py-4 transition-colors ${open === f.key ? "bg-[#EDE0CC]" : "hover:bg-[#EDE0CC]/60"}`}>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#3A332C]/60 mb-1">
              {f.icon}
              {f.label}
            </div>
            <div className="text-[14px] text-[#3A332C] truncate">{f.value}</div>
          </button>
        ))}
        <button className="bg-[#3A332C] text-[#F5EDE0] px-8 py-4 text-[12px] tracking-[0.2em] uppercase hover:bg-[#A06850] transition-colors duration-300 flex items-center justify-center gap-3">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.2" />
            <line x1="9" y1="9" x2="12.5" y2="12.5" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          Rechercher
        </button>
      </div>

      {/* Date picker dropdown */}
      {(open === "arrival" || open === "departure") && (
        <div className="border-t border-[#E8D9C2] p-6 mt-1">
          <div className="flex items-center justify-between mb-5">
            <span className="font-serif text-lg text-[#3A332C]">{month.month} {month.year}</span>
            <span className="text-[11px] tracking-wide uppercase text-[#A06850]">
              Sélectionnez votre {open === "arrival" ? "arrivée" : "départ"}
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {dayNames.map((d, i) => (
              <div key={i} className="text-[10px] uppercase tracking-wider text-[#3A332C]/40 py-2">{d}</div>
            ))}
            {month.days.map((day, i) => (
              <button
                key={i}
                disabled={!day || day < today.getDate()}
                onClick={() => day && pickDate(day)}
                className={`aspect-square text-[13px] transition-colors ${
                  !day ? "" :
                  day < today.getDate() ? "text-[#3A332C]/20" :
                  "hover:bg-[#A06850] hover:text-white text-[#3A332C]"
                }`}>
                {day || ""}
              </button>
            ))}
          </div>
        </div>
      )}

      {open === "guests" && (
        <div className="border-t border-[#E8D9C2] p-6 mt-1 flex items-center justify-between">
          <div>
            <div className="text-[14px] text-[#3A332C]">Adultes</div>
            <div className="text-[11px] text-[#3A332C]/60">À partir de 13 ans</div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 border border-[#3A332C]/20 rounded-full hover:border-[#A06850] hover:text-[#A06850] transition-colors">−</button>
            <span className="w-6 text-center">{guests}</span>
            <button onClick={() => setGuests(Math.min(12, guests + 1))} className="w-8 h-8 border border-[#3A332C]/20 rounded-full hover:border-[#A06850] hover:text-[#A06850] transition-colors">+</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-[100vh] flex flex-col">
      {/* Background — layered Provençal photography placeholder */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Warm sky gradient base */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #E8C5A0 0%, #EDD2B0 25%, #D4A574 55%, #A06850 100%)"
          }} />

        {/* Stylized horizon — Sainte-Victoire silhouette */}
        <svg className="absolute inset-x-0 bottom-0 w-full" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" style={{ height: "75%" }}>
          <defs>
            <linearGradient id="mountain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7A5840" />
              <stop offset="100%" stopColor="#4A352A" />
            </linearGradient>
            <linearGradient id="foreground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3A2820" />
              <stop offset="100%" stopColor="#2A1E15" />
            </linearGradient>
          </defs>
          {/* Distant mountain */}
          <path d="M0,420 L180,340 L320,380 L480,290 L640,330 L820,260 L1000,300 L1180,250 L1380,310 L1600,280 L1600,600 L0,600 Z" fill="url(#mountain)" opacity="0.85" />
          {/* Mid hills */}
          <path d="M0,500 L240,440 L460,470 L680,420 L900,450 L1140,400 L1380,440 L1600,410 L1600,600 L0,600 Z" fill="url(#foreground)" opacity="0.95" />
        </svg>
        {/* Subtle stripe overlay for texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]">
          <defs>
            <pattern id="hero-stripes" patternUnits="userSpaceOnUse" width="24" height="24" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="24" stroke="#F5EDE0" strokeWidth="8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-stripes)" />
        </svg>
        {/* Caption hint */}
        <div className="absolute top-24 right-6 lg:right-12 z-10">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#F5EDE0]/60">
            [Image · Sainte-Victoire au coucher du soleil]
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#F5EDE0]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Eyebrow + headline */}
        <div className="flex-1 flex items-center">
          <div className="max-w-[1480px] mx-auto w-full px-6 lg:px-12 pt-32" style={{ fontFamily: '"Playfair Display"' }}>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-12 h-px bg-[#F5EDE0]/50" />
                <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#F5EDE0]/80">LOCATION DE BIEN IMMOBILIER · AIX-EN-PROVENCE</span>
              </div>
              <h1 className="font-serif text-[#F5EDE0] leading-[1.02] tracking-[-0.02em]" style={{ fontSize: "70px" }}>
                Votre adresse de prestige<br />
                <span className="italic font-light" style={{ fontSize: "70px" }}>au coeur de l'élégance aixoise</span>
              </h1>
              <p className="mt-8 text-[#F5EDE0]/90 text-lg max-w-xl leading-relaxed">
                Six appartements à louer en plein cœur d'Aix-en-Provence, pour un week-end,
                quelques jours ou plus. Bien situés, bien équipés, accueillis par moi.
              </p>
            </div>
          </div>
        </div>

        {/* Search form */}
        <div className="relative z-20 max-w-[1380px] mx-auto w-full px-6 lg:px-12 pb-16">
          <SearchForm />
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[#F5EDE0]/85 text-[12px] tracking-wide">
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#A06850]" />
              Réservation immédiate
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#A06850]" />
              Paiement sécurisé
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#A06850]" />
              Annulation flexible
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 hidden lg:flex flex-col items-center gap-3 text-[#F5EDE0]/60">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center mt-8">Découvrir</span>
        <div className="w-px h-16 bg-[#F5EDE0]/30 relative overflow-hidden">
          <div className="absolute top-0 w-full h-6 bg-[#F5EDE0]/80 animate-[scrolldown_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}

window.ImagePlaceholder = ImagePlaceholder;
window.Header = Header;
window.SearchForm = SearchForm;
window.Hero = Hero;
