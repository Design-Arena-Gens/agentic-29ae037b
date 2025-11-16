import { ReactNode, StrictMode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <StrictMode>{children}</StrictMode>;
}
