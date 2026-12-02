export const appInfo = {
  name: 'Clarté',
  tagline: 'Vos réflexions, protégées. Votre parcours, guidé.',
  user: {
    prenom: 'Camille',
    initiales: 'CA',
    plan: 'Essai Premium',
    joursRestants: 5,
  },
};

export const progression = {
  pourcentage: 68,
  etapeActuelle: 7,
  etapesTotales: 12,
  serieJours: 9,
  notesPrivees: 14,
  reponsesIA: 6,
};

export const questionDuJour = {
  id: 'q7',
  categorie: 'Clarité intérieure',
  titre: 'Qu’est-ce qui demande vraiment votre attention aujourd’hui ?',
  description:
    'Prenez un instant. Choisissez la réponse qui résonne le plus — vos notes restent chiffrées sur cet appareil.',
  options: [
    { id: 'a', label: 'Une décision professionnelle en suspens' },
    { id: 'b', label: 'Une relation qui évolue' },
    { id: 'c', label: 'Un besoin de recentrage personnel' },
    { id: 'd', label: 'Un projet créatif à débloquer' },
  ],
};

export const notesPrivees = [
  {
    id: 'n1',
    titre: 'Matinée calme',
    extrait: 'Je me sens plus ancré après la session d’hier…',
    date: 'Aujourd’hui',
    verrouille: true,
  },
  {
    id: 'n2',
    titre: 'Décision en cours',
    extrait: 'Les options A et B ont chacune un coût émotionnel…',
    date: 'Hier',
    verrouille: true,
  },
  {
    id: 'n3',
    titre: 'Intention de la semaine',
    extrait: 'Protéger mon énergie le soir, sans culpabilité.',
    date: 'Lun.',
    verrouille: true,
  },
];

export const insightIA = {
  titre: 'Insight personnalisé',
  texte:
    'Votre parcours révèle une recherche de stabilité avant l’action. Continuer à noter ce qui vous apaise pourrait clarifier la prochaine étape.',
  confiance: 92,
  modele: 'Réponse générée localement anonymisée',
};

export const etapesParcours = [
  { id: 1, label: 'Accueil', done: true },
  { id: 2, label: 'Intention', done: true },
  { id: 3, label: 'Valeurs', done: true },
  { id: 4, label: 'Obstacles', done: true },
  { id: 5, label: 'Ressources', done: true },
  { id: 6, label: 'Priorités', done: true },
  { id: 7, label: 'Focus du jour', done: false, active: true },
  { id: 8, label: 'Profondeur', done: false },
  { id: 9, label: 'Alignement', done: false },
  { id: 10, label: 'Plan', done: false },
  { id: 11, label: 'Ancrage', done: false },
  { id: 12, label: 'Synthèse', done: false },
];

export const statsVisuelles = [
  { label: 'Progression', valeur: '68%', accent: '#00C9FF' },
  { label: 'Série', valeur: '9 j', accent: '#92FE9D' },
  { label: 'Notes', valeur: '14', accent: '#40E0D0' },
  { label: 'Insights IA', valeur: '6', accent: '#007BFF' },
];

export const images = {
  hero: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
  securite:
    'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&w=900&q=80',
  ia: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  notes:
    'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80',
  mobile:
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80',
};

export const liensFooter = {
  legal: [
    { label: 'Mentions légales', href: '#' },
    { label: 'Confidentialité RGPD', href: '#' },
    { label: 'Conditions', href: '#' },
    { label: 'Exporter mes données', href: '#' },
  ],
  social: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'X', href: '#' },
  ],
};

export const navItems = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'notes', label: 'Notes' },
  { id: 'compte', label: 'Compte' },
];
