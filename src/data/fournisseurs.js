export const fournisseurs = [
  {
    code: "FRS001",
    nom: "Lenovo Maroc",
    categorie: "Informatique",
    ice: "001112223000011",
    contact: "Hamza Berrada",
    telephone: "0522 98 76 54",
    email: "ventes@lenovo-maroc.ma",
    ville: "Casablanca",
    adresse: "Casanearshore, Shore 7",
    marques: ["Lenovo"],
    delaiLivraison: 7,
    modePaiement: "Virement",
    delaiPaiement: 60,
    note: 4.5,
    actif: true
  },
  {
    code: "FRS002",
    nom: "Disway",
    categorie: "Distribution IT",
    ice: "002223334000022",
    contact: "Salma Chraibi",
    telephone: "0522 67 89 00",
    email: "commercial@disway.ma",
    ville: "Casablanca",
    adresse: "Zone industrielle Aïn Sebaâ",
    marques: ["HP", "Dell", "Samsung"],
    delaiLivraison: 3,
    modePaiement: "Effet de commerce",
    delaiPaiement: 90,
    note: 4.8,
    actif: true
  },
  {
    code: "FRS003",
    nom: "Logi Distribution",
    categorie: "Périphériques",
    ice: "003334445000033",
    contact: "Yassine Kettani",
    telephone: "0537 71 22 33",
    email: "contact@logidistrib.ma",
    ville: "Rabat",
    adresse: "Avenue Annakhil, Hay Riad",
    marques: ["Logitech"],
    delaiLivraison: 5,
    modePaiement: "Chèque",
    delaiPaiement: 45,
    note: 4.0,
    actif: true
  },
  {
    code: "FRS004",
    nom: "NetPro Solutions",
    categorie: "Réseau",
    ice: "004445556000044",
    contact: "Imane Fassi",
    telephone: "0539 34 56 78",
    email: "info@netpro.ma",
    ville: "Tanger",
    adresse: "Tanger Free Zone, Lot 42",
    marques: ["Cisco", "TP-Link"],
    delaiLivraison: 10,
    modePaiement: "Virement",
    delaiPaiement: 60,
    note: 3.7,
    actif: true
  },
  {
    code: "FRS005",
    nom: "Data Storage Maghreb",
    categorie: "Stockage",
    ice: "005556667000055",
    contact: "Khalid Amrani",
    telephone: "0524 30 11 22",
    email: "ventes@dsmaghreb.ma",
    ville: "Marrakech",
    adresse: "Quartier industriel Sidi Ghanem",
    marques: ["Seagate"],
    delaiLivraison: 8,
    modePaiement: "Virement",
    delaiPaiement: 30,
    note: 3.2,
    actif: true
  },
  {
    code: "FRS006",
    nom: "Papeterie Centrale",
    categorie: "Bureautique",
    ice: "006667778000066",
    contact: "Mounia Saidi",
    telephone: "0535 65 43 21",
    email: "commandes@papeterie-centrale.ma",
    ville: "Fès",
    adresse: "Route d'Imouzzer, km 2",
    marques: ["Generic"],
    delaiLivraison: 2,
    modePaiement: "Espèces",
    delaiPaiement: 0,
    note: 4.2,
    actif: false
  }
];

// Déterminer le statut du fournisseur
export const getStatutFournisseur = (fournisseur) => {
  if (!fournisseur.actif) return "Inactif";
  if (fournisseur.note >= 4.5) return "Partenaire privilégié";
  if (fournisseur.note < 3.5) return "À surveiller";
  return "Actif";
};

// Articles du catalogue fournis par ce fournisseur (selon la marque)
export const getArticlesFournisseur = (fournisseur, articles) => {
  return articles.filter(a => fournisseur.marques.includes(a.marque));
};
