import React, { useState } from 'react';
import type { RedPacket } from '@/types';
import { mockStocks } from '@/data/mockStocks';
import { mockRedPackets } from '@/data/mockRedPackets';
import { GeckoPawDivider, GeckoWatermark } from './components/GeckoIcons';
import { Header } from './components/Header';
import { StockSelectorRow } from './components/StockSelectorRow';
import { RedPacketCreator } from './components/RedPacketCreator';
import { ClaimSection, type ClaimFeedback } from './components/ClaimSection';
import { RecentPacketsList } from './components/RecentPacketsList';
import { Footer } from './components/Footer';

const extractClaimCode = (rawInput: string): string => {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';
  if (trimmed.includes('/')) {
    const parts = trimmed.split('/').filter(Boolean);
    return (parts[parts.length - 1] ?? '').toUpperCase();
  }
  return trimmed.toUpperCase();
};

export default function App() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(
    mockStocks[0]?.symbol ?? 'NVDAx'
  );
  const [packets, setPackets] = useState<RedPacket[]>(mockRedPackets);
  const [lastCreatedPacket, setLastCreatedPacket] = useState<RedPacket | null>(
    null
  );
  const [claimInput, setClaimInput] = useState<string>('');
  const [claimFeedback, setClaimFeedback] = useState<ClaimFeedback | null>(null);
  const [walletFeedback, setWalletFeedback] = useState<string | null>(null);

  const handleConnectWallet = (): void => {
    console.log(
      '[Wallet] Connect Wallet clicked — placeholder handler (no on-chain wallet connection).'
    );
    setWalletFeedback('Wallet Demo');
    window.setTimeout(() => {
      setWalletFeedback(null);
    }, 2200);
  };

  const handleCreatePacket = (symbol: string, amount: number): RedPacket => {
    const cleanTicker = symbol.replace(/x$/i, '').toUpperCase();
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const newPacket: RedPacket = {
      id: `rp-${Date.now()}`,
      stockSymbol: symbol,
      amount,
      claimed: false,
      status: 'active',
      createdAt: new Date().toISOString(),
      claimCode: `GECKO-${cleanTicker}-${randomSuffix}`,
    };

    console.log('[RedPacket] Created mock red packet:', newPacket);
    setPackets((prev) => [newPacket, ...prev]);
    setLastCreatedPacket(newPacket);
    return newPacket;
  };

  const handleClaimSubmit = (rawCodeOrLink: string): void => {
    const normalizedCode = extractClaimCode(rawCodeOrLink);
    if (!normalizedCode) {
      setClaimFeedback({
        type: 'error',
        message: 'Please enter a claim code or packet share link first.',
      });
      return;
    }

    const matchedPacket = packets.find(
      (packet) => packet.claimCode.toUpperCase() === normalizedCode
    );

    if (!matchedPacket) {
      console.log('[Claim] No mock packet matched code:', normalizedCode);
      setClaimFeedback({
        type: 'info',
        message: `Claim request logged for "${normalizedCode}". Connect a Solana wallet in production to verify on-chain.`,
      });
      return;
    }

    if (matchedPacket.status === 'active' && !matchedPacket.claimed) {
      const updatedPacket: RedPacket = {
        ...matchedPacket,
        claimed: true,
        status: 'claimed',
      };
      setPackets((prev) =>
        prev.map((item) =>
          item.id === matchedPacket.id ? updatedPacket : item
        )
      );
      console.log('[Claim] Mock packet claimed:', updatedPacket);
      setClaimFeedback({
        type: 'success',
        message: `Festive red packet unwrapped! Mock preview claimed ${matchedPacket.amount} ${matchedPacket.stockSymbol}.`,
        packet: updatedPacket,
      });
      return;
    }

    if (matchedPacket.status === 'claimed' || matchedPacket.claimed) {
      setClaimFeedback({
        type: 'info',
        message: 'This red packet has already been claimed.',
        packet: matchedPacket,
      });
      return;
    }

    if (matchedPacket.status === 'expired') {
      setClaimFeedback({
        type: 'error',
        message: 'This red packet has expired and can no longer be claimed.',
        packet: matchedPacket,
      });
      return;
    }

    setClaimFeedback({
      type: 'error',
      message: 'This red packet is empty.',
      packet: matchedPacket,
    });
  };

  const handleSelectClaimCode = (code: string): void => {
    setClaimInput(code);
    setClaimFeedback(null);
    const claimElement = document.getElementById('claim-packet');
    if (claimElement) {
      claimElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const sampleCodes = packets
    .filter((packet) => packet.status === 'active')
    .slice(0, 2)
    .map((packet) => packet.claimCode);

  return (
    <div
      id="top"
      className="relative flex min-h-screen flex-col bg-[#0B6E4F] text-white"
    >
      {/* Subtle 8% opacity gecko line-art silhouette watermark */}
      <GeckoWatermark />

      <Header
        onConnectWallet={handleConnectWallet}
        walletFeedback={walletFeedback}
      />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Hero Intro */}
        <section className="mb-8 sm:mb-10">
          <p className="text-xs font-bold tracking-wide text-[#F4D35E]">
            Solana Holiday Equity Gifting
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-[2.75rem]">
            Gift Tokenized Stocks in a Festive Christmas Red Packet
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85">
            Share fractional xStocks like NVDAx, SPYx, and TSLAx on Solana with
            friends and family this holiday season.
          </p>
        </section>

        {/* Horizontally Scrollable Stock Selector Row */}
        <StockSelectorRow
          stocks={mockStocks}
          selectedSymbol={selectedSymbol}
          onSelectStock={setSelectedSymbol}
        />

        {/* Faint Gecko Paw-Print Divider */}
        <GeckoPawDivider />

        {/* Creation Envelope + Claim Section */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RedPacketCreator
              stocks={mockStocks}
              selectedSymbol={selectedSymbol}
              onSelectStock={setSelectedSymbol}
              onCreatePacket={handleCreatePacket}
              lastCreatedPacket={lastCreatedPacket}
            />
          </div>

          <div className="flex lg:col-span-5">
            <div className="flex w-full">
              <ClaimSection
                claimInput={claimInput}
                onClaimInputChange={setClaimInput}
                onClaimSubmit={handleClaimSubmit}
                claimFeedback={claimFeedback}
                sampleCodes={sampleCodes}
              />
            </div>
          </div>
        </div>

        {/* Faint Gecko Paw-Print Divider */}
        <GeckoPawDivider />

        {/* Recent Mock Packets Table */}
        <RecentPacketsList
          packets={packets}
          onSelectClaimCode={handleSelectClaimCode}
        />
      </main>

      <Footer />
    </div>
  );
}
