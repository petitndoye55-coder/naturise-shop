// ─────────────────────────────────────────────────────────────
// CATALOGUE NATURISE — produits d'exemple, à remplacer.
// Pour chaque produit, modifiez simplement les champs :
//   id        : identifiant unique (sans espace ni accent)
//   nom       : nom affiché
//   marque    : marque affichée au-dessus du nom
//   categorie : une des clés de CATEGORIES ci-dessous
//   format    : contenance (ex. "60 gélules", "30 ml")
//   prix      : prix en FCFA (nombre, sans espace)
//   ancienPrix: prix barré si promotion (sinon supprimez la ligne)
//   image     : nom du fichier image dans le dossier du site
//   stock     : true = en stock, false = rupture
//   vedette   : true pour l'afficher dans "Vedettes"
// ─────────────────────────────────────────────────────────────

window.CATEGORIES = {
  'vitamines-complements': 'Vitamines & compléments',
  'nutrition-sportive': 'Nutrition sportive',
  'aromatherapie': 'Aromathérapie',
  'soins-de-la-peau': 'Soins de la peau',
};

window.PRODUITS = [
  { id: 'moringa-bio-gelules', nom: 'Moringa Bio Énergie & Vitalité', marque: 'Naturise', categorie: 'vitamines-complements', format: '90 gélules', prix: 8500, image: 'moringa.jpeg', stock: true, vedette: true },
  { id: 'vitamine-c-1000', nom: 'Vitamine C 1000 mg Immunité', marque: 'VitaSun', categorie: 'vitamines-complements', format: '60 comprimés', prix: 7900, ancienPrix: 9500, image: 'supplements.jpeg', stock: true },
  { id: 'magnesium-b6', nom: 'Magnésium Marin + B6 Anti-fatigue', marque: 'VitaSun', categorie: 'vitamines-complements', format: '60 gélules', prix: 9200, image: 'gamme-vitamines.webp', stock: true },
  { id: 'omega-3', nom: 'Oméga 3 Huile de Poisson Pure', marque: 'OceaNutri', categorie: 'vitamines-complements', format: '120 capsules', prix: 12500, image: 'supplements.jpeg', stock: true, vedette: true },
  { id: 'multivitamines-femme', nom: 'Multivitamines Femme Équilibre', marque: 'Naturise', categorie: 'vitamines-complements', format: '30 comprimés', prix: 10900, image: 'gamme-vitamines.webp', stock: false },
  { id: 'whey-vanille', nom: 'Whey Protéine Saveur Vanille', marque: 'FitAfrica', categorie: 'nutrition-sportive', format: '1 kg', prix: 24900, ancienPrix: 27500, image: 'gamme-nutrition.webp', stock: true, vedette: true },
  { id: 'bcaa-recup', nom: 'BCAA Récupération Musculaire', marque: 'FitAfrica', categorie: 'nutrition-sportive', format: '300 g', prix: 15900, image: 'gamme-nutrition.webp', stock: true },
  { id: 'barres-proteinees', nom: 'Barres Protéinées Cacahuète x12', marque: 'FitAfrica', categorie: 'nutrition-sportive', format: '12 x 45 g', prix: 11500, image: 'gamme-nutrition.webp', stock: true },
  { id: 'huile-lavande', nom: 'Huile Essentielle de Lavande Vraie', marque: 'AromaTerra', categorie: 'aromatherapie', format: '10 ml', prix: 5900, image: 'aroma-oil.jpeg', stock: true, vedette: true },
  { id: 'huile-tea-tree', nom: 'Huile Essentielle Tea Tree Purifiante', marque: 'AromaTerra', categorie: 'aromatherapie', format: '10 ml', prix: 5500, ancienPrix: 6500, image: 'gamme-aroma.webp', stock: true },
  { id: 'huile-eucalyptus', nom: 'Huile Essentielle Eucalyptus Respiration', marque: 'AromaTerra', categorie: 'aromatherapie', format: '10 ml', prix: 5200, image: 'aroma-oil.jpeg', stock: true },
  { id: 'serum-eclat', nom: 'Sérum Éclat Vitamine C Anti-taches', marque: 'SkinLab', categorie: 'soins-de-la-peau', format: '30 ml', prix: 14900, image: 'skin-science.jpeg', stock: true, vedette: true },
  { id: 'creme-karite', nom: 'Crème Hydratante Karité & Aloe', marque: 'Naturise', categorie: 'soins-de-la-peau', format: '50 ml', prix: 7500, image: 'gamme-soins.webp', stock: true },
  { id: 'gel-nettoyant', nom: 'Gel Nettoyant Doux Peaux Mixtes', marque: 'SkinLab', categorie: 'soins-de-la-peau', format: '200 ml', prix: 8900, ancienPrix: 10500, image: 'skin-science.jpeg', stock: true },
  { id: 'ecran-solaire', nom: 'Écran Solaire SPF 50 Toucher Sec', marque: 'SkinLab', categorie: 'soins-de-la-peau', format: '50 ml', prix: 11900, image: 'gamme-soins.webp', stock: true },
];
