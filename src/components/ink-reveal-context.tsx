"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type InkRevealState = {
  maskUrl: string | null;
  section: HTMLElement | null;
  fullInvert: boolean;
};

type InkRevealContextValue = InkRevealState & {
  setInkReveal: (next: InkRevealState) => void;
};

const InkRevealContext = createContext<InkRevealContextValue | null>(null);

const emptyState: InkRevealState = {
  maskUrl: null,
  section: null,
  fullInvert: false,
};

export function InkRevealProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<InkRevealState>(emptyState);
  const value = useMemo(
    () => ({
      ...state,
      setInkReveal: setState,
    }),
    [state],
  );

  return (
    <InkRevealContext.Provider value={value}>{children}</InkRevealContext.Provider>
  );
}

const fallbackValue: InkRevealContextValue = {
  ...emptyState,
  setInkReveal: () => {},
};

export function useInkReveal() {
  return useContext(InkRevealContext) ?? fallbackValue;
}

export function clearInkReveal(): InkRevealState {
  return emptyState;
}
