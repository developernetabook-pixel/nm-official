"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CarouselCategory = "users" | "politicians" | "parties";

type CarouselNavContextValue = {
  category: CarouselCategory | null;
  setCategory: (category: CarouselCategory | null) => void;
};

const CarouselNavContext = createContext<CarouselNavContextValue | null>(null);

const fallbackValue: CarouselNavContextValue = {
  category: null,
  setCategory: () => {},
};

export function CarouselNavProvider({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState<CarouselCategory | null>("users");
  const value = useMemo(() => ({ category, setCategory }), [category]);

  return (
    <CarouselNavContext.Provider value={value}>
      {children}
    </CarouselNavContext.Provider>
  );
}

export function useCarouselNav() {
  return useContext(CarouselNavContext) ?? fallbackValue;
}
