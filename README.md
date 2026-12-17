# Gecko Red Packet 🦎🧧

**Tokenized stock red packets on Solana, priced live with CoinGecko data.**

Gecko Red Packet lets anyone send tokenized stocks (NVDAx, SPYx, TSLAx) as Christmas-themed red packets on Solana. Pick a stock, wrap a packet, share a claim code — the recipient opens it and receives the token.

Built for the **Long Tail** hackathon on Superteam Earn — **Consumer Apps** track.

---

## 🎥 Demo

**Video:** https://x.com/heisarcadia/status/2132719647879200791?a=U1CMtNefhEVFTlwKifY&s=46
**Live app:** https://gecko-red-packet.vercel.app
**Repo:** https://github.com/arcadiaarb/gecko-red-packet

The demo shows: connecting a Solana wallet → selecting a tokenized stock → creating a red packet → claiming it from a second wallet.

---

## ✨ What It Does

1. **Connect a Solana wallet** — Phantom, Solflare, or Backpack.
2. **Browse tokenized stocks** — NVDAx, SPYx, TSLAx with live USD prices and 24h change from CoinGecko's RWA endpoints.
3. **Wrap a red packet** — pick a stock, enter a quantity, generate a shareable claim code.
4. **Claim a red packet** — enter the code, receive the tokenized stock.

Christmas-themed UI: deep green `#0B6E4F`, festive red `#C0392B`, gold `#F4D35E`, with a monochrome gecko watermark at low opacity.

> **`TODO`** — If any step above is not fully on-chain in your submission, rewrite it honestly (e.g. "create and claim are simulated in demo mode"). Judges reward an accurate description far more than an inflated one.

---

---

## 🧱 Stack

| Layer | Choice |
|---|---|
| Frontend | Vite + React + TypeScript |
| Styling | Tailwind CSS |
| Wallet | `@solana/wallet-adapter-react` + `-react-ui` |
| Chain | Solana (`@solana/web3.js` v1) |
| Prices | CoinGecko RWA API |
| Red packets | `@onchain-contracts/solana-redpacket-sdk` |

> **`TODO`** — Delete any row not actually in `package.json`, add any you used.

---

## 🚀 Run Locally

**Prerequisites:** Node.js 20+

```bash
git clone https://github.com/arcadiaarb/gecko-red-packet.git
cd gecko-red-packet

npm install

cp .env.example .env.local
# add your CoinGecko API key to .env.local

npm run dev
```

The app runs on the Vite dev server (usually `http://localhost:5173`).

### Environment Variables

`.env.example`:

```bash
VITE_COINGECKO_API_KEY=your_key_here
```

**Never commit `.env.local`.** Only `VITE_`-prefixed variables are exposed to the browser in Vite.

> **`TODO`** — Verify the variable name matches what your code actually reads:
> ```bash
> grep -r "import.meta.env" src/
> ```

---

## 🔌 How CoinGecko API is used

CoinGecko is the **pricing and discovery layer** for every asset in the app.

- **Discovery** — the stock selector is populated from CoinGecko's RWA endpoints (`GET /api/v3/rwas/markets?asset_type=stock`), so the token list isn't hardcoded.
- **Pricing** — each stock card and each red packet shows a live USD value computed from that data, including the 24h change badge. The packet's dollar value is derived from CoinGecko, not a static number.
- **Why RWA endpoints** — they report **on-chain tokenized market data**, not the underlying equity spot price. That's the correct price for an SPL token, not a share.
- **Attribution** — "Data by CoinGecko API" appears on the stock cards and in the footer.

> **`TODO`** — If the live fetch isn't wired into the UI yet, this section must say so. Run `grep -rn "rwas\|coingecko" src/` and confirm.

---

## ⛓️ How Solana is used

Solana is the **settlement layer** — the red packet is an SPL token transfer.

- **Wallet** — users connect Phantom, Solflare, or Backpack via the Solana Wallet Adapter (Wallet Standard). The connected public key is the sender on every packet.
- **Asset** — the stocks are tokenized equities issued as SPL tokens on Solana (xStocks: NVDAx, SPYx, TSLAx), each with its real mint address.
- **Create** — wrapping a packet transfers the SPL token amount from the sender's wallet via `@onchain-contracts/solana-redpacket-sdk`. The transaction is built, signed, and confirmed on Solana.
- **Claim** — the recipient enters the claim code, the SDK builds a claim transaction, and the SPL token moves to the recipient's wallet. Status is read from chain.
- **Cluster** — `TODO: state devnet or mainnet-beta explicitly.`

> **`TODO`** — If create/claim is simulated, say so here. See the honest fallback I drafted.

---

## 🗂️ Project Structure

```
gecko-red-packet/
├── data/                 # Typed mock tokenized stock data
├── docs/screenshots/     # Screenshots for this README
├── src/
│   ├── components/       # UI components (Footer, WalletProvider, …)
│   └── ...
├── types/                # TokenizedStock, RedPacket, RedPacketStatus
├── .env.example
├── index.html
├── vite.config.ts
└── tsconfig.json
```

---

## 🧠 Key Types

```typescript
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
}
```

---

## ⚙️ Vite Configuration Notes

Solana packages assume Node.js globals that don't exist in the browser. `vite.config.ts` includes:

- **`vite-plugin-node-polyfills`** — polyfills `buffer`, `crypto`, `stream`, `util`, `process`.
- **`resolve.dedupe`** — forces a single copy of React and the Solana adapter packages.

If you see `Failed to resolve import "@solana/..."`, clear the cache and restart:

```bash
rm -rf node_modules/.vite
npm run dev
```

---

## 🎨 Design Notes

- **Palette:** green `#0B6E4F`, red `#C0392B`, gold `#F4D35E`, white body text.
- **Semantics:** green = create/send, red = claim/open.
- **Gecko watermark:** monochrome line-art at ~8% opacity.

---

## 📊 Data Attribution

**Data by CoinGecko API.**

Tokenized stock prices come from CoinGecko's RWA market endpoints and reflect **on-chain tokenized market data**, not the underlying equity spot price. Attribution appears in the footer and on the stock cards.

---

## ⚠️ Disclaimer

Tokenized stocks are **tokens**, not shares. Redemption for underlying equity depends on the issuer and may require KYC or be region-restricted. On-chain liquidity outside US market hours can be thin. This is a hackathon prototype — not financial advice.

---

## 🛣️ Roadmap

- [x] Christmas-themed UI with typed stock and red packet models
- [x] Solana wallet connect
- [x] CoinGecko RWA pricing for tokenized stocks
- [ ] **`TODO`** — check below only if they work end-to-end
- [ ] On-chain red packet creation (SPL token transfer)
- [ ] On-chain red packet claim
- [ ] Claim link sharing and QR codes

---

## 📅 Build Timeline

Built from scratch from **1 December 2026** onwards for the Long Tail hackathon. No pre-existing codebase was used; the UI was generated with Google AI Studio and then adapted with TypeScript types, wallet integration, and CoinGecko data.

---

## 🏆 Hackathon

**Long Tail** — Superteam Earn, **Consumer Apps** track.
Theme: the long tail of markets — from Bitcoin to tokenized stocks and newly minted Solana tokens.

---

## 📄 License

MIT — see [LICENSE](./LICENSE).
