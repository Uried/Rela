import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { BRAND } from "../data/brand";
import { MEMBERS } from "../data/members";
import {
  DEMO_HISTORY,
  DEMO_NOTIFICATIONS,
  DEMO_REQUESTS,
} from "../data/dashboardData";
import { PAYMENT_AMOUNT } from "../data/paymentContent";
import { clearSession, getSession, saveSession } from "../utils/session";
import { useNavigate } from "react-router-dom";
import { loadProfileData } from "../utils/profileStore";
import { profileEntryStep } from "../utils/profileValidation";
import { ROUTES } from "../routes/routes";
import { ACTION_ACCESS } from "../data/accessContent";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";

const AppContext = createContext(null);
const ACTIONS_KEY = "rela.actions.v1";
const DASH_KEY = "rela.dash.v1";

function readJson(key) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function toggle(list, id) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

const memberName = (id) =>
  MEMBERS.find((m) => m.id === id)?.pseudo ?? "un membre";

export function AppProvider({ children }) {
  const navigate = useNavigate();
  const [accessOpen, setAccessOpen] = useState(false);
  const [user, setUser] = useState(() => getSession());
  const requireMemberAction = useCallback(() => {
    if (!user) {
      setAccessOpen(true);
      return false;
    }
    const step = profileEntryStep(loadProfileData());
    if (step !== null) {
      navigate(`${ROUTES.createProfile}?etape=${step}`);
      return false;
    }
    return true;
  }, [user, navigate]);
  const [likes, setLikes] = useState(() => readJson(ACTIONS_KEY).likes ?? []);
  const [favorites, setFavorites] = useState(
    () => readJson(ACTIONS_KEY).favorites ?? [],
  );
  const [views, setViews] = useState(() => readJson(DASH_KEY).views ?? []);
  const [history, setHistory] = useState(
    () => readJson(DASH_KEY).history ?? DEMO_HISTORY,
  );
  const [readNotifs, setReadNotifs] = useState(
    () =>
      readJson(DASH_KEY).readNotifs ??
      DEMO_NOTIFICATIONS.filter((n) => n.read).map((n) => n.id),
  );
  const [requests, setRequests] = useState(
    () => readJson(DASH_KEY).requests ?? DEMO_REQUESTS,
  );
  const [extraNotifs, setExtraNotifs] = useState(
    () => readJson(DASH_KEY).extraNotifs ?? [],
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(ACTIONS_KEY, JSON.stringify({ likes, favorites }));
    } catch {
      // Stockage indisponible — les actions restent en mémoire.
    }
  }, [likes, favorites]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        DASH_KEY,
        JSON.stringify({ views, history, readNotifs, requests, extraNotifs }),
      );
    } catch {
      // Stockage indisponible — les actions restent en mémoire.
    }
  }, [views, history, readNotifs, requests, extraNotifs]);

  const signIn = useCallback((data) => {
    setUser(data);
    saveSession(data);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    clearSession();
  }, []);

  const pushHistory = useCallback((type, text) => {
    setHistory((h) =>
      [{ at: new Date().toISOString(), type, text }, ...h].slice(0, 60),
    );
  }, []);

  const pushNotification = useCallback((type, title, message) => {
    setExtraNotifs((n) =>
      [
        {
          id: `notif-${Date.now()}`,
          type,
          title,
          message,
          at: new Date().toISOString(),
          read: false,
        },
        ...n,
      ].slice(0, 30),
    );
  }, []);

  const toggleLike = useCallback(
    (id) => {
      if (!requireMemberAction()) return false;
      const adding = !likes.includes(id);
      setLikes((l) => toggle(l, id));
      pushHistory(
        adding ? "like" : "unlike",
        `${adding ? "Like envoyé à" : "Like retiré de"} ${memberName(id)}`,
      );
    },
    [likes, pushHistory, requireMemberAction],
  );

  const toggleFavorite = useCallback(
    (id) => {
      if (!requireMemberAction()) return false;
      const adding = !favorites.includes(id);
      setFavorites((f) => toggle(f, id));
      pushHistory(
        adding ? "favorite" : "unfavorite",
        `${adding ? "Profil ajouté aux favoris" : "Profil retiré des favoris"} : ${memberName(id)}`,
      );
    },
    [favorites, pushHistory, requireMemberAction],
  );

  const recordView = useCallback(
    (id) => {
      if (!user || !MEMBERS.some((m) => m.id === id)) return;
      setViews((v) => {
        const rest = v.filter((x) => x.id !== id);
        return [{ id, at: new Date().toISOString() }, ...rest].slice(0, 30);
      });
      pushHistory("view", `Profil consulté : ${memberName(id)}`);
    },
    [pushHistory, user],
  );

  const updateRequest = useCallback((id, patch) => {
    setRequests((r) =>
      r.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    );
  }, []);

  const createRequest = useCallback(
    (targetId) => {
      if (!requireMemberAction()) return null;
      const member = MEMBERS.find((m) => m.id === targetId);
      if (!member) return null;
      const request = {
        id: `req-${Date.now()}`,
        requesterId: "me",
        targetId: member.id,
        createdAt: new Date().toISOString(),
        amount: PAYMENT_AMOUNT,
        paymentMethod: null,
        payerPhone: "",
        paymentStatus: "en_attente",
        processingStatus: "en_attente",
        paidAt: null,
      };
      setRequests((r) => [request, ...r]);
      pushHistory("request", `Demande de coordonnées envoyée pour ${member.pseudo}`);
      return request.id;
    },
    [pushHistory, requireMemberAction],
  );

  const markRequestPaid = useCallback(
    (id) => {
      const name = memberName(requests.find((r) => r.id === id)?.targetId);
      updateRequest(id, {
        paymentStatus: "confirme",
        processingStatus: "en_traitement",
        paidAt: new Date().toISOString(),
      });
      pushHistory("payment_ok", `Paiement confirmé — demande pour ${name}`);
      pushNotification(
        "payment",
        "Paiement confirmé",
        `Votre paiement de ${PAYMENT_AMOUNT.toLocaleString("fr-FR")} FCFA pour la demande concernant ${name} a été confirmé (démonstration).`,
      );
    },
    [requests, updateRequest, pushHistory, pushNotification],
  );

  const markRequestFailed = useCallback(
    (id) => {
      const name = memberName(requests.find((r) => r.id === id)?.targetId);
      updateRequest(id, { paymentStatus: "echoue" });
      pushHistory("payment_ko", `Paiement échoué — demande pour ${name}`);
      pushNotification(
        "payment",
        "Paiement échoué",
        `Le paiement de votre demande concernant ${name} n'a pas abouti (démonstration). Vous pouvez réessayer.`,
      );
    },
    [requests, updateRequest, pushHistory, pushNotification],
  );

  const markRequestCancelled = useCallback(
    (id) => {
      const name = memberName(requests.find((r) => r.id === id)?.targetId);
      updateRequest(id, { paymentStatus: "annule" });
      pushHistory("request", `Demande de coordonnées annulée — ${name}`);
    },
    [requests, updateRequest, pushHistory],
  );

  const markNotificationRead = useCallback(
    (id) => setReadNotifs((r) => (r.includes(id) ? r : [...r, id])),
    [],
  );
  const markAllNotificationsRead = useCallback(() => {
    setReadNotifs(
      [...DEMO_NOTIFICATIONS, ...extraNotifs].map((n) => n.id),
    );
  }, [extraNotifs]);

  const allNotifications = useMemo(
    () =>
      [...extraNotifs, ...DEMO_NOTIFICATIONS].map((n) => ({
        ...n,
        read: readNotifs.includes(n.id) || Boolean(n.read),
      })),
    [extraNotifs, readNotifs],
  );

  const value = useMemo(
    () => ({
      appName: BRAND.name,
      minAge: 18,
      user,
      signIn,
      signOut,
      likes,
      favorites,
      toggleLike,
      toggleFavorite,
      requireMemberAction,
      isLiked: (id) => Boolean(user) && likes.includes(id),
      isFavorite: (id) => Boolean(user) && favorites.includes(id),
      views,
      recordView,
      history,
      notifications: allNotifications,
      unreadCount: allNotifications.filter((n) => !n.read).length,
      markNotificationRead,
      markAllNotificationsRead,
      requests,
      createRequest,
      updateRequest,
      markRequestPaid,
      markRequestFailed,
      markRequestCancelled,
    }),
    [
      user,
      signIn,
      signOut,
      likes,
      favorites,
      toggleLike,
      toggleFavorite,
      requireMemberAction,
      views,
      recordView,
      history,
      allNotifications,
      markNotificationRead,
      markAllNotificationsRead,
      requests,
      createRequest,
      updateRequest,
      markRequestPaid,
      markRequestFailed,
      markRequestCancelled,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {accessOpen && (
        <Modal label={ACTION_ACCESS.title} onClose={() => setAccessOpen(false)}>
          <h2>{ACTION_ACCESS.title}</h2>
          <p style={{ marginBlock: "1rem" }}>{ACTION_ACCESS.text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Button to={ROUTES.login} onClick={() => setAccessOpen(false)}>{ACTION_ACCESS.login}</Button>
            <Button to={ROUTES.signup} variant="secondary" onClick={() => setAccessOpen(false)}>{ACTION_ACCESS.signup}</Button>
            <Button variant="ghost" onClick={() => setAccessOpen(false)}>{ACTION_ACCESS.cancel}</Button>
          </div>
        </Modal>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp doit être utilisé à l'intérieur de <AppProvider>.");
  }
  return ctx;
}
