// Données locales de démonstration pour l'interface d'administration.
// ADMIN_PRIVATE contient les informations réservées aux administrateurs
// autorisés — elles ne sont JAMAIS exposées dans les pages publiques.

export const ADMIN_USER = {
  name: "Caroline N.",
  role: "Administratrice principale",
  email: "caroline.n@destination-canada.example",
};

// Informations privées jointes aux profils publics (MEMBERS) côté admin.
export const ADMIN_PRIVATE = {
  "awa-d": {
    nom: "Diallo", prenom: "Awa",
    email: "awa.diallo@exemple.com", phone: "+225 07 44 12 08",
    registeredAt: "2025-03-04T09:12:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: true, other: false },
    consentHistory: [
      { at: "04/03/2025 · 09:20", action: "Partage « Numéro de téléphone » activé" },
      { at: "04/03/2025 · 09:20", action: "Partage « Adresse e-mail » activé" },
    ],
  },
  "yannick-k": {
    nom: "Kamdem", prenom: "Yannick",
    email: "y.kamdem@exemple.com", phone: "+237 6 90 55 41 20",
    registeredAt: "2025-02-18T14:30:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: false, other: false },
    consentHistory: [
      { at: "18/02/2025 · 14:35", action: "Partage « Numéro de téléphone » activé" },
    ],
  },
  "fatou-s": {
    nom: "Sow", prenom: "Fatou",
    email: "fatou.sow@exemple.com", phone: "+221 77 210 34 89",
    registeredAt: "2025-05-02T11:04:00",
    accountStatus: "actif", profileStatus: "en_attente",
    consentGrants: { phone: false, email: true, other: false },
    consentHistory: [],
  },
  "marc-andre-l": {
    nom: "Lefebvre", prenom: "Marc-André",
    email: "ma.lefebvre@exemple.com", phone: "+33 6 12 88 45 30",
    registeredAt: "2025-01-22T18:47:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: true, other: true },
    consentHistory: [
      { at: "22/01/2025 · 18:50", action: "Partage « Autre coordonnée » activé" },
    ],
  },
  "nadia-b": {
    nom: "Bennis", prenom: "Nadia",
    email: "nadia.bennis@exemple.com", phone: "+212 6 63 20 17 55",
    registeredAt: "2025-04-11T08:26:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: false, email: true, other: false },
    consentHistory: [
      { at: "02/05/2025 · 10:14", action: "Partage « Numéro de téléphone » désactivé" },
    ],
  },
  "serge-t": {
    nom: "Tchoupo", prenom: "Serge",
    email: "s.tchoupo@exemple.com", phone: "+237 6 77 90 12 46",
    registeredAt: "2024-12-09T16:55:00",
    accountStatus: "suspendu", profileStatus: "masque",
    consentGrants: { phone: false, email: false, other: false },
    consentHistory: [],
  },
  "clarisse-m": {
    nom: "Marchand", prenom: "Clarisse",
    email: "c.marchand@exemple.com", phone: "+32 470 22 61 90",
    registeredAt: "2025-05-19T13:38:00",
    accountStatus: "actif", profileStatus: "en_attente",
    consentGrants: { phone: false, email: true, other: false },
    consentHistory: [],
  },
  "ibrahim-d": {
    nom: "Diarra", prenom: "Ibrahim",
    email: "ibrahim.diarra@exemple.com", phone: "+223 76 45 09 31",
    registeredAt: "2025-03-27T10:15:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: false, other: false },
    consentHistory: [],
  },
  "elodie-r": {
    nom: "Roy", prenom: "Élodie",
    email: "elodie.roy@exemple.com", phone: "+1 514 220 87 43",
    registeredAt: "2024-11-30T19:02:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: true, other: false },
    consentHistory: [
      { at: "30/11/2024 · 19:05", action: "Partage « Numéro de téléphone » activé" },
      { at: "30/11/2024 · 19:05", action: "Partage « Adresse e-mail » activé" },
    ],
  },
  "kofi-a": {
    nom: "Asante", prenom: "Kofi",
    email: "kofi.asante@exemple.com", phone: "+233 24 551 70 12",
    registeredAt: "2025-04-25T15:44:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: false, email: true, other: true },
    consentHistory: [],
  },
  "mariam-c": {
    nom: "Chaabane", prenom: "Mariam",
    email: "m.chaabane@exemple.com", phone: "+216 98 340 27 61",
    registeredAt: "2025-06-01T09:58:00",
    accountStatus: "actif", profileStatus: "en_attente",
    consentGrants: { phone: false, email: false, other: false },
    consentHistory: [],
  },
  "jean-paul-n": {
    nom: "Nkurunziza", prenom: "Jean-Paul",
    email: "jp.nkurunziza@exemple.com", phone: "+250 788 40 19 26",
    registeredAt: "2025-02-08T12:20:00",
    accountStatus: "desactive", profileStatus: "refuse",
    consentGrants: { phone: false, email: false, other: false },
    consentHistory: [],
  },
  "brice-n": {
    nom: "Ngounou", prenom: "Brice",
    email: "brice.ngounou@exemple.com", phone: "+237 6 94 22 76 10",
    registeredAt: "2025-05-27T08:40:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: true, other: false },
    consentHistory: [
      { at: "27/05/2025 · 08:44", action: "Partage « Numéro de téléphone » activé" },
      { at: "27/05/2025 · 08:44", action: "Partage « Adresse e-mail » activé" },
    ],
  },
  "sandrine-m": {
    nom: "Mbele", prenom: "Sandrine",
    email: "sandrine.mbele@exemple.com", phone: "+237 6 77 51 83 24",
    registeredAt: "2025-04-19T17:26:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: false, email: true, other: false },
    consentHistory: [
      { at: "19/04/2025 · 17:30", action: "Partage « Adresse e-mail » activé" },
    ],
  },
  "rodolphe-e": {
    nom: "Etoundi", prenom: "Rodolphe",
    email: "r.etoundi@exemple.com", phone: "+237 6 96 14 52 08",
    registeredAt: "2025-03-15T13:02:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: false, other: true },
    consentHistory: [
      { at: "15/03/2025 · 13:06", action: "Partage « Numéro de téléphone » activé" },
    ],
  },
  "vanessa-t": {
    nom: "Tanyi", prenom: "Vanessa",
    email: "vanessa.tanyi@exemple.com", phone: "+237 6 71 28 64 90",
    registeredAt: "2025-06-03T10:48:00",
    accountStatus: "actif", profileStatus: "en_attente",
    consentGrants: { phone: false, email: true, other: false },
    consentHistory: [],
  },
  "christian-f": {
    nom: "Fotsing", prenom: "Christian",
    email: "christian.fotsing@exemple.com", phone: "+237 6 90 37 46 55",
    registeredAt: "2025-01-30T15:57:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: false, other: false },
    consentHistory: [],
  },
  "merveille-k": {
    nom: "Kengne", prenom: "Merveille",
    email: "merveille.kengne@exemple.com", phone: "+237 6 55 92 10 71",
    registeredAt: "2025-05-08T09:34:00",
    accountStatus: "actif", profileStatus: "visible",
    consentGrants: { phone: true, email: true, other: false },
    consentHistory: [
      { at: "08/05/2025 · 09:38", action: "Partage « Numéro de téléphone » activé" },
      { at: "08/05/2025 · 09:38", action: "Partage « Adresse e-mail » activé" },
    ],
  },
};

