import { isAddress, type Address } from "viem"

/**
 * CertChainRegistry configuration.
 *
 * The contract is NOT deployed yet. After deploying to Sepolia with
 * `npm run deploy:sepolia`, set NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS
 * to the printed address. Until then issue/verify/revoke are disabled
 * in the UI with an explicit "not configured" message — the app never
 * fabricates a transaction.
 */
const rawAddress = process.env.NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS?.trim()

export const CERTCHAIN_CONTRACT_ADDRESS: Address | undefined =
  rawAddress && isAddress(rawAddress) ? rawAddress : undefined

export const isContractConfigured = Boolean(CERTCHAIN_CONTRACT_ADDRESS)

export const SEPOLIA_CHAIN_ID = 11155111

export function sepoliaTxUrl(txHash: string) {
  return `https://sepolia.etherscan.io/tx/${txHash}`
}

export function sepoliaAddressUrl(address: string) {
  return `https://sepolia.etherscan.io/address/${address}`
}

export const certChainRegistryAbi = [
  {
    type: "function",
    name: "issue",
    stateMutability: "nonpayable",
    inputs: [{ name: "certHash", type: "bytes32" }],
    outputs: [],
  },
  {
    type: "function",
    name: "revoke",
    stateMutability: "nonpayable",
    inputs: [{ name: "certHash", type: "bytes32" }],
    outputs: [],
  },
  {
    type: "function",
    name: "verify",
    stateMutability: "view",
    inputs: [{ name: "certHash", type: "bytes32" }],
    outputs: [
      { name: "valid", type: "bool" },
      { name: "revoked", type: "bool" },
      { name: "issuer", type: "address" },
      { name: "issuedAt", type: "uint64" },
    ],
  },
  {
    type: "function",
    name: "isIssuer",
    stateMutability: "view",
    inputs: [{ name: "", type: "address" }],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    type: "function",
    name: "setIssuer",
    stateMutability: "nonpayable",
    inputs: [
      { name: "issuer", type: "address" },
      { name: "authorized", type: "bool" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "owner",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "address" }],
  },
  {
    type: "event",
    name: "CertificateIssued",
    inputs: [
      { name: "certHash", type: "bytes32", indexed: true },
      { name: "issuer", type: "address", indexed: true },
      { name: "issuedAt", type: "uint64", indexed: false },
    ],
  },
  {
    type: "event",
    name: "CertificateRevoked",
    inputs: [
      { name: "certHash", type: "bytes32", indexed: true },
      { name: "revokedBy", type: "address", indexed: true },
    ],
  },
  {
    type: "event",
    name: "IssuerUpdated",
    inputs: [
      { name: "issuer", type: "address", indexed: true },
      { name: "authorized", type: "bool", indexed: false },
    ],
  },
] as const
