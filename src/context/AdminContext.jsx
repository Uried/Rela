import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MEMBERS } from "../data/members";
import {
  ADMIN_ACTIVITY,
  ADMIN_NOTIFICATIONS,
  ADMIN_PRIVATE,
  ADMIN_REPORTS,
  ADMIN_REQUESTS,
  ADMIN_TRANSACTIONS,
  ADMIN_USER,
} from "../data/adminData";

const AdminContext = createContext(null);
const KEY = "rela.admin.v1";

function read() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function AdminProvider({ children }) {
  const [accounts, setAccounts] = useState(() => read().accounts ?? {});
  const [profiles, setProfiles] = useState(() => read().profiles ?? {});
  const [reports, setReports] = useState(() => read().reports ?? ADMIN_REPORTS);
  const [activity, setActivity] = useState(
    () => read().activity ?? ADMIN_ACTIVITY,
  );
  const [readNotifs, setReadNotifs] = useState(
    () =>
      read().readNotifs ??
      ADMIN_NOTIFICATIONS.filter((n) => n.read).map((n) => n.id),
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(
        KEY,
        JSON.stringify({ accounts, profiles, reports, activity, readNotifs }),
      );
    } catch {
      // Stockage indisponible — état conservé en mémoire.
    }
  }, [accounts, profiles, reports, activity, readNotifs]);

  const logAction = useCallback((action, target, reason = "") => {
    setActivity((a) =>
      [
        {
          id: `act-${Date.now()}`,
          admin: ADMIN_USER.name,
          action,
          target,
          at: new Date().toISOString(),
          reason,
        },
        ...a,
      ].slice(0, 80),
    );
  }, []);

  const members = useMemo(
    () =>
      MEMBERS.map((m) => {
        const priv = ADMIN_PRIVATE[m.id] ?? {};
        return {
          ...m,
          ...priv,
          accountStatus: accounts[m.id] ?? priv.accountStatus ?? "actif",
          profileStatus: profiles[m.id] ?? priv.profileStatus ?? "visible",
        };
      }),
    [accounts, profiles],
  );

  const setAccountStatus = useCallback(
    (id, status, reason) => {
      setAccounts((a) => ({ ...a, [id]: status }));
      logAction(
        `Compte ${status === "actif" ? "réactivé" : status}`,
        memberNameOf(members, id),
        reason,
      );
    },
    [logAction, members],
  );

  const setProfileStatus = useCallback(
    (id, status, reason) => {
      setProfiles((p) => ({ ...p, [id]: status }));
      logAction(
        `Profil ${status === "visible" ? "réactivé" : status}`,
        memberNameOf(members, id),
        reason,
      );
    },
    [logAction, members],
  );

  const updateReport = useCallback(
    (id, patch, reason) => {
      setReports((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));
      if (patch.status) {
        logAction("Signalement mis à jour", id, reason ?? "");
      }
    },
    [logAction],
  );

  const requests = useMemo(
    () =>
      ADMIN_REQUESTS.map((r) => ({
        ...r,
        requester: members.find((m) => m.id === r.requesterId),
        target: members.find((m) => m.id === r.targetId),
      })),
    [members],
  );

  const transactions = useMemo(
    () =>
      ADMIN_TRANSACTIONS.map((t) => ({
        ...t,
        member: members.find((m) => m.id === t.memberId),
      })),
    [members],
  );

  const notifications = useMemo(
    () =>
      ADMIN_NOTIFICATIONS.map((n) => ({
        ...n,
        read: readNotifs.includes(n.id) || Boolean(n.read),
      })),
    [readNotifs],
  );

  const markNotifRead = useCallback(
    (id) => setReadNotifs((r) => (r.includes(id) ? r : [...r, id])),
    [],
  );

  const value = useMemo(
    () => ({
      adminUser: ADMIN_USER,
      members,
      requests,
      transactions,
      reports,
      activity,
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
      setAccountStatus,
      setProfileStatus,
      updateReport,
      logAction,
      markNotifRead,
    }),
    [
      members,
      requests,
      transactions,
      reports,
      activity,
      notifications,
      setAccountStatus,
      setProfileStatus,
      updateReport,
      logAction,
      markNotifRead,
    ],
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

function memberNameOf(members, id) {
  return members.find((m) => m.id === id)?.pseudo ?? id;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin doit être utilisé dans <AdminProvider>.");
  }
  return ctx;
}