// Demandes de coordonnées — mêmes structures que le parcours membre.
export const ADMIN_REQUESTS = [
  {
    id: "ADM-REQ-001",
    requesterId: "fatou-s", targetId: "marc-andre-l",
    createdAt: "2025-06-19T09:12:00", amount: 10000,
    paymentMethod: "orange_money", payerPhone: "77 210 34 89",
    paymentStatus: "en_attente", processingStatus: "en_attente", paidAt: null,
  },
  {
    id: "ADM-REQ-002",
    requesterId: "kofi-a", targetId: "elodie-r",
    createdAt: "2025-06-17T15:40:00", amount: 10000,
    paymentMethod: "mtn_momo", payerPhone: "24 551 70 12",
    paymentStatus: "confirme", processingStatus: "en_traitement",
    paidAt: "2025-06-17T15:47:00",
  },
  {
    id: "ADM-REQ-003",
    requesterId: "ibrahim-d", targetId: "nadia-b",
    createdAt: "2025-06-14T11:22:00", amount: 10000,
    paymentMethod: "orange_money", payerPhone: "76 45 09 31",
    paymentStatus: "confirme", processingStatus: "envoyees",
    paidAt: "2025-06-14T11:30:00",
  },
  {
    id: "ADM-REQ-004",
    requesterId: "mariam-c", targetId: "kofi-a",
    createdAt: "2025-06-12T20:05:00", amount: 10000,
    paymentMethod: "mtn_momo", payerPhone: "98 340 27 61",
    paymentStatus: "echoue", processingStatus: "en_attente", paidAt: null,
  },
  {
    id: "ADM-REQ-005",
    requesterId: "yannick-k", targetId: "clarisse-m",
    createdAt: "2025-06-09T08:14:00", amount: 10000,
    paymentMethod: "orange_money", payerPhone: "6 90 55 41 20",
    paymentStatus: "confirme", processingStatus: "envoyees",
    paidAt: "2025-06-09T08:21:00",
  },
  {
    id: "ADM-REQ-006",
    requesterId: "nadia-b", targetId: "awa-d",
    createdAt: "2025-06-05T17:33:00", amount: 10000,
    paymentMethod: null, payerPhone: "",
    paymentStatus: "annule", processingStatus: "en_attente", paidAt: null,
  },
];

