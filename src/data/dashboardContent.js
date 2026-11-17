import {
  Bell,
  Bookmark,
  Clock,
  FileText,
  Heart,
  LayoutDashboard,
  Mail,
  Settings,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { ROUTES } from "../routes/routes";

export const DASH_NAV = [
  { to: ROUTES.dashboard, label: "Vue d'ensemble", icon: LayoutDashboard, end: true },
  { to: ROUTES.dashboardProfile, label: "Mon profil", icon: User },
  { to: ROUTES.dashboardViewed, label: "Profils consultés", icon: Users },
  { to: ROUTES.dashboardLikes, label: "Mes likes", icon: Heart },
  { to: ROUTES.dashboardFavorites, label: "Mes favoris", icon: Bookmark },
  { to: ROUTES.dashboardRequests, label: "Demandes de coordonnées", icon: FileText },
  { to: ROUTES.dashboardHistory, label: "Historique", icon: Clock },
  { to: ROUTES.dashboardNotifications, label: "Notifications", icon: Bell },
  { to: ROUTES.dashboardSettings, label: "Paramètres", icon: Settings },
];

export const REQUEST_DETAIL_NOTE =
  "Les coordonnées ne sont jamais affichées sur la plateforme : après paiement confirmé, les coordonnées que le membre a autorisées sont transmises par e-mail, et le membre en est notifié.";

export const NOTIF_TYPES = {
  request_received: { icon: Mail },
  payment: { icon: Wallet },
  contact: { icon: ShieldCheck },
  account: { icon: UserPlus },
  info: { icon: Bell },
};

export const HISTORY_ICONS = {
  view: "Vue",
  like: "Like",
  unlike: "Like retiré",
  favorite: "Favori",
  unfavorite: "Favori retiré",
  request: "Demande",
  payment_ok: "Paiement",
  payment_ko: "Paiement",
  contact: "Coordonnées",
  account: "Compte",
};

export const SETTINGS_TEXT = {
  passwordTitle: "Modifier le mot de passe",
  passwordNote:
    "Démonstration frontend — la modification réelle sera reliée au compte sur le serveur.",
  accountTitle: "Gestion du compte",
  deactivateLabel: "Désactiver mon compte",
  deactivateText:
    "La désactivation masque votre profil des autres membres et suspend votre compte. Vous pourrez le réactiver en vous reconnectant — vos données sont conservées.",
  deleteLabel: "Supprimer mon compte",
  deleteText:
    "La suppression est définitive : votre compte, votre profil et vos données seront effacés. Cette action ne peut pas être annulée.",
  confirmDeactivateTitle: "Désactiver le compte ?",
  confirmDeactivateText:
    "Votre profil sera masqué et votre compte suspendu, mais vos données seront conservées. Vous pourrez réactiver votre compte plus tard.",
  confirmDeleteTitle: "Supprimer définitivement le compte ?",
  confirmDeleteText:
    "Cette action est irréversible : votre compte, votre profil et vos données seront supprimés.",
  confirmDemoNote:
    "Démonstration frontend — aucune action n'est réellement exécutée à ce stade.",
  privacyTitle: "Confidentialité — partage des coordonnées",
};
