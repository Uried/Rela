import { Route, Routes } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import AuthLayout from "../components/layout/AuthLayout";
import Home from "../pages/Home";
import Inscription from "../pages/Inscription";
import Connexion from "../pages/Connexion";
import CreerProfil from "../pages/CreerProfil";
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
        {PLACEHOLDER_ROUTES.map((path) => (
          <Route key={path} path={path} element={<Placeholder />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