// Transactions — références internes plateforme uniquement.
// La référence opérateur sera fournie par le backend (champ prévu, vide).
export const ADMIN_TRANSACTIONS = [
  { id: "TX-2025-0006", requestId: "ADM-REQ-001", memberId: "fatou-s", operator: "orange_money", amount: 10000, at: "2025-06-19T09:14:00", status: "en_attente", operatorRef: null },
  { id: "TX-2025-0005", requestId: "ADM-REQ-002", memberId: "kofi-a", operator: "mtn_momo", amount: 10000, at: "2025-06-17T15:47:00", status: "confirme", operatorRef: null },
  { id: "TX-2025-0004", requestId: "ADM-REQ-003", memberId: "ibrahim-d", operator: "orange_money", amount: 10000, at: "2025-06-14T11:30:00", status: "confirme", operatorRef: null },
  { id: "TX-2025-0003", requestId: "ADM-REQ-004", memberId: "mariam-c", operator: "mtn_momo", amount: 10000, at: "2025-06-12T20:07:00", status: "echoue", operatorRef: null },
  { id: "TX-2025-0002", requestId: "ADM-REQ-005", memberId: "yannick-k", operator: "orange_money", amount: 10000, at: "2025-06-09T08:21:00", status: "confirme", operatorRef: null },
  { id: "TX-2025-0001", requestId: "ADM-REQ-006", memberId: "nadia-b", operator: "orange_money", amount: 10000, at: "2025-06-05T17:35:00", status: "annule", operatorRef: null },
];

