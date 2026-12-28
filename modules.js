// LES MODULES DE CROPCYCLE, tels que la page les présente.
//
// Ajouter un module, ou annoncer qu'il est prêt : modifier ce fichier seulement.
// La page en tire tout le reste : la carte du module dans « Les modules », sa section
// détaillée (si etat vaut "pret"), la case à cocher du formulaire de la bêta et le lien du menu.
//
// Champs d'un module :
//   cle      un mot sans espace ni accent (sert d'ancre : #module-cle)
//   nom      le nom affiché, le même que dans le bandeau de droite du logiciel
//   icone    le dessin du bandeau du logiciel (Static/bandeau.js, ICONES_BANDEAU), en chemins SVG 24 x 24
//   etat     "pret" (dans la bêta) ou "a-venir" (annoncé, sans date)
//   phrase   ce que le module fait, en une phrase
//   points   trois ou quatre points précis (seulement pour un module prêt)
//   capture  le fichier de la capture d'écran (facultatif), et legende pour la décrire
//   titre    le titre de sa section détaillée (facultatif ; sinon le nom)

const MODULES = [
  {
    cle: "engrais", nom: "Engrais", etat: "pret",
    icone: '<path d="M7 4h10l-1 4H8z"/><path d="M8 8l-2 12h12L16 8"/><path d="M10 13h4"/><path d="M12 11v4"/>',
        phrase: "Prépare votre commande d'engrais de fond et d'azote à partir du plan, jusqu'au bon de commande.",
    points: [
      "Engrais de fond calculés à partir de vos analyses de sol",
      "Azote : prévision d'achat par culture et par passage (ce n'est pas un plan de fumure)",
      "Votre liste d'engrais, avec vos prix et vos stocks",
      "Bons de commande et de livraison en PDF ou Excel"
    ],
    capture: "module-engrais.jpg",
    legende: "Onglet Azote (exploitation fictive)."
  },
  {
    cle: "paille", nom: "Paille", etat: "pret",
    icone: '<path d="M7 21l5-9 5 9"/><path d="M12 12V3"/><path d="M9 6l3 2 3-2"/><path d="M9 9.5l3 2 3-2"/><path d="M6 13h12"/>',
        phrase: "Compare, parcelle par parcelle, la vente de la paille et son intérêt pour le sol.",
    points: [
      "Gain à l'hectare selon votre prix de vente",
      "Proposition selon la richesse du sol, que vous pouvez suivre ou non",
      "Phosphore et potasse exportés repris dans les engrais de l'année suivante"
    ],
    capture: "module-paille.jpg",
    legende: "Écran Paille (exploitation fictive)."
  },
  {
    cle: "intermediaire", nom: "Culture intermédiaire", etat: "pret",
    icone: '<path d="M4 20h16"/><path d="M8 20c0-4 1.5-7 4-9"/><path d="M12 11c0-3 2-5 6-5 0 3-2 5-6 5z"/><path d="M12 14c0-2.5-2-4.5-5-4.5 0 2.5 2 4.5 5 4.5z"/>',
        phrase: "Choisit le couvert à semer avant chaque culture et calcule la dose et le coût.",
    points: [
      "Mélanges composés espèce par espèce",
      "Proposition du couvert le moins cher ou le plus riche en azote",
      "Coût réel, déduction faite de l'azote restitué",
      "Bon de commande et feuille de semis"
    ],
    capture: "module-couverts.jpg",
    legende: "Écran Culture intermédiaire (exploitation fictive)."
  },
  {
    cle: "recapitulatif", nom: "Récapitulatif et exports", etat: "pret",
    icone: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10h7"/><path d="M8.5 13.5h7"/><path d="M8.5 17h4"/>',
    phrase: "Réunit le plan et tous les modules sur une page, exportable en PDF ou Excel."
  },
  {
    cle: "semences", nom: "Semences", etat: "a-venir",
    icone: '<path d="M12 3c3 3 4 6 4 9a4 4 0 0 1-8 0c0-3 1-6 4-9z"/><path d="M12 9v8"/>',
    phrase: "Variétés, densités et quantités de semences à commander."
  },
  {
    cle: "travaux", nom: "Travaux", etat: "a-venir",
    icone: '<path d="M3 21h18"/><path d="M5 21V11l7-5 7 5v10"/><path d="M9 21v-6h6v6"/>',
    phrase: "Calendrier des chantiers de la campagne."
  }
];
