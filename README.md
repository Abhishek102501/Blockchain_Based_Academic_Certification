# CertChain — Trusted credentials. Verified forever.

![CertChain](public/og.png)

**Live demo:** https://certchain-mjjo.onrender.com/

Issue, manage, and verify academic certificates with cryptographic integrity
on **Ethereum Sepolia** (testnet). Highly responsive from 320px phones to
desktop, with MetaMask connect (Sepolia switch prompt, clear error states,
and an "Open in MetaMask app" path on mobile browsers).

> **Current status — read this first**
> The app is live (link above), but the `CertChainRegistry` smart contract
> is implemented and **not deployed yet**. Until a contract address is set in
> `NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS`, the Issue and Verify pages show
> "contract not configured" and **no transaction is sent**. This app never
> fabricates transaction hashes or verification results.
>
> An earlier version of this repo contained an unused localStorage "mock
> chain" that generated random fake tx hashes; it has been deleted. The
> previous issue flow sent a 0 ETH self-transaction carrying a hash
> envelope; that has been replaced by real contract calls.

## How it works

1. An authorized issuer fills in certificate details in the app.
2. The app canonicalizes the fields (stable JSON ordering) and computes
   `keccak256` of that JSON (`lib/cert-utils.ts`).
3. The issuer's wallet calls `issue(certHash)` on `CertChainRegistry`.
   **Only the hash goes on-chain** — no student name, email, grade, or
   document is stored on the blockchain.
4. Anyone can verify without an account: paste the verifier JSON (the app
   recomputes the hash and checks it against the payload) or the hash
   itself; the app calls the contract's `verify(certHash)` read function.
5. The certificate's issuer (or contract owner) can `revoke(certHash)`;
   revoked certificates verify as **revoked**, never as valid.

Contract rules (`contracts/CertChainRegistry.sol`):

- Only owner-authorized issuer wallets can issue (`setIssuer`, owner only;
  the deployer is the first issuer).
- Each hash can be issued once (duplicates revert).
- Revocation is restricted to the certificate's issuer or the owner.
- Events: `CertificateIssued`, `CertificateRevoked`, `IssuerUpdated`.

### What is stored where

| Data | Location |
| --- | --- |
| Certificate hash, issuer address, issue time, revoked flag | On-chain (Sepolia) |
| Certificate fields (name, course, …) | Off-chain — shared as verifier JSON |
| List of certificates issued from this browser | Browser `localStorage` (convenience index only, not proof) |

There is no backend, database, authentication, or IPFS storage in this
repo. Issuer authorization is the wallet allowlist in the contract.

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui ·
wagmi + viem (Sepolia) · Solidity ^0.8.24

## Run locally

```bash
npm install --legacy-peer-deps
cp .env.example .env.local
npm run dev
```

## Deploy the contract (Sepolia)

You need a Sepolia wallet with free test ETH from a faucet.

```bash
DEPLOYER_PRIVATE_KEY=0x... npm run deploy:sepolia
```

This compiles `contracts/CertChainRegistry.sol` with solc and deploys it,
then prints the address. Put it in `.env.local` (and your hosting
environment) and rebuild, because `NEXT_PUBLIC_*` values are baked in at
build time:

```bash
NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS=0x...
```

Never commit a private key or `.env.local`. Use a throwaway testnet wallet.

To authorize another institution wallet, the contract owner calls
`setIssuer(address, true)` (e.g. via Etherscan's Write Contract tab).

## Environment variables

See `.env.example`. Summary:

- `NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS` — deployed registry address.
- `NEXT_PUBLIC_SEPOLIA_RPC_URL` — optional custom Sepolia RPC.
- `DEPLOYER_PRIVATE_KEY`, `SEPOLIA_RPC_URL` — deploy script only.

## Known limitations

- Testnet only; Sepolia ETH has no value and the network can be reset.
- Verification needs the exact certificate fields (or hash); changing any
  field changes the hash, by design.
- The browser-local certificate list is per-device and is not a registry.
- No accounts/roles UI, QR codes, PDF upload, or backend yet.
- Dependencies include some `latest` tags and the lockfile needs
  regeneration (`npm install`) before a production deployment.

## Repository

https://github.com/Abhishek102501/Blockchain_Based_Academic_Certification


## WalletConnect (optional)

MetaMask (injected) works out of the box. For QR-code / mobile
WalletConnect, create a free project ID at https://cloud.reown.com and set
`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in your environment (see
`.env.example`), then redeploy.