export const ADMIN_REPORTS = [
  {
    id: "SIG-001", reportedId: "serge-t", reporterId: "clarisse-m",
    motif: "Contenu inapproprié",
    description: "La présentation du profil contient des propos hors sujet et des coordonnées personnelles visibles.",
    at: "2025-06-16T10:12:00", status: "en_cours", note: "",
  },
  {
    id: "SIG-002", reportedId: "jean-paul-n", reporterId: "mariam-c",
    motif: "Profil suspect",
    description: "Plusieurs incohérences entre les diplômes déclarés et l'expérience affichée.",
    at: "2025-06-13T14:48:00", status: "nouveau", note: "",
  },
  {
    id: "SIG-003", reportedId: "kofi-a", reporterId: "nadia-b",
    motif: "Comportement",
    description: "Échanges insistants après refus, demande répétée de coordonnées hors plateforme.",
    at: "2025-06-08T09:30:00", status: "traite",
    note: "Avertissement envoyé au membre le 10/06.",
  },
  {
    id: "SIG-004", reportedId: "clarisse-m", reporterId: "fatou-s",
    motif: "Erreur de signalement",
    description: "Signalement envoyé par erreur lors de la consultation du profil.",
    at: "2025-06-04T16:20:00", status: "rejete",
    note: "Aucun manquement constaté.",
  },
];

export const ADMIN_ACTIVITY = [
  { id: "act-1", admin: "Caroline N.", action: "Signalement traité", target: "SIG-003 — Kofi A.", at: "2025-06-10T11:20:00", reason: "Avertissement envoyé au membre" },
  { id: "act-2", admin: "Caroline N.", action: "Profil masqué", target: "Serge T.", at: "2025-06-09T15:44:00", reason: "Signalement SIG-001 en cours d'examen" },
  { id: "act-3", admin: "Caroline N.", action: "Compte suspendu", target: "Serge T.", at: "2025-06-09T15:40:00", reason: "Contenu inapproprié signalé" },
  { id: "act-4", admin: "David M.", action: "Profil refusé", target: "Jean-Paul N.", at: "2025-05-28T10:05:00", reason: "Informations non conformes après vérification" },
  { id: "act-5", admin: "David M.", action: "Consultation des informations privées", target: "Marc-André L.", at: "2025-05-22T09:17:00", reason: "Traitement d'une demande de coordonnées" },
];

export const ADMIN_NOTIFICATIONS = [
  { id: "anotif-1", type: "report", title: "Nouveau signalement", message: "SIG-002 concerne le profil de Jean-Paul N.", at: "2025-06-13T14:50:00", read: false },
  { id: "anotif-2", type: "payment", title: "Paiement confirmé", message: "TX-2025-0005 — 10 000 FCFA via MTN Mobile Money.", at: "2025-06-17T15:48:00", read: false },
  { id: "anotif-3", type: "member", title: "Nouvelle inscription", message: "Mariam C. (Tunis, Tunisie) a créé son compte.", at: "2025-06-01T10:05:00", read: true },
];

// Séries pour les graphiques de la vue d'ensemble (agrégats locaux).
export const ADMIN_SERIES = {
  "7": [
    { label: "J-6", inscriptions: 1, demandes: 1, paiements: 1 },
    { label: "J-5", inscriptions: 0, demandes: 0, paiements: 0 },
    { label: "J-4", inscriptions: 2, demandes: 1, paiements: 0 },
    { label: "J-3", inscriptions: 1, demandes: 1, paiements: 1 },
    { label: "J-2", inscriptions: 0, demandes: 1, paiements: 1 },
    { label: "J-1", inscriptions: 1, demandes: 0, paiements: 1 },
    { label: "Auj.", inscriptions: 1, demandes: 1, paiements: 1 },
  ],
  "30": [
    { label: "S1", inscriptions: 3, demandes: 2, paiements: 1 },
    { label: "S2", inscriptions: 2, demandes: 1, paiements: 1 },
    { label: "S3", inscriptions: 4, demandes: 3, paiements: 2 },
    { label: "S4", inscriptions: 3, demandes: 2, paiements: 2 },
  ],
  "90": [
    { label: "Avr.", inscriptions: 8, demandes: 4, paiements: 3 },
    { label: "Mai", inscriptions: 11, demandes: 6, paiements: 4 },
    { label: "Juin", inscriptions: 9, demandes: 8, paiements: 5 },
  ],
};
