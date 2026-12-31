import React, { createContext, useState } from "react";
import { CoinList } from "../Config/ApiConfig";
import { MarketCoin } from "../Types/SingleCoinTypes";
import { useFetch } from "./useFetch";

export type Currency = "USD" | "EUR";

export type IAppContext = {
  currentCurrency: Currency;
  symbol: string;
  setCurrentCurrency: (arg: Currency) => void;
  listCoins: MarketCoin[];
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
};

export const appContext = createContext<IAppContext>({
  currentCurrency: "USD",
  symbol: "$",
  setCurrentCurrency: () => {},
  listCoins: [],
  isLoading: true,
  hasError: false,
  retry: () => {},
});

export default function AppContext({ children }: { children: React.ReactNode }) {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>("USD");
  const { data, loading, error, retry } = useFetch<MarketCoin[]>([
    CoinList(currentCurrency),
  ]);

  return (
    <appContext.Provider
      value={{
        currentCurrency,
        symbol: currentCurrency === "EUR" ? "€" : "$",
        setCurrentCurrency,
        listCoins: data[0] ?? [],
        isLoading: loading,
        hasError: error,
        retry,
      }}>
      {children}
    </appContext.Provider>
  );
}
