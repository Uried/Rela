import { Route, Routes } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import AuthLayout from "../components/layout/AuthLayout";
import Home from "../pages/Home";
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

      <Route path={ROUTES.createProfile} element={<CreerProfil />} />

      <Route element={<PageLayout />}>
        <Route index element={<Home />} />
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
          <Route path="parametres" element={<Parametres />} />
        </Route>
        {PLACEHOLDER_ROUTES.map((path) => (
          <Route key={path} path={path} element={<Placeholder />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
