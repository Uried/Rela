import { Route, Routes } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import AuthLayout from "../components/layout/AuthLayout";
import Access from "../pages/Access";
import MemberGate from "./MemberGate";
import Inscription from "../pages/Inscription";
import Connexion from "../pages/Connexion";
import CreerProfil from "../pages/CreerProfil";
import Decouvrir from "../pages/Decouvrir";
import ProfilDetail from "../pages/ProfilDetail";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import VueEnsemble from "../pages/dashboard/VueEnsemble";
import MonProfil from "../pages/dashboard/MonProfil";
import ProfilsConsultes from "../pages/dashboard/ProfilsConsultes";
import MesLikes from "../pages/dashboard/MesLikes";
import MesFavoris from "../pages/dashboard/MesFavoris";
import MesDemandes from "../pages/dashboard/MesDemandes";
import Historique from "../pages/dashboard/Historique";
import Notifications from "../pages/dashboard/Notifications";
import Parametres from "../pages/dashboard/Parametres";
import Paiement from "../pages/Paiement";
import AdminLayout from "../components/admin/AdminLayout";
import AdminVueEnsemble from "../pages/admin/AdminVueEnsemble";
import AdminMembres from "../pages/admin/AdminMembres";
import AdminMembreDetail from "../pages/admin/AdminMembreDetail";
import AdminProfils from "../pages/admin/AdminProfils";
import AdminDemandes from "../pages/admin/AdminDemandes";
import AdminPaiements from "../pages/admin/AdminPaiements";
import AdminSignalements from "../pages/admin/AdminSignalements";
import AdminActivite from "../pages/admin/AdminActivite";
import AdminParametres from "../pages/admin/AdminParametres";
import Placeholder from "../pages/Placeholder";
import NotFound from "../pages/NotFound";
import { PLACEHOLDER_ROUTES, ROUTES } from "./routes";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.signup} element={<Inscription />} />
        <Route path={ROUTES.login} element={<Connexion />} />
      </Route>

      <Route path={ROUTES.home} element={<Access />} />
      <Route element={<MemberGate />}>
        <Route path={ROUTES.createProfile} element={<CreerProfil />} />
      </Route>

      <Route path={ROUTES.admin} element={<AdminLayout />}>
        <Route index element={<AdminVueEnsemble />} />
        <Route path="membres" element={<AdminMembres />} />
        <Route path="membres/:id" element={<AdminMembreDetail />} />
        <Route path="profils" element={<AdminProfils />} />
        <Route path="demandes" element={<AdminDemandes />} />
        <Route path="paiements" element={<AdminPaiements />} />
        <Route path="signalements" element={<AdminSignalements />} />
        <Route path="activite" element={<AdminActivite />} />
        <Route path="parametres" element={<AdminParametres />} />
      </Route>

      <Route element={<PageLayout />}>
        <Route element={<MemberGate requireComplete />}>
        <Route path={ROUTES.profiles} element={<Decouvrir />} />
        <Route path={ROUTES.profileDetail} element={<ProfilDetail />} />
        <Route path={ROUTES.payment} element={<Paiement />} />
        <Route path={ROUTES.dashboard} element={<DashboardLayout />}>
          <Route index element={<VueEnsemble />} />
          <Route path="profil" element={<MonProfil />} />
          <Route path="consultes" element={<ProfilsConsultes />} />
          <Route path="likes" element={<MesLikes />} />
          <Route path="favoris" element={<MesFavoris />} />
          <Route path="demandes" element={<MesDemandes />} />
          <Route path="historique" element={<Historique />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
        </Route>
        <Route element={<MemberGate />}>
          <Route path={ROUTES.dashboardSettings} element={<DashboardLayout />}>
            <Route index element={<Parametres />} />
          </Route>
        </Route>
        {PLACEHOLDER_ROUTES.map((path) => (
          <Route key={path} path={path} element={<Placeholder />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
