"use client";

import {useState, createContext, type ReactNode, useContext} from "react";
import {type ActionResult} from "@/lib/type";

type ResultContextType = {
  result: ActionResult | null;
  setResult: (result: ActionResult) => void;
};

const ResultContext = createContext<ResultContextType | undefined>(undefined);

export default function ResultsProvider({children}: {children: ReactNode}) {
  const [result, setResult] = useState<ActionResult | null>(null);

  return (
    <ResultContext.Provider value={{result, setResult}}>
      {children}
    </ResultContext.Provider>
  );
}

export function useResults() {
  const context = useContext(ResultContext);
  if (!context) throw Error("useResults must be used inside ResultsProvider");
  return context;
}
