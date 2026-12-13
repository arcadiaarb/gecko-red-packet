import type { TokenizedStock } from '@/types';

export const mockStocks: TokenizedStock[] = [
  {
    id: 'nvda-x',
    symbol: 'NVDAx',
    name: 'Nvidia (xStocks)',
    priceUsd: 182.45,
    change24h: 1.23,
    issuer: 'xStocks',
    mintAddress: 'Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh',
  },
  {
    id: 'spy-x',
    symbol: 'SPYx',
    name: 'S&P 500 ETF (xStocks)',
    priceUsd: 612.78,
    change24h: -0.45,
    issuer: 'xStocks',
    mintAddress: 'XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W',
  },
  {
    id: 'tsla-x',
    symbol: 'TSLAx',
    name: 'Tesla (xStocks)',
    priceUsd: 248.90,
    change24h: 2.87,
    issuer: 'xStocks',
    mintAddress: 'XsDoVfqeBukxuZHWhdvWHBhgEHjGNst4MLodqsJHzoB',
  },
];
