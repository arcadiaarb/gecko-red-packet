import React, { useState } from 'react';
import { Ban, CheckCircle2, Clock, Gift } from 'lucide-react';
import type { RedPacket, RedPacketStatus } from '@/types';

export interface RecentPacketsListProps {
  packets: RedPacket[];
  onSelectClaimCode: (code: string) => void;
}

type FilterOption = 'all' | RedPacketStatus;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All Packets' },
  { value: 'active', label: 'Active' },
  { value: 'claimed', label: 'Claimed' },
  { value: 'expired', label: 'Expired' },
  { value: 'empty', label: 'Empty' },
];

const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const renderStatusIndicator = (status: RedPacketStatus): React.ReactNode => {
  switch (status) {
    case 'active':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4D35E]">
          <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Active</span>
        </span>
      );
    case 'claimed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#86EFAC]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Claimed</span>
        </span>
      );
    case 'expired':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/65">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Expired</span>
        </span>
      );
    case 'empty':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FCA5A5]">
          <Ban className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Empty</span>
        </span>
      );
  }
};

export const RecentPacketsList: React.FC<RecentPacketsListProps> = ({
  packets,
  onSelectClaimCode,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredPackets =
    filter === 'all'
      ? packets
      : packets.filter((packet) => packet.status === filter);

  return (
    <section
      id="recent-packets"
      aria-labelledby="recent-packets-heading"
      className="relative z-10 scroll-mt-20"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="recent-packets-heading"
            className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            Festive Packet Ledger
          </h2>
          <p className="mt-1 text-sm text-white/80">
            Recent mock Solana red packets across active, claimed, expired, and
            empty states.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter red packets by status"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/15 bg-[#08543C] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(option.value)}
                className={`min-h-[34px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E] ${
                  isActive
                    ? 'bg-[#F4D35E] text-[#084C37]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#08543C]/90">
        {filteredPackets.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-semibold text-white/80">
              No red packets match the selected status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/15 bg-black/15 text-xs font-bold text-[#F4D35E]">
                  <th className="px-5 py-3.5">Claim Code</th>
                  <th className="px-5 py-3.5">Asset</th>
                  <th className="px-5 py-3.5 text-right">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filteredPackets.map((packet) => (
                  <tr
                    key={packet.id}
                    className="transition-colors hover:bg-white/[0.04]"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-white">
                      {packet.claimCode}
                    </td>
                    <td className="px-5 py-3.5 font-display font-bold text-white">
                      {packet.stockSymbol}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-white tabular-nums">
                      {packet.amount.toFixed(2)} {packet.stockSymbol}
                    </td>
                    <td className="px-5 py-3.5">
                      {renderStatusIndicator(packet.status)}
                    </td>
                    <td className="px-5 py-3.5 text-white/75 tabular-nums">
                      {formatDate(packet.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          console.log(
                            '[Ledger] Fill claim code clicked:',
                            packet.claimCode
                          );
                          onSelectClaimCode(packet.claimCode);
                        }}
                        className="inline-flex min-h-[34px] cursor-pointer items-center whitespace-nowrap shrink-0 rounded-lg border border-[#F4D35E]/40 bg-[#0B6E4F] px-3 py-1 text-xs font-bold text-[#F4D35E] transition-colors hover:bg-[#F4D35E] hover:text-[#084C37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
                      >
                        Use Code
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
