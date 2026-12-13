import React, { useState } from 'react';
import { Check, Copy, Gift, Loader2 } from 'lucide-react';
import type { RedPacket, TokenizedStock } from '@/types';
import { EnvelopeFlapIllustration } from './GeckoIcons';

export interface RedPacketCreatorProps {
  stocks: TokenizedStock[];
  selectedSymbol: string;
  onSelectStock: (symbol: string) => void;
  onCreatePacket: (symbol: string, amount: number) => Promise<RedPacket> | RedPacket;
  lastCreatedPacket: RedPacket | null;
  isCreating?: boolean;
}

const QUANTITY_PRESETS: number[] = [0.1, 0.5, 1, 2.5];

export const RedPacketCreator: React.FC<RedPacketCreatorProps> = ({
  stocks,
  selectedSymbol,
  onSelectStock,
  onCreatePacket,
  lastCreatedPacket,
  isCreating = false,
}) => {
  const [quantityInput, setQuantityInput] = useState<string>('0.5');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const selectedStock =
    stocks.find((stock) => stock.symbol === selectedSymbol) ?? stocks[0];

  const parsedQty = Number.parseFloat(quantityInput);
  const validQty = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 0;
  const estimatedUsd = selectedStock ? validQty * selectedStock.priceUsd : 0;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!Number.isFinite(parsedQty) || parsedQty <= 0) {
      setErrorMsg('Please enter a positive stock quantity.');
      return;
    }
    setErrorMsg(null);
    await onCreatePacket(selectedSymbol, parsedQty);
  };

  const handleCopyClaimCode = (code: string): void => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const txSignature = lastCreatedPacket
    ? (lastCreatedPacket as any).txSignature
    : null;

  return (
    <section
      id="create-packet"
      aria-labelledby="create-packet-heading"
      className="flex flex-col scroll-mt-20"
    >
      <div className="overflow-hidden rounded-3xl border border-[#F4D35E]/45 bg-[#C0392B] shadow-xl shadow-black/25">
        <EnvelopeFlapIllustration />

        <div className="px-6 pb-7 pt-3 sm:px-8 sm:pb-8">
          <div className="mb-5 text-center">
            <h2
              id="create-packet-heading"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              Create a Christmas Red Packet
            </h2>
            <p className="mt-1 text-sm font-medium text-white/85">
              Wrap tokenized US equities in a festive Solana gift envelope.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="stock-select"
                className="mb-1.5 block text-sm font-bold text-[#F4D35E]"
              >
                Tokenized Stock
              </label>
              <select
                id="stock-select"
                value={selectedSymbol}
                onChange={(e) => onSelectStock(e.target.value)}
                disabled={isCreating}
                className="w-full min-h-[46px] cursor-pointer rounded-xl border border-[#F4D35E]/45 bg-[#96281E] px-4 py-2.5 text-base font-semibold text-white transition-colors focus:border-[#F4D35E] focus:outline-none focus:ring-2 focus:ring-[#F4D35E]/40 disabled:opacity-60"
              >
                {stocks.map((stock) => (
                  <option
                    key={stock.id}
                    value={stock.symbol}
                    className="bg-[#08543C] text-white"
                  >
                    {stock.symbol} — {stock.name} (${stock.priceUsd.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="packet-quantity"
                  className="text-sm font-bold text-[#F4D35E]"
                >
                  Quantity ({selectedSymbol})
                </label>
                <span className="text-xs font-semibold text-white/85 tabular-nums">
                  Est. Value: ${estimatedUsd.toFixed(2)} USD
                </span>
              </div>

              <input
                id="packet-quantity"
                type="number"
                step="0.01"
                min="0.01"
                inputMode="decimal"
                value={quantityInput}
                onChange={(e) => {
                  setQuantityInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                disabled={isCreating}
                placeholder="0.50"
                className="w-full min-h-[46px] rounded-xl border border-[#F4D35E]/45 bg-[#96281E] px-4 py-2.5 text-lg font-bold text-white placeholder:text-white/45 tabular-nums transition-colors focus:border-[#F4D35E] focus:outline-none focus:ring-2 focus:ring-[#F4D35E]/40 disabled:opacity-60"
              />

              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUANTITY_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={isCreating}
                    onClick={() => {
                      setQuantityInput(String(preset));
                      setErrorMsg(null);
                    }}
                    className={`min-h-[34px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E] disabled:opacity-60 ${
                      Number.parseFloat(quantityInput) === preset
                        ? 'border-[#F4D35E] bg-[#F4D35E] text-[#084C37]'
                        : 'border-[#F4D35E]/35 bg-[#A93226] text-white hover:border-[#F4D35E]/70'
                    }`}
                  >
                    {preset} {selectedSymbol}
                  </button>
                ))}
              </div>

              {errorMsg && (
                <p role="alert" className="mt-2 text-xs font-bold text-[#F4D35E]">
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isCreating}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F4D35E] px-6 py-3 font-display text-base font-bold text-[#084C37] shadow-md shadow-black/20 transition-all duration-150 hover:bg-[#f8de7e] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70"
            >
              {isCreating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Creating Packet...</span>
                </>
              ) : (
                <>
                  <Gift className="h-5 w-5 shrink-0" />
                  <span>Create Red Packet</span>
                </>
              )}
            </button>
          </form>

          {lastCreatedPacket && (
            <div
              role="status"
              className="mt-5 rounded-2xl border border-[#F4D35E]/50 bg-[#8F241B] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#F4D35E]">
                  Red Packet Ready
                </span>
                <span className="text-xs font-semibold text-white/80 tabular-nums">
                  {lastCreatedPacket.amount} {lastCreatedPacket.stockSymbol}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between gap-3">
                <code className="truncate font-mono text-sm font-bold text-white">
                  {lastCreatedPacket.claimCode}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopyClaimCode(lastCreatedPacket.claimCode)}
                  className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#F4D35E]/50 bg-[#C0392B] px-3 py-1 text-xs font-bold text-[#F4D35E] transition-colors hover:bg-[#F4D35E] hover:text-[#084C37]"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {txSignature && (
                <p className="mt-2 truncate text-xs text-white/70">
                  Tx: <span className="font-mono">{txSignature.slice(0, 20)}...</span>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};