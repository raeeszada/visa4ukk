import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "v4uk.nationality";
const Ctx = createContext<{ nat: string; setNat: (c: string) => void }>({ nat: "", setNat: () => {} });

export function NationalityProvider({ children }: { children: ReactNode }) {
  const [nat, setNat] = useState<string>(() => { try { return localStorage.getItem(KEY) ?? ""; } catch { return ""; } });
  useEffect(() => { try { localStorage.setItem(KEY, nat); } catch { /* ignore */ } }, [nat]);
  return <Ctx.Provider value={{ nat, setNat }}>{children}</Ctx.Provider>;
}
export const useNationality = () => useContext(Ctx);
