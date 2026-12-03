import React from 'react';
import { CheckCircle2, Clock, Sparkles, XCircle } from 'lucide-react';
import type { RedPacket } from '@/types';

export interface ClaimFeedback {
  type: 'success' | 'info' | 'error';
  message: string;
  packet?: RedPacket;
}

export interface ClaimSectionProps {
  claimInput: string;
  onClaimInputChange: (value: string) => void;
  onClaimSubmit: (codeOrLink: string) => void;
  claimFeedback: ClaimFeedback | null;
  sampleCodes: string[];
}

export const ClaimSection: React.FC<ClaimSectionProps> = ({
  claimInput,
  onClaimInputChange,
  onClaimSubmit,
  claimFeedback,
  sampleCodes,
}) => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    console.log('[Claim] Claim form submitted:', claimInput);
    onClaimSubmit(claimInput);
  };

  return (
    <section
      id="claim-packet"
      aria-labelledby="claim-packet-heading"
      className="flex flex-col justify-between scroll-mt-20 rounded-3xl border border-[#F4D35E]/30 bg-[#08543C]/95 p-6 shadow-xl shadow-black/20 sm:p-8"
    >
      <div>
        <div className="mb-5">
          <h2
            id="claim-packet-heading"
            className="font-display text-2xl font-bold tracking-tight text-white"
          >
            Claim a Red Packet
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/80">
            Paste a festive claim code or red packet share link to preview and
            unwrap your tokenized stock gift.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="claim-code-input"
              className="mb-1.5 block text-sm font-bold text-[#F4D35E]"
            >
              Claim Code or Share Link
            </label>
            <input
              id="claim-code-input"
              type="text"
              value={claimInput}
              onChange={(e) => onClaimInputChange(e.target.value)}
              placeholder="e.g. GECKO-NVDA-2026 or https://geckopacket.app/claim/..."
              className="w-full min-h-[46px] rounded-xl border border-white/20 bg-[#063E2C] px-4 py-2.5 text-sm font-semibold text-white placeholder:text-white/45 transition-colors focus:border-[#F4D35E] focus:outline-none focus:ring-2 focus:ring-[#F4D35E]/35"
            />
          </div>

          {sampleCodes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-white/65">Try sample:</span>
              {sampleCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    console.log('[Claim] Sample code selected:', code);
                    onClaimInputChange(code);
                  }}
                  className="cursor-pointer rounded-lg border border-[#F4D35E]/30 bg-[#0B6E4F] px-2.5 py-1 font-mono text-xs font-semibold text-[#F4D35E] transition-colors hover:border-[#F4D35E] hover:bg-[#084C37]"
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          {/* Red Claim Button with Gold Border */}
          <button
            type="submit"
            onClick={() =>
              console.log('[Claim] Claim button clicked with input:', claimInput)
            }
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#F4D35E] bg-[#C0392B] px-6 py-3 font-display text-base font-bold text-white shadow-md shadow-black/20 transition-all duration-150 hover:bg-[#A93226] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
          >
            <Sparkles className="h-5 w-5 text-[#F4D35E]" aria-hidden="true" />
            <span>Claim</span>
          </button>
        </form>

        {/* Claim Status Feedback */}
        {claimFeedback && (
          <div
            role="status"
            className={`mt-5 rounded-2xl border p-4 ${
              claimFeedback.type === 'success'
                ? 'border-[#4ADE80]/40 bg-[#0B6E4F]/70 text-white'
                : claimFeedback.type === 'info'
                ? 'border-[#F4D35E]/40 bg-[#0B6E4F]/50 text-white'
                : 'border-[#F87171]/50 bg-[#C0392B]/60 text-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {claimFeedback.type === 'success' && (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#86EFAC]"
                  aria-hidden="true"
                />
              )}
              {claimFeedback.type === 'info' && (
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F4D35E]"
                  aria-hidden="true"
                />
              )}
              {claimFeedback.type === 'error' && (
                <XCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FCA5A5]"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{claimFeedback.message}</p>
                {claimFeedback.packet && (
                  <p className="mt-1 text-xs font-semibold text-white/80 tabular-nums">
                    {claimFeedback.packet.amount}{' '}
                    {claimFeedback.packet.stockSymbol} · Code:{' '}
                    <span className="font-mono">
                      {claimFeedback.packet.claimCode}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Holiday Gifting Steps Summary */}
      <div className="mt-7 border-t border-white/10 pt-5">
        <h3 className="text-xs font-bold tracking-wide text-[#F4D35E]">
          How Holiday Packets Work
        </h3>
        <ol className="mt-3 space-y-2 text-sm text-white/80">
          <li className="flex items-baseline gap-2.5">
            <span className="font-display font-bold text-[#F4D35E] tabular-nums">
              01.
            </span>
            <span>Choose a tokenized equity (`NVDAx`, `SPYx`, or `TSLAx`).</span>
          </li>
          <li className="flex items-baseline gap-2.5">
            <span className="font-display font-bold text-[#F4D35E] tabular-nums">
              02.
            </span>
            <span>Wrap your share amount into a shareable claim code.</span>
          </li>
          <li className="flex items-baseline gap-2.5">
            <span className="font-display font-bold text-[#F4D35E] tabular-nums">
              03.
            </span>
            <span>Friends paste the code here to unwrap their Solana gift.</span>
          </li>
        </ol>
      </div>
    </section>
  );
};
