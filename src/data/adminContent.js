import {
  Activity,
  Bell,
  FileText,
  Flag,
  LayoutDashboard,
  Settings,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { ROUTES } from "../routes/routes";

export const ADMIN_NAV = [
  { to: ROUTES.admin, label: "Vue d'ensemble", icon: LayoutDashboard, end: true },
  { to: ROUTES.adminMembers, label: "Membres", icon: Users },
  { to: ROUTES.adminProfiles, label: "Profils", icon: UserCheck },
  { to: ROUTES.adminRequests, label: "Demandes", icon: FileText },
  { to: ROUTES.adminPayments, label: "Paiements", icon: Wallet },
  { to: ROUTES.adminReports, label: "Signalements", icon: Flag },
  { to: ROUTES.adminActivity, label: "Activité", icon: Activity },
  { to: ROUTES.adminSettings, label: "Paramètres", icon: Settings },
];

export const ACCOUNT_STATUSES = {
  actif: { label: "Actif", tone: "success" },
  suspendu: { label: "Suspendu", tone: "warn" },
  desactive: { label: "Désactivé", tone: "neutral" },
};

export const PROFILE_STATUSES = {
  en_attente: { label: "En attente", tone: "warn" },
  visible: { label: "Visible", tone: "success" },
  masque: { label: "Masqué", tone: "neutral" },
  refuse: { label: "Refusé", tone: "danger" },
};

export const REPORT_STATUSES = {
  nouveau: { label: "Nouveau", tone: "brand" },
  en_cours: { label: "En cours", tone: "warn" },
  traite: { label: "Traité", tone: "success" },
  rejete: { label: "Rejeté", tone: "neutral" },
};

export const ADMIN_NOTIF_ICON = { report: Flag, payment: Wallet, member: Users, info: Bell };

export const ADMIN_TEXT = {
  headerTitle: "Administration",
  privateNotice:
    "Ces informations sont réservées aux administrateurs autorisés. Leur consultation est journalisée.",
  confirmDefault:
    "Cette action administrative sera enregistrée dans le journal d'activité.",
  demoNotice:
    "Interface de démonstration — les actions sont appliquées aux données locales et journalisées. Le contrôle d'accès réel sera appliqué côté serveur.",
  paymentNote:
    "Aucun statut de paiement ne peut être modifié manuellement : la confirmation proviendra exclusivement de la vérification du prestataire via le backend.",
};
