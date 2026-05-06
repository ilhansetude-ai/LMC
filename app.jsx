// Main app — Life Moment Company with extensive tweaks
const { useState: useAppState, useEffect: useAppEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#A06850",
  "bgColor": "#F5EDE0",
  "sectionBgColor": "#EDE0CC",
  "textColor": "#3A332C",
  "darkBgColor": "#2A2520",
  "fontHeading": "playfair",
  "fontBody": "inter",
  "headingScale": 1,
  "bodyScale": 1,
  "letterSpacing": 0,
  "radius": 0,
  "density": "comfy",
  "containerWidth": 1480,
  "heroHeight": 100,
  "heroOverlay": 30,
  "heroAlign": "left",
  "heroStyle": "sunset",
  "showHeroBadges": true,
  "headerStyle": "transparent",
  "showLanguage": true,
  "cardStyle": "minimal",
  "cardHover": "scale",
  "cardRatio": "4/5",
  "cardColumns": 3,
  "showFavoriteBadge": true,
  "showRating": true,
  "showActivities": true,
  "activityColumns": 3,
  "showTestimonials": true,
  "showBookingStrip": true,
  "footerDark": true,
  "buttonStyle": "sharp"
}/*EDITMODE-END*/;

const FONT_MAP = {
  playfair:     "'Playfair Display', Georgia, serif",
  cormorant:    "'Cormorant Garamond', Georgia, serif",
  fraunces:     "'Fraunces', Georgia, serif",
  dmserif:      "'DM Serif Display', Georgia, serif",
  inter:        "'Inter', system-ui, sans-serif",
  dmsans:       "'DM Sans', system-ui, sans-serif",
  spacegrotesk: "'Space Grotesk', system-ui, sans-serif",
  worksans:     "'Work Sans', system-ui, sans-serif",
};

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [selected, setSelected] = useAppState(null);

  useAppEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent", tweaks.accentColor);
    r.setProperty("--bg", tweaks.bgColor);
    r.setProperty("--section-bg", tweaks.sectionBgColor);
    r.setProperty("--text", tweaks.textColor);
    r.setProperty("--dark-bg", tweaks.darkBgColor);
    r.setProperty("--font-heading", FONT_MAP[tweaks.fontHeading]);
    r.setProperty("--font-body", FONT_MAP[tweaks.fontBody]);
    r.setProperty("--heading-scale", tweaks.headingScale);
    r.setProperty("--body-scale", tweaks.bodyScale);
    r.setProperty("--letter-spacing", `${tweaks.letterSpacing}em`);
    r.setProperty("--radius", `${tweaks.radius}px`);
    r.setProperty("--container", `${tweaks.containerWidth}px`);
    r.setProperty("--hero-height", `${tweaks.heroHeight}vh`);
    r.setProperty("--hero-overlay", tweaks.heroOverlay / 100);
    r.setProperty("--density-y", { compact: "0.7", regular: "1", comfy: "1.3" }[tweaks.density]);
    document.body.style.background = tweaks.bgColor;
    document.body.style.color = tweaks.textColor;
    document.body.style.fontFamily = FONT_MAP[tweaks.fontBody];
  }, [tweaks]);

  const setMany = (obj) => setTweak(obj);

  return (
    <div style={{ background: tweaks.bgColor, color: tweaks.textColor, minHeight: "100vh" }}>
      <Header onReserve={() => setSelected(APARTMENTS[0])} tweaks={tweaks} />
      <Hero tweaks={tweaks} />
      <Collection onSelect={setSelected} tweaks={tweaks} />
      {tweaks.showActivities && <Activities tweaks={tweaks} />}
      {tweaks.showTestimonials && <Testimonials tweaks={tweaks} />}
      {tweaks.showBookingStrip && <BookingStrip onReserve={() => setSelected(APARTMENTS[0])} tweaks={tweaks} />}
      <Footer tweaks={tweaks} />

      {selected && <BookingModal apartment={selected} onClose={() => setSelected(null)} />}

      <TweaksPanel title="Tweaks" defaultPosition={{ right: 20, bottom: 20 }}>

        <TweakSection label="PRESETS" />
        <TweakButton label="🌅 Provençal" onClick={() => setMany({
          accentColor:"#A06850", bgColor:"#F5EDE0", sectionBgColor:"#EDE0CC", textColor:"#3A332C",
          darkBgColor:"#2A2520", fontHeading:"playfair", fontBody:"inter", heroStyle:"sunset",
          footerDark:true, buttonStyle:"sharp", radius:0
        })} />
        <TweakButton label="🤍 Minimal blanc" onClick={() => setMany({
          accentColor:"#3A332C", bgColor:"#FAF7F0", sectionBgColor:"#FFFFFF", textColor:"#1A1612",
          darkBgColor:"#1A1612", fontHeading:"fraunces", fontBody:"inter", heroStyle:"minimal",
          footerDark:false, buttonStyle:"sharp", radius:0
        })} />
        <TweakButton label="🖤 Dark luxury" onClick={() => setMany({
          accentColor:"#C9A876", bgColor:"#0A0908", sectionBgColor:"#1A1612", textColor:"#E8DBC4",
          darkBgColor:"#0A0908", fontHeading:"cormorant", fontBody:"inter", heroStyle:"image",
          footerDark:true, buttonStyle:"sharp"
        })} />
        <TweakButton label="🌿 Olivier" onClick={() => setMany({
          accentColor:"#6B7A4F", bgColor:"#F5F1E8", sectionBgColor:"#E8E5D5", textColor:"#3A4030",
          darkBgColor:"#2A3020", fontHeading:"dmserif", fontBody:"worksans", heroStyle:"warm",
          footerDark:true, buttonStyle:"rounded", radius:8
        })} />
        <TweakButton label="🍑 Pêche & moutarde" onClick={() => setMany({
          accentColor:"#C9A04A", bgColor:"#FAEFE0", sectionBgColor:"#F2DCC0", textColor:"#3A332C",
          darkBgColor:"#A06850", fontHeading:"playfair", fontBody:"dmsans", heroStyle:"warm",
          footerDark:true, buttonStyle:"pill", radius:16
        })} />
        <TweakButton label="⚡ Brutalist" onClick={() => setMany({
          accentColor:"#FF5C2E", bgColor:"#F2EFE8", sectionBgColor:"#1A1A1A", textColor:"#1A1A1A",
          darkBgColor:"#1A1A1A", fontHeading:"spacegrotesk", fontBody:"spacegrotesk",
          heroStyle:"warm", footerDark:true, buttonStyle:"sharp", radius:0, letterSpacing:-0.02
        })} />

        <TweakSection label="COULEURS" />
        <TweakColor label="Accent"        value={tweaks.accentColor}    onChange={v => setTweak("accentColor", v)} />
        <TweakColor label="Fond"          value={tweaks.bgColor}        onChange={v => setTweak("bgColor", v)} />
        <TweakColor label="Sections"      value={tweaks.sectionBgColor} onChange={v => setTweak("sectionBgColor", v)} />
        <TweakColor label="Texte"         value={tweaks.textColor}      onChange={v => setTweak("textColor", v)} />
        <TweakColor label="Footer"        value={tweaks.darkBgColor}    onChange={v => setTweak("darkBgColor", v)} />

        <TweakSection label="TYPOGRAPHIE" />
        <TweakSelect label="Police titres" value={tweaks.fontHeading} onChange={v => setTweak("fontHeading", v)}
          options={[
            { value: "playfair",     label: "Playfair Display" },
            { value: "cormorant",    label: "Cormorant Garamond" },
            { value: "fraunces",     label: "Fraunces" },
            { value: "dmserif",      label: "DM Serif Display" },
            { value: "spacegrotesk", label: "Space Grotesk" },
          ]} />
        <TweakSelect label="Police corps" value={tweaks.fontBody} onChange={v => setTweak("fontBody", v)}
          options={[
            { value: "inter",        label: "Inter" },
            { value: "dmsans",       label: "DM Sans" },
            { value: "worksans",     label: "Work Sans" },
            { value: "spacegrotesk", label: "Space Grotesk" },
          ]} />
        <TweakSlider label="Échelle titres" value={tweaks.headingScale} min={0.7} max={1.5} step={0.05}
          onChange={v => setTweak("headingScale", v)} />
        <TweakSlider label="Échelle corps" value={tweaks.bodyScale} min={0.85} max={1.2} step={0.05}
          onChange={v => setTweak("bodyScale", v)} />
        <TweakSlider label="Espacement" value={tweaks.letterSpacing} min={-0.04} max={0.1} step={0.005} unit="em"
          onChange={v => setTweak("letterSpacing", v)} />

        <TweakSection label="MISE EN PAGE" />
        <TweakRadio label="Densité" value={tweaks.density} onChange={v => setTweak("density", v)}
          options={[{value:"compact",label:"Compact"},{value:"regular",label:"Normal"},{value:"comfy",label:"Aéré"}]} />
        <TweakSlider label="Largeur" value={tweaks.containerWidth} min={1100} max={1800} step={20} unit="px"
          onChange={v => setTweak("containerWidth", v)} />
        <TweakSlider label="Arrondi" value={tweaks.radius} min={0} max={24} step={1} unit="px"
          onChange={v => setTweak("radius", v)} />
        <TweakRadio label="Boutons" value={tweaks.buttonStyle} onChange={v => setTweak("buttonStyle", v)}
          options={[{value:"sharp",label:"Carré"},{value:"rounded",label:"Arrondi"},{value:"pill",label:"Pilule"}]} />

        <TweakSection label="HERO" />
        <TweakSelect label="Style fond" value={tweaks.heroStyle} onChange={v => setTweak("heroStyle", v)}
          options={[
            { value: "sunset",  label: "Sainte-Victoire" },
            { value: "warm",    label: "Couleur unie" },
            { value: "image",   label: "Photo" },
            { value: "minimal", label: "Minimal clair" },
          ]} />
        <TweakSlider label="Hauteur" value={tweaks.heroHeight} min={70} max={120} step={5} unit="vh"
          onChange={v => setTweak("heroHeight", v)} />
        <TweakSlider label="Overlay" value={tweaks.heroOverlay} min={0} max={80} step={5} unit="%"
          onChange={v => setTweak("heroOverlay", v)} />
        <TweakRadio label="Alignement" value={tweaks.heroAlign} onChange={v => setTweak("heroAlign", v)}
          options={[{value:"left",label:"Gauche"},{value:"center",label:"Centre"},{value:"right",label:"Droite"}]} />
        <TweakToggle label="Badges" value={tweaks.showHeroBadges}
          onChange={v => setTweak("showHeroBadges", v)} />

        <TweakSection label="HEADER" />
        <TweakRadio label="Style" value={tweaks.headerStyle} onChange={v => setTweak("headerStyle", v)}
          options={[{value:"transparent",label:"Transp."},{value:"solid",label:"Plein"},{value:"floating",label:"Flottant"}]} />
        <TweakToggle label="Sélecteur FR/EN" value={tweaks.showLanguage}
          onChange={v => setTweak("showLanguage", v)} />

        <TweakSection label="CARTES" />
        <TweakRadio label="Style" value={tweaks.cardStyle} onChange={v => setTweak("cardStyle", v)}
          options={[{value:"minimal",label:"Minimal"},{value:"framed",label:"Encadré"},{value:"overlay",label:"Overlay"}]} />
        <TweakSelect label="Format" value={tweaks.cardRatio} onChange={v => setTweak("cardRatio", v)}
          options={[
            { value: "4/5",   label: "Portrait 4:5" },
            { value: "1/1",   label: "Carré 1:1" },
            { value: "4/3",   label: "Paysage 4:3" },
            { value: "16/10", label: "Cinéma 16:10" },
            { value: "3/4",   label: "Portrait 3:4" },
          ]} />
        <TweakRadio label="Colonnes" value={String(tweaks.cardColumns)}
          onChange={v => setTweak("cardColumns", parseInt(v))}
          options={[{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"}]} />
        <TweakRadio label="Hover" value={tweaks.cardHover} onChange={v => setTweak("cardHover", v)}
          options={[{value:"scale",label:"Zoom"},{value:"lift",label:"Lever"},{value:"none",label:"Aucun"}]} />
        <TweakToggle label="Coup de cœur" value={tweaks.showFavoriteBadge}
          onChange={v => setTweak("showFavoriteBadge", v)} />
        <TweakToggle label="Note & avis" value={tweaks.showRating}
          onChange={v => setTweak("showRating", v)} />

        <TweakSection label="SECTIONS" />
        <TweakToggle label="À voir à Aix" value={tweaks.showActivities}
          onChange={v => setTweak("showActivities", v)} />
        <TweakRadio label="Cols activités" value={String(tweaks.activityColumns)}
          onChange={v => setTweak("activityColumns", parseInt(v))}
          options={[{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"}]} />
        <TweakToggle label="Témoignages" value={tweaks.showTestimonials}
          onChange={v => setTweak("showTestimonials", v)} />
        <TweakToggle label="Bandeau résa" value={tweaks.showBookingStrip}
          onChange={v => setTweak("showBookingStrip", v)} />
        <TweakToggle label="Footer sombre" value={tweaks.footerDark}
          onChange={v => setTweak("footerDark", v)} />

      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
