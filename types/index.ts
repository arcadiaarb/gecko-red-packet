export interface TokenizedStock {
  id: string;
  symbol: string;
  name: string;
  priceUsd: number;
  change24h: number;
  issuer: string;
  mintAddress: string;
}

export type RedPacketStatus = 'active' | 'claimed' | 'expired' | 'empty';

export interface RedPacket {
  id: string;
  stockSymbol: string;
  amount: number;
  claimed: boolean;
  status: RedPacketStatus;
  createdAt: string;
  claimCode: string;
  txSignature?: string;
}
