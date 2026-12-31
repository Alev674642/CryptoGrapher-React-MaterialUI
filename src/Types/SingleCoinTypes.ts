// Sous-ensemble des réponses CoinGecko réellement utilisé
export interface MarketCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  market_cap_change_percentage_24h: number | null;
  price_change_percentage_24h: number | null;
  ath: number | null;
}

type ByCurrency = Record<string, number | null>;

export interface DatasSingleCoin {
  id: string;
  name: string;
  image: { large: string };
  description: { en: string };
  market_cap_rank?: number | null;
  market_data: {
    current_price: ByCurrency;
    market_cap: ByCurrency;
    high_24h: ByCurrency;
    low_24h: ByCurrency;
  };
}

// [timestamp en ms, valeur]
export type Point = [number, number];

export interface MarketChart {
  prices: Point[];
  market_caps: Point[];
  total_volumes: Point[];
}
