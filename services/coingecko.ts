import type { TokenizedStock } from '@/types';
import { mockStocks } from '@/data/mockStocks';
import { SprayCan } from 'lucide-react';

const COINGECKO_BASE = 'https://pro-api.coingecko.com/api/v3';
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

const SYMBOL_TO_ID: Record<string, string> = {
  NVDAx: 'nvidia-xstock',
  SPYx: 'sp500-xstock',
  TSLAx: 'tesla-xstock',
};

export async function fetchLiveStocks(): Promise<TokenizedStock[]> {
  if (!API_KEY) {
    console.warn('[CoinGecko] No API key → using mock data');
    return mockStocks;
  }

  try {
    const ids = Object.values(SYMBOL_TO_ID).join(',');
    const url = `${COINGECKO_BASE}/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`;

    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'x-cg-pro-api-key': API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`CoinGecko error: ${response.status}`);
    }

    const data = await response.json();

    const liveStocks = mockStocks.map((mock) => {
      const coinId = SYMBOL_TO_ID[mock.symbol];
      const live = data.find((item: any) => item.id === coinId);

      if (!live) return mock;

      return {
        ...mock,
        priceUsd: live.current_price ?? mock.priceUsd,
        change24h: live.price_change_percentage_24h ?? mock.change24h,
      };
    });

    console.log('[CoinGecko] Live prices loaded');
    return liveStocks;
  } catch (error) {
    console.error('[CoinGecko] Failed:', error);
    return mockStocks;
  }
}