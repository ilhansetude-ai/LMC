// Section components — Collection, Activities, Testimonials, Footer, Booking modal
const { useState: useStateS, useEffect: useEffectS } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Section header — eyebrow + serif title + lead
// ─────────────────────────────────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, lead, align = "left" }) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-3xl ${alignClass}`}>
      <div className={`flex items-center gap-3 mb-6 ${align === "center" ? "justify-center" : ""}`}>
        <span className="w-10 h-px bg-[#A06850]" />
        <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#A06850]">{eyebrow}</span>
      </div>
      <h2 className="font-serif text-[#3A332C] text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.015em]">
        {title}
      </h2>
      {lead && (
        <p className="mt-6 text-[#3A332C]/70 text-lg leading-relaxed max-w-xl">
          {lead}
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Apartment card
// ─────────────────────────────────────────────────────────────────────────────
function ApartmentCard({ apartment, onSelect, featured = false }) {
  const [hovered, setHovered] = useState(false);
  const [favorited, setFavorited] = useState(apartment.favorite);

  const tones = ["stone", "sand", "sienna", "olive", "stone", "sand"];
  const tone = tones[apartment.id % tones.length];

  return (
    <article
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect && onSelect(apartment)}>

      <div className="relative overflow-hidden">
        <div className={`transition-transform duration-700 ease-out ${hovered ? "scale-[1.04]" : "scale-100"}`}>
          <ImagePlaceholder
            caption={apartment.placeholder}
            ratio={featured ? "16/10" : "4/5"}
            tone={tone} />
        </div>

        {/* Favorite badge */}
        {apartment.favorite && (
          <div className="absolute top-5 left-5 bg-[#F5EDE0] px-3 py-1.5 flex items-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="#A06850">
              <path d="M5 9L1.5 5.5C0.5 4.5 0.5 3 1.5 2C2.5 1 4 1 5 2C6 1 7.5 1 8.5 2C9.5 3 9.5 4.5 8.5 5.5L5 9Z" />
            </svg>
            <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#3A332C]">Coup de cœur</span>
          </div>
        )}

        {/* Heart toggle */}
        <button
          onClick={(e) => { e.stopPropagation(); setFavorited(!favorited); }}
          className="absolute top-5 right-5 w-9 h-9 bg-[#F5EDE0]/90 backdrop-blur-sm flex items-center justify-center hover:bg-[#F5EDE0] transition-colors"
          aria-label="Favoris">
          <svg width="14" height="14" viewBox="0 0 14 14" fill={favorited ? "#A06850" : "none"} stroke={favorited ? "#A06850" : "#3A332C"} strokeWidth="1.2">
            <path d="M7 12L2.5 7.5C1 6 1 4 2.5 2.5C4 1 6 1 7 2.5C8 1 10 1 11.5 2.5C13 4 13 6 11.5 7.5L7 12Z" />
          </svg>
        </button>

        {/* Hover overlay with quick info */}
        <div className={`absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center justify-between text-[#F5EDE0] text-[11px] tracking-[0.2em] uppercase">
            <span>Voir l'appartement</span>
            <span className="flex items-center gap-2">
              Détails
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                <path d="M0 4H13M13 4L9 0M13 4L9 8" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#A06850] mb-2">
              {apartment.location}
            </div>
            <h3 className="font-serif text-[24px] text-[#3A332C] leading-tight tracking-tight">
              {apartment.name}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="#3A332C">
              <path d="M5.5 0L7 3.5L11 4L8 6.5L9 10.5L5.5 8.5L2 10.5L3 6.5L0 4L4 3.5L5.5 0Z" />
            </svg>
            <span className="text-[13px] text-[#3A332C]">{apartment.rating.toFixed(2)}</span>
            <span className="text-[12px] text-[#3A332C]/50">({apartment.reviews})</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#E8D9C2] flex items-center justify-between">
          <div className="flex items-center gap-5 text-[12px] text-[#3A332C]/70">
            <span>{apartment.surface} m²</span>
            <span className="w-1 h-1 rounded-full bg-[#3A332C]/20" />
            <span>{apartment.bedrooms} ch.</span>
            <span className="w-1 h-1 rounded-full bg-[#3A332C]/20" />
            <span>{apartment.guests} pers.</span>
          </div>
          <div className="text-right">
            <span className="font-serif text-[20px] text-[#3A332C]">{apartment.price}€</span>
            <span className="text-[11px] text-[#3A332C]/60 ml-1">/ nuit</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Collection grid
// ─────────────────────────────────────────────────────────────────────────────
function Collection({ onSelect }) {
  const [filter, setFilter] = useState("Tous");
  const filters = ["Tous", "Familial (2-3 ch.)", "Coups de cœur"];

  const filtered =
    filter === "Coups de cœur" ? APARTMENTS.filter((a) => a.favorite) :
    filter === "Familial (2-3 ch.)" ? APARTMENTS.filter((a) => a.bedrooms >= 2) :
    APARTMENTS;

  return (
    <section id="collection" className="bg-[#F5EDE0] py-28 lg:py-36">
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <SectionHeader
            eyebrow="Les appartements"
            title={<>Nos six adresses,<br /><span className="italic font-light">toutes en plein centre.</span></>}
            lead="Mes six appartements sont situés dans le centre historique d'Aix, à quelques pas du Cours Mirabeau, des marchés et des places animées. Choisissez celui qui vous correspond." />

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2.5 text-[12px] tracking-wide border transition-all duration-300 ${
                  filter === f
                    ? "bg-[#3A332C] text-[#F5EDE0] border-[#3A332C]"
                    : "bg-transparent text-[#3A332C]/70 border-[#E8D9C2] hover:border-[#3A332C] hover:text-[#3A332C]"
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((a) => (
            <ApartmentCard key={a.id} apartment={a} onSelect={onSelect} />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="group flex items-center gap-3 text-[12px] tracking-[0.2em] uppercase text-[#3A332C] border-b border-[#3A332C] pb-2 hover:text-[#A06850] hover:border-[#A06850] transition-colors">
            Voir les disponibilités
            <svg width="20" height="8" viewBox="0 0 20 8" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M0 4H19M19 4L15 0M19 4L15 8" stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Activités à Aix — grid of things to do
// ─────────────────────────────────────────────────────────────────────────────
function Activities() {
  const [active, setActive] = useState("Tous");
  const categories = ["Tous", "À ne pas manquer", "Culture", "Nature", "Promenade", "Excursion"];
  const filtered = active === "Tous" ? ACTIVITIES : ACTIVITIES.filter((a) => a.category === active);

  return (
    <section id="a-voir" className="bg-[#EDE0CC] py-28 lg:py-36 overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="À voir à Aix"
              title={<>Mes adresses préférées,<br /><span className="italic font-light">à deux pas de chez vous.</span></>} />
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-[#3A332C]/75 text-base leading-relaxed">
              Aix-en-Provence, c'est bien plus que ses fontaines. Voici les lieux et activités
              que je recommande à tous mes voyageurs — testés et approuvés.
            </p>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2.5 text-[12px] tracking-wide border transition-all duration-300 ${
                active === c
                  ? "bg-[#3A332C] text-[#F5EDE0] border-[#3A332C]"
                  : "bg-transparent text-[#3A332C]/70 border-[#3A332C]/15 hover:border-[#3A332C] hover:text-[#3A332C]"
              }`}>
              {c}
            </button>
          ))}
        </div>

        {/* Activities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {filtered.map((item) => (
            <article key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <ImagePlaceholder caption={item.placeholder} ratio="4/3" tone={item.tone} />
                </div>
                <div className="absolute top-4 left-4 bg-[#F5EDE0]/95 backdrop-blur-sm px-3 py-1.5">
                  <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#3A332C]">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="pt-5">
                <h3 className="font-serif text-[22px] leading-tight text-[#3A332C] tracking-[-0.005em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[#3A332C]/70 text-[14px] leading-relaxed">
                  {item.text}
                </p>
                <div className="mt-4 pt-4 border-t border-[#3A332C]/10 flex items-center gap-4 text-[11px] text-[#3A332C]/60">
                  <span className="flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1">
                      <circle cx="5.5" cy="5.5" r="4.5" />
                      <path d="M5.5 2.5V5.5L7.5 7" />
                    </svg>
                    {item.duration}
                  </span>
                  <span className="w-px h-3 bg-[#3A332C]/20" />
                  <span className="flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M5.5 10C5.5 10 9 6.5 9 4C9 2 7.5 0.5 5.5 0.5C3.5 0.5 2 2 2 4C2 6.5 5.5 10 5.5 10Z" />
                      <circle cx="5.5" cy="4" r="1.2" />
                    </svg>
                    {item.distance}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────────────────────────────────────
function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-[#3A332C] text-[#F5EDE0] py-28 lg:py-36">
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-[#A06850]" />
              <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#A06850]">Témoignages</span>
            </div>
            <h2 className="font-serif text-[clamp(32px,4vw,52px)] leading-[1.08] tracking-[-0.015em]">
              Ce que disent<br />
              <span className="italic font-light">nos hôtes.</span>
            </h2>

            <div className="mt-12 flex items-center gap-6">
              <div>
                <div className="font-serif text-5xl">4.96</div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#F5EDE0]/60 mt-2">Sur 738 avis</div>
              </div>
              <div className="flex flex-col gap-1.5">
                {[5, 4, 3, 2, 1].map((n) => (
                  <div key={n} className="flex items-center gap-2 text-[11px] text-[#F5EDE0]/70">
                    <span className="w-3">{n}</span>
                    <div className="w-24 h-px bg-[#F5EDE0]/15">
                      <div className="h-full bg-[#A06850]" style={{ width: n === 5 ? "94%" : n === 4 ? "5%" : "1%" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="relative min-h-[320px]">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={t.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                  <svg width="40" height="32" viewBox="0 0 40 32" fill="#A06850" className="mb-8">
                    <path d="M0 32V18C0 8 5 2 14 0V6C9 7 6 11 6 16H14V32H0ZM26 32V18C26 8 31 2 40 0V6C35 7 32 11 32 16H40V32H26Z" />
                  </svg>
                  <p className="font-serif text-[clamp(22px,2.4vw,32px)] leading-[1.35] text-[#F5EDE0] tracking-[-0.005em]">
                    {t.quote}
                  </p>
                  <div className="mt-10 pt-6 border-t border-[#F5EDE0]/15 flex items-center justify-between">
                    <div>
                      <div className="text-[14px] text-[#F5EDE0]">{t.name}</div>
                      <div className="text-[11px] text-[#F5EDE0]/60 mt-1">{t.origin}</div>
                    </div>
                    <div className="text-[11px] text-[#F5EDE0]/60 text-right">
                      {t.stay}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-px transition-all duration-500 ${i === active ? "w-12 bg-[#A06850]" : "w-6 bg-[#F5EDE0]/30 hover:bg-[#F5EDE0]/60"}`} />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setActive((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="w-11 h-11 border border-[#F5EDE0]/20 flex items-center justify-center hover:border-[#A06850] hover:text-[#A06850] transition-colors"
                  aria-label="Précédent">
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M14 4H1M1 4L5 0M1 4L5 8" stroke="currentColor" strokeWidth="1" /></svg>
                </button>
                <button
                  onClick={() => setActive((active + 1) % TESTIMONIALS.length)}
                  className="w-11 h-11 border border-[#F5EDE0]/20 flex items-center justify-center hover:border-[#A06850] hover:text-[#A06850] transition-colors"
                  aria-label="Suivant">
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M0 4H13M13 4L9 0M13 4L9 8" stroke="currentColor" strokeWidth="1" /></svg>
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-16 grid grid-cols-3 gap-6 pt-10 border-t border-[#F5EDE0]/10">
              {[
                { label: "Airbnb Luxe", value: "Superhost" },
                { label: "Booking.com", value: "9.7 / 10" },
                { label: "Tripadvisor", value: "Travellers' Choice" }
              ].map((b) => (
                <div key={b.label}>
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#F5EDE0]/50 mb-2">{b.label}</div>
                  <div className="font-serif text-[18px] text-[#F5EDE0]">{b.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Booking CTA strip — before footer
// ─────────────────────────────────────────────────────────────────────────────
function BookingStrip({ onReserve }) {
  return (
    <section className="bg-[#F5EDE0] py-24">
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(36px,5vw,60px)] leading-[1.05] text-[#3A332C] tracking-[-0.015em]">
              Réservez en direct,<br />
              <span className="italic font-light">ou via Airbnb &amp; Booking.</span>
            </h2>
            <p className="mt-6 text-[#3A332C]/70 text-base leading-relaxed max-w-xl">
              Tous mes appartements sont disponibles sur Airbnb et Booking.com. En réservant
              directement avec moi via le site, vous économisez les frais de plateforme et on
              échange directement.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <button
              onClick={onReserve}
              className="group bg-[#3A332C] text-[#F5EDE0] px-8 py-5 flex items-center justify-between hover:bg-[#A06850] transition-colors duration-300">
              <span className="font-serif text-xl">Réserver en direct</span>
              <span className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase">
                Sans commission
                <svg width="20" height="8" viewBox="0 0 20 8" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M0 4H19M19 4L15 0M19 4L15 8" stroke="currentColor" strokeWidth="1" />
                </svg>
              </span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              {["Airbnb", "Booking"].map((p) => (
                <button
                  key={p}
                  className="border border-[#E8D9C2] px-4 py-4 text-[12px] tracking-wide text-[#3A332C] hover:bg-[#E8D9C2] hover:border-[#3A332C] transition-colors flex items-center justify-between">
                  {p}
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1" /></svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { title: "Life Moment", links: ["À propos", "Mes appartements", "Avis", "Contact"] },
    { title: "Séjour", links: ["Réserver", "Activités à Aix", "Comment venir", "FAQ"] },
    { title: "Légal", links: ["Mentions légales", "CGV", "Confidentialité", "Cookies"] }
  ];

  return (
    <footer className="bg-[#2A2520] text-[#F5EDE0] pt-20 pb-10">
      <div className="max-w-[1480px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F5EDE0]/10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <span className="font-serif text-[24px]">LifeMoment<span className="italic font-light">Company</span></span>
            </div>
            <p className="text-[#F5EDE0]/65 leading-relaxed max-w-sm">
              Six appartements en sous-location courte durée, en plein cœur d'Aix-en-Provence.
              Bien situés, bien équipés, accueillis par moi.
            </p>
            <div className="mt-8 flex items-center gap-4">
              {["IG", "FB", "PI", "IN"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 border border-[#F5EDE0]/20 flex items-center justify-center font-mono text-[10px] tracking-wider hover:bg-[#A06850] hover:border-[#A06850] transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#A06850] mb-5">{c.title}</div>
              <ul className="flex flex-col gap-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[14px] text-[#F5EDE0]/70 hover:text-[#F5EDE0] transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#A06850] mb-5">Carnet</div>
            <p className="text-[13px] text-[#F5EDE0]/65 leading-relaxed mb-4">
              Quatre lettres par an, sur Aix et la saison.
            </p>
            <div className="flex border-b border-[#F5EDE0]/30 focus-within:border-[#A06850] transition-colors">
              <input
                type="email"
                placeholder="vous@exemple.fr"
                className="flex-1 bg-transparent text-[13px] py-3 text-[#F5EDE0] placeholder:text-[#F5EDE0]/40 focus:outline-none" />
              <button className="text-[#A06850] hover:text-[#F5EDE0] transition-colors">
                <svg width="20" height="8" viewBox="0 0 20 8" fill="none"><path d="M0 4H19M19 4L15 0M19 4L15 8" stroke="currentColor" strokeWidth="1" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#F5EDE0]/50">
          <div>© 2026 Life Moment Company · Aix-en-Provence</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#F5EDE0]">Mentions légales</a>
            <a href="#" className="hover:text-[#F5EDE0]">Cookies</a>
            <a href="#" className="hover:text-[#F5EDE0]">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Booking modal (slide-in detail / reservation)
// ─────────────────────────────────────────────────────────────────────────────
function BookingModal({ apartment, onClose }) {
  if (!apartment) return null;

  const [step, setStep] = useState(1);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffectS(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const nights = arrival && departure ? 4 : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-[#3A332C]/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease]" />
      <div
        className="relative w-full max-w-[640px] bg-[#F5EDE0] overflow-y-auto animate-[slideIn_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="sticky top-0 bg-[#F5EDE0] border-b border-[#E8D9C2] px-8 py-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#A06850]">Étape {step} / 3</span>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-[#3A332C] hover:text-[#A06850] transition-colors text-2xl leading-none" aria-label="Fermer">×</button>
        </div>

        {/* Cover */}
        <div className="px-8 pt-8">
          <ImagePlaceholder caption={apartment.placeholder} ratio="16/9" tone="stone" />
          <div className="mt-6">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#A06850]">{apartment.location}</div>
            <h2 className="font-serif text-[36px] text-[#3A332C] mt-2 tracking-[-0.01em]">{apartment.name}</h2>
            <p className="mt-4 text-[#3A332C]/75 leading-relaxed">{apartment.description}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-[#3A332C]/70">
              <span>{apartment.surface} m²</span>
              <span>{apartment.bedrooms} chambres</span>
              <span>{apartment.guests} voyageurs</span>
              <span className="flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="#A06850"><path d="M5.5 0L7 3.5L11 4L8 6.5L9 10.5L5.5 8.5L2 10.5L3 6.5L0 4L4 3.5L5.5 0Z" /></svg>
                {apartment.rating} · {apartment.reviews} avis
              </span>
            </div>
          </div>
        </div>

        <div className="px-8 py-8 mt-4">
          {step === 1 && (
            <>
              <h3 className="font-serif text-[22px] text-[#3A332C] mb-6">Vos dates</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3A332C]/60">Arrivée</span>
                  <input type="text" value={arrival} onChange={(e) => setArrival(e.target.value)} placeholder="JJ / MM / AAAA" className="mt-2 w-full bg-transparent border-b border-[#3A332C]/20 py-2 text-[#3A332C] focus:border-[#A06850] focus:outline-none transition-colors" />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3A332C]/60">Départ</span>
                  <input type="text" value={departure} onChange={(e) => setDeparture(e.target.value)} placeholder="JJ / MM / AAAA" className="mt-2 w-full bg-transparent border-b border-[#3A332C]/20 py-2 text-[#3A332C] focus:border-[#A06850] focus:outline-none transition-colors" />
                </label>
              </div>
              <label className="block mb-8">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3A332C]/60">Voyageurs</span>
                <div className="mt-2 flex items-center justify-between border-b border-[#3A332C]/20 py-2">
                  <span className="text-[#3A332C]">{guests} {guests > 1 ? "adultes" : "adulte"}</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-7 h-7 border border-[#3A332C]/20 rounded-full hover:border-[#A06850] hover:text-[#A06850] transition-colors">−</button>
                    <button onClick={() => setGuests(Math.min(apartment.guests, guests + 1))} className="w-7 h-7 border border-[#3A332C]/20 rounded-full hover:border-[#A06850] hover:text-[#A06850] transition-colors">+</button>
                  </div>
                </div>
              </label>

              {/* Price summary */}
              <div className="bg-[#EDE0CC] p-6 mb-8">
                <div className="flex items-center justify-between text-[14px] text-[#3A332C]/80 mb-2">
                  <span>{apartment.price}€ × {nights || 4} nuits</span>
                  <span>{(nights || 4) * apartment.price}€</span>
                </div>
                <div className="flex items-center justify-between text-[14px] text-[#3A332C]/80 mb-4">
                  <span>Frais de service</span>
                  <span>{Math.round((nights || 4) * apartment.price * 0.08)}€</span>
                </div>
                <div className="pt-4 border-t border-[#3A332C]/10 flex items-center justify-between">
                  <span className="font-serif text-[18px] text-[#3A332C]">Total</span>
                  <span className="font-serif text-[24px] text-[#3A332C]">
                    {Math.round((nights || 4) * apartment.price * 1.08)}€
                  </span>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-serif text-[22px] text-[#3A332C] mb-6">Vos coordonnées</h3>
              <div className="space-y-5 mb-8">
                {[
                  { label: "Nom complet", value: name, set: setName, placeholder: "Marie Dupont" },
                  { label: "Email", value: email, set: setEmail, placeholder: "marie@exemple.fr" },
                  { label: "Téléphone", value: phone, set: setPhone, placeholder: "+33 6 00 00 00 00" }
                ].map((f) => (
                  <label key={f.label} className="block">
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3A332C]/60">{f.label}</span>
                    <input type="text" value={f.value} onChange={(e) => f.set(e.target.value)} placeholder={f.placeholder} className="mt-2 w-full bg-transparent border-b border-[#3A332C]/20 py-2 text-[#3A332C] focus:border-[#A06850] focus:outline-none transition-colors" />
                  </label>
                ))}
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#3A332C]/60">Message (facultatif)</span>
                  <textarea rows="3" placeholder="Souhaits particuliers, heure d'arrivée…" className="mt-2 w-full bg-transparent border-b border-[#3A332C]/20 py-2 text-[#3A332C] focus:border-[#A06850] focus:outline-none transition-colors resize-none" />
                </label>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-10">
              <div className="w-16 h-16 mx-auto bg-[#A06850] flex items-center justify-center mb-6">
                <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                  <path d="M2 10L10 18L26 2" stroke="#F5EDE0" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="font-serif text-[28px] text-[#3A332C] mb-3">Demande envoyée</h3>
              <p className="text-[#3A332C]/70 leading-relaxed max-w-sm mx-auto">
                Merci, {name || "cher hôte"}. Je reviens vers vous sous 2 heures
                avec la confirmation de disponibilité.
              </p>
            </div>
          )}

          {/* CTAs */}
          {step < 3 && (
            <div className="flex gap-3">
              {step > 1 && (
                <button onClick={() => setStep(step - 1)} className="flex-1 border border-[#3A332C] text-[#3A332C] px-6 py-4 text-[12px] tracking-[0.2em] uppercase hover:bg-[#3A332C] hover:text-[#F5EDE0] transition-colors">
                  Retour
                </button>
              )}
              <button onClick={() => setStep(step + 1)} className="flex-[2] bg-[#3A332C] text-[#F5EDE0] px-6 py-4 text-[12px] tracking-[0.2em] uppercase hover:bg-[#A06850] transition-colors">
                {step === 1 ? "Continuer" : "Confirmer la demande"}
              </button>
            </div>
          )}
          {step === 3 && (
            <button onClick={onClose} className="w-full bg-[#3A332C] text-[#F5EDE0] px-6 py-4 text-[12px] tracking-[0.2em] uppercase hover:bg-[#A06850] transition-colors">
              Fermer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

window.SectionHeader = SectionHeader;
window.ApartmentCard = ApartmentCard;
window.Collection = Collection;
window.Activities = Activities;
window.Testimonials = Testimonials;
window.BookingStrip = BookingStrip;
window.Footer = Footer;
window.BookingModal = BookingModal;
