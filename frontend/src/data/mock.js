export const products = [
 
  {
    id: 1,
    name: 'Argile Verte Illite',
    slug: 'argile-verte',
    category: 'cosmetique',
    price: 35,
    rating: 4.5,
    image: '/images/630px-BRL61-IBM_702.jpg',
    description:
      "Argile verte 100% naturelle idéale pour les soins du visage et du corps. Purifie et reminéralise la peau.",
    specs: ['Origine: France', 'Granulométrie: fine', 'Usage: masques, cataplasmes'],
  },
  {
    id: 2,
    name: 'Argile Blanche Kaolin',
    slug: 'argile-blanche',
    category: 'cosmetique',
    price: 42,
    rating: 4.8,
    image: '/images/argile-blanche.jpg',
    description:
      "Argile blanche douce et apaisante, recommandée pour les peaux sensibles et sèches.",
    specs: ['Origine: Tunisie', 'Granulométrie: ultra-fine', 'Usage: masques, shampoings secs'],
  },
  {
    id: 3,
    name: 'Argile Rouge',
    slug: 'argile-rouge',
    category: 'artisanale',
    price: 55,
    rating: 4.3,
    image: '/images/argile-rouge.jpg',
    description:
      "Argile riche en oxyde de fer, idéale pour les soins bonne mine et pour la poterie artisanale.",
    specs: ['Origine: Maroc', 'Cuisson: 980-1040°C', 'Usage: modelage, soin'],
  },
  {
    id: 4,
    name: 'Kit Poterie Débutant',
    slug: 'kit-poterie',
    category: 'outils',
    price: 135,
    rating: 4.7,
    image: '/images/kit-poterie.jpg',
    description:
      "Kit complet pour débuter: ébauchoirs, mirettes, fil à couper, éponge, aiguille, etc.",
    specs: ['10 outils', 'Étui en toile', 'Guide inclus'],
  },
  {
    id: 5,
    name: 'alouchh',
    slug: 'argile-jaune',
    category: 'cosmetique',
    price: 38,
    rating: 4.6,
    image: '/images/argile-jaune.jpg',
    description:
      "Argile jaune revitalisante, apporte éclat et douceur à la peau.",
    specs: ['Origine: France', 'Peaux ternes', 'Usage: masques'],
  },
  {
    id: 6,
    name: 'Tour de Potier Compact',
    slug: 'tour-potier',
    category: 'outils',
    price: 280,
    rating: 4.9,
    image: '/images/tour-potier.jpg',
    description:
      "Petit tour de potier électrique pour ateliers et particuliers. Vitesse variable.",
    specs: ['Moteur 250W', 'Plateau 18cm', 'Pédale incluse'],
  },
  
];

export const formations = [
  {
    id: 1,
    title: 'Initiation à la Poterie',
    slug: 'initiation-poterie',
    duration: '2 jours',
    price: 750,
    format: 'Présentiel',
    maxParticipants: 8,
    startDate: '2025-02-15',
    image: '/images/630px-BRL61-IBM_702.jpg',
    description:
      "Découvrez les bases: pincé, colombin, plaque. Réalisez vos premières pièces.",
    agenda: ['Jour 1: Techniques de base', 'Jour 2: Finition et émaillage'],
  },
  {
    id: 2,
    title: 'Modelage Avancé',
    slug: 'modelage-avance',
    duration: '5 jours',
    price: 1750,
    format: 'Présentiel',
    maxParticipants: 6,
    startDate: '2025-03-01',
    image: '/images/thumb-1920-1326329.png',
    description:
      "Perfectionnez vos gestes: tournage, assemblage complexe, textures et engobes.",
    agenda: ['J1-2: Tournage', 'J3: Assemblage', 'J4: Textures', 'J5: Émaillage'],
  },
  {
    id: 3,
    title: 'Céramique en Ligne',
    slug: 'ceramique-en-ligne',
    duration: '4 semaines',
    price: 590,
    format: 'En ligne',
    maxParticipants: 50,
    startDate: '2025-02-01',
    image: '/images/sDOhvW.jpg',
    description:
      "Programme à distance avec vidéos, lives et corrections personnalisées.",
    agenda: ['S1: Bases', 'S2: Formes', 'S3: Décors', 'S4: Finitions'],
  },
 
];