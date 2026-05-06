// Life Moment Company — 6 appartements en sous-location courte durée à Aix-en-Provence
const APARTMENTS = [
  {
    id: 1,
    name: "Le Mirabeau",
    location: "Cours Mirabeau",
    surface: 62,
    bedrooms: 2,
    guests: 4,
    price: 145,
    rating: 4.92,
    reviews: 184,
    favorite: true,
    description: "Au-dessus du Cours Mirabeau, lumineux et calme. Deux chambres, balcon en fer forgé et vue sur les platanes.",
    placeholder: "Salon · balcon · vue Cours Mirabeau"
  },
  {
    id: 2,
    name: "Le Mazarin",
    location: "Quartier Mazarin",
    surface: 48,
    bedrooms: 1,
    guests: 2,
    price: 110,
    rating: 4.95,
    reviews: 226,
    favorite: true,
    description: "Cosy, idéal pour un week-end en couple. Cuisine ouverte, parquet ancien, à 3 minutes de la place des Quatre-Dauphins.",
    placeholder: "Salon · parquet · pierre apparente"
  },
  {
    id: 3,
    name: "Les Quatre-Dauphins",
    location: "Place des Quatre-Dauphins",
    surface: 35,
    bedrooms: 1,
    guests: 2,
    price: 95,
    rating: 4.88,
    reviews: 312,
    favorite: false,
    description: "Studio plein de charme face à la fontaine emblématique. Parfait pour un séjour découverte au centre historique.",
    placeholder: "Studio · vue fontaine"
  },
  {
    id: 4,
    name: "Le Granet",
    location: "Rue Granet",
    surface: 75,
    bedrooms: 2,
    guests: 5,
    price: 165,
    rating: 4.97,
    reviews: 141,
    favorite: true,
    description: "Spacieux, à deux pas du Musée Granet. Canapé-lit pour une 5ᵉ personne, idéal en famille ou entre amis.",
    placeholder: "Salon · cuisine ouverte"
  },
  {
    id: 5,
    name: "Le Sextius",
    location: "Quartier des Thermes",
    surface: 55,
    bedrooms: 1,
    guests: 3,
    price: 125,
    rating: 4.89,
    reviews: 167,
    favorite: false,
    description: "Calme et lumineux, proche des Thermes. Petite terrasse, idéal pour profiter des matinées aixoises.",
    placeholder: "Terrasse · plantes méditerranéennes"
  },
  {
    id: 6,
    name: "Le Roi-René",
    location: "Boulevard du Roi-René",
    surface: 90,
    bedrooms: 3,
    guests: 6,
    price: 195,
    rating: 4.94,
    reviews: 98,
    favorite: true,
    description: "Le plus grand de la collection. Trois chambres, salle à manger conviviale, parfait pour les familles ou groupes d'amis.",
    placeholder: "Salle à manger · 6 couverts"
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Camille D.",
    origin: "Paris",
    stay: "Le Mirabeau · Avril 2026",
    quote: "Week-end parfait à Aix ! L'appartement est exactement comme sur les photos, super propre et bien situé. On a adoré le balcon le matin avec un café."
  },
  {
    id: 2,
    name: "Marc & Julie",
    origin: "Lyon",
    stay: "Le Roi-René · Mars 2026",
    quote: "Venus en famille avec les enfants, l'appart est spacieux et on s'y sent comme chez nous. La proprio est super réactive et de très bon conseil pour les sorties."
  },
  {
    id: 3,
    name: "Sophie R.",
    origin: "Bordeaux",
    stay: "Le Mazarin · Mars 2026",
    quote: "Petit cocon adorable au cœur du quartier Mazarin. Tout était impeccable à notre arrivée et on a reçu plein de bonnes adresses pour les restos. À refaire !"
  },
  {
    id: 4,
    name: "Tom & Léa",
    origin: "Bruxelles",
    stay: "Les Quatre-Dauphins · Février 2026",
    quote: "Premier séjour à Aix et on a adoré. Studio mignon, central, et la vue sur la fontaine est un vrai plus. Merci pour l'accueil !"
  }
];

// Activités & lieux à voir à Aix-en-Provence
const ACTIVITIES = [
  {
    id: 1,
    title: "Le marché de la place Richelme",
    category: "À ne pas manquer",
    duration: "Tous les matins",
    distance: "5 min à pied",
    text: "Le marché provençal par excellence. Fruits, légumes, fromages, olives — l'âme d'Aix se respire ici dès 8h.",
    placeholder: "Marché provençal · étals colorés",
    tone: "sienna"
  },
  {
    id: 2,
    title: "L'atelier de Cézanne",
    category: "Culture",
    duration: "1h30 de visite",
    distance: "15 min à pied",
    text: "Là où le maître a peint ses dernières toiles. Le décor n'a pas bougé depuis 1906. Réservez tôt le matin.",
    placeholder: "Atelier Cézanne · chevalet",
    tone: "olive"
  },
  {
    id: 3,
    title: "Le Cours Mirabeau",
    category: "Promenade",
    duration: "À toute heure",
    distance: "Sous vos fenêtres",
    text: "L'avenue mythique d'Aix, ses platanes centenaires, ses cafés et ses fontaines. Une glace chez Béchard à essayer.",
    placeholder: "Cours Mirabeau · platanes",
    tone: "stone"
  },
  {
    id: 4,
    title: "La Sainte-Victoire",
    category: "Nature",
    duration: "Demi-journée",
    distance: "20 min en voiture",
    text: "La montagne emblématique de Cézanne. Plusieurs sentiers de randonnée selon votre niveau, panorama exceptionnel au sommet.",
    placeholder: "Montagne Sainte-Victoire",
    tone: "sand"
  },
  {
    id: 5,
    title: "Musée Granet",
    category: "Culture",
    duration: "2h de visite",
    distance: "8 min à pied",
    text: "Cézanne, Picasso, Giacometti — l'un des plus beaux musées de la région. Idéal un après-midi pluvieux.",
    placeholder: "Salle d'exposition · grande verrière",
    tone: "stone"
  },
  {
    id: 6,
    title: "Les calanques de Cassis",
    category: "Excursion",
    duration: "Journée entière",
    distance: "45 min en voiture",
    text: "Une journée mer turquoise et falaises blanches. Bateau depuis Cassis ou randonnée pour les plus sportifs.",
    placeholder: "Calanques · eau turquoise",
    tone: "olive"
  }
];

window.APARTMENTS = APARTMENTS;
window.TESTIMONIALS = TESTIMONIALS;
window.ACTIVITIES = ACTIVITIES;
