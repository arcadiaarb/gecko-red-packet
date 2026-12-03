import type { RedPacket } from '@/types';

export const mockRedPackets: RedPacket[] = [
  {
    id: 'rp-001',
    stockSymbol: 'NVDAx',
    amount: 0.5,
    claimed: false,
    status: 'active',
    createdAt: '2026-12-03T09:15:00Z',
    claimCode: 'GECKO-NVDA-2026',
  },
  {
    id: 'rp-002',
    stockSymbol: 'TSLAx',
    amount: 0.25,
    claimed: false,
    status: 'active',
    createdAt: '2026-12-03T08:40:00Z',
    claimCode: 'HOHO-TSLA-888',
  },
  {
    id: 'rp-003',
    stockSymbol: 'SPYx',
    amount: 0.15,
    claimed: true,
    status: 'claimed',
    createdAt: '2026-12-02T19:20:00Z',
    claimCode: 'XMAS-SPY-309',
  },
  {
    id: 'rp-004',
    stockSymbol: 'NVDAx',
    amount: 0.1,
    claimed: false,
    status: 'expired',
    createdAt: '2026-11-28T14:00:00Z',
    claimCode: 'SNOW-NVDA-104',
  },
  {
    id: 'rp-005',
    stockSymbol: 'SPYx',
    amount: 0,
    claimed: true,
    status: 'empty',
    createdAt: '2026-11-25T11:10:00Z',
    claimCode: 'PINE-SPY-000',
  },
];
