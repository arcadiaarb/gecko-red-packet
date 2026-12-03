import React from 'react';
import { GeckoLogoIcon } from './GeckoIcons';

export interface FooterProps {
  year?: number;
}

export const Footer: React.FC<FooterProps> = ({ year = 2026 }) => {
  return (
    <footer className="relative z-10 mt-14 border-t border-[#F4D35E]/20 bg-[#08543C]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-white/80 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <GeckoLogoIcon className="h-5 w-5 shrink-0" />
          <span className="font-display font-bold text-white">
            Gecko Red Packet
          </span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <span className="text-xs text-white/70">
            Solana Tokenized Equity Gifting ({year})
          </span>
        </div>

        <p className="text-xs font-bold text-[#F4D35E]">
          Data by CoinGecko API
        </p>
      </div>
    </footer>
  );
};
