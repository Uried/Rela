import { createContext, useContext, useMemo } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // L'état d'authentification et les informations de session
  // seront branchés ici lorsque le backend PHP sera en place.
  const value = useMemo(
    () => ({
      appName: "Rela",
      minAge: 18,
      user: null,
    }),
    [],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp doit être utilisé à l'intérieur de <AppProvider>.");
  }
  return ctx;
}
