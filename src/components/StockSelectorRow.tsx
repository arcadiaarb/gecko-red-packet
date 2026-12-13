import React, { useState } from 'react';
import { Check, Copy, TrendingDown, TrendingUp } from 'lucide-react';
import type { TokenizedStock } from '@/types';

export interface StockSelectorRowProps {
  stocks: TokenizedStock[];
  selectedSymbol: string;
  onSelectStock: (symbol: string) => void;
}

const formatMintAddress = (address: string): string => {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-6)}`;
};

export const StockSelectorRow: React.FC<StockSelectorRowProps> = ({
  stocks,
  selectedSymbol,
  onSelectStock,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyMint = (
    event: React.MouseEvent<HTMLButtonElement>,
    stock: TokenizedStock
  ): void => {
    event.stopPropagation();
    console.log('[Stock] Copy mint address:', stock.symbol, stock.mintAddress);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(stock.mintAddress).catch(() => {});
    }
    setCopiedId(stock.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === stock.id ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="stocks"
      aria-labelledby="stocks-heading"
      className="relative z-10 scroll-mt-20"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="stocks-heading"
            className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            Select a Solana Tokenized Stock
          </h2>
          <p className="mt-1 text-sm text-white/80">
            Pick an xStocks asset below to pre-fill your festive red packet.
          </p>
        </div>
        <span className="text-xs font-semibold text-[#F4D35E]">
          Solana SPL · 24h Market Snapshot
        </span>
      </div>

      <div
        role="listbox"
        aria-label="Tokenized stocks"
        className="stock-scroll-row flex gap-4 overflow-x-auto pb-3"
      >
        {stocks.map((stock) => {
          const isSelected = stock.symbol === selectedSymbol;
          const isPositive = stock.change24h >= 0;

          return (
            <div
              key={stock.id}
              role="option"
              aria-selected={isSelected}
              tabIndex={0}
              onClick={() => {
                console.log('[Stock] Selected stock:', stock.symbol);
                onSelectStock(stock.symbol);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  console.log('[Stock] Selected stock via keyboard:', stock.symbol);
                  onSelectStock(stock.symbol);
                }
              }}
              className={`group flex min-w-[270px] flex-1 cursor-pointer flex-col justify-between rounded-2xl border p-5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E] sm:min-w-[290px] ${
                isSelected
                  ? 'border-[#F4D35E] bg-[#084C37] shadow-lg shadow-black/20'
                  : 'border-white/15 bg-[#095C42]/90 hover:border-[#F4D35E]/55 hover:bg-[#08543C]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-white">
                      {stock.symbol}
                    </span>
                    <span className="text-xs font-semibold text-white/65">
                      · {stock.issuer}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-white/80">
                    {stock.name}
                  </p>
                </div>

                {/* Green/Red 24h change badge with directional icon */}
                <div
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums ${
                    isPositive
                      ? 'bg-[#138A5A]/45 text-[#86EFAC] border border-[#4ADE80]/30'
                      : 'bg-[#C0392B]/85 text-white border border-[#F87171]/40'
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {isPositive ? '+' : ''}
                    {stock.change24h.toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/10 pt-3.5">
                <div>
                  <span className="block text-xs font-semibold text-white/65">
                    Price (USD)
                  </span>
                  <span className="font-display text-2xl font-bold tracking-tight text-[#F4D35E] tabular-nums">
                    ${stock.priceUsd.toFixed(2)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleCopyMint(e, stock)}
                  title={`Copy mint address: ${stock.mintAddress}`}
                  className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-black/15 px-2.5 py-1 text-xs font-semibold text-white/80 transition-colors hover:border-[#F4D35E]/50 hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
                >
                  <span className="font-mono tabular-nums">
                    {formatMintAddress(stock.mintAddress)}
                  </span>
                  {copiedId === stock.id ? (
                    <Check className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
