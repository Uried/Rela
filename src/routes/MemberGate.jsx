import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "../context/AppContext";
import useProfileData from "../hooks/useProfileData";
import { profileEntryStep } from "../utils/profileValidation";
import { ROUTES } from "./routes";

export default function MemberGate({ requireComplete = false }) {
  const { user } = useApp();
  const profile = useProfileData();
  if (!user) return <Navigate to={ROUTES.login} replace />;
  if (requireComplete) {
    const step = profileEntryStep(profile);
    if (step !== null) return <Navigate to={`${ROUTES.createProfile}?etape=${step}`} replace />;
  }
  return <Outlet />;
}
