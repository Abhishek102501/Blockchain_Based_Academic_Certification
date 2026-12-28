/**
 * Deploy CertChainRegistry to Sepolia.
 *
 * Usage:
 *   DEPLOYER_PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... npm run deploy:sepolia
 *
 * The deployer wallet needs Sepolia test ETH (free from a faucet).
 * Never commit a private key. After deployment, copy the printed address
 * into .env.local as NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS and restart /
 * redeploy the frontend (NEXT_PUBLIC_* values are baked in at build time).
 */
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"
import solc from "solc"
import { createPublicClient, createWalletClient, http } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { sepolia } from "viem/chains"

const privateKey = process.env.DEPLOYER_PRIVATE_KEY
if (!privateKey) {
  console.error("Set DEPLOYER_PRIVATE_KEY (Sepolia test wallet only). Aborting.")
  process.exit(1)
}
const rpcUrl = process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const source = readFileSync(join(root, "contracts/CertChainRegistry.sol"), "utf8")

const output = JSON.parse(
  solc.compile(
    JSON.stringify({
      language: "Solidity",
      sources: { "CertChainRegistry.sol": { content: source } },
      settings: {
        optimizer: { enabled: true, runs: 200 },
        outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } },
      },
    }),
  ),
)

const errors = (output.errors ?? []).filter((e) => e.severity === "error")
if (errors.length) {
  console.error(errors.map((e) => e.formattedMessage).join("\n"))
  process.exit(1)
}

const artifact = output.contracts["CertChainRegistry.sol"].CertChainRegistry
const account = privateKeyToAccount(privateKey.startsWith("0x") ? privateKey : `0x${privateKey}`)
const wallet = createWalletClient({ account, chain: sepolia, transport: http(rpcUrl) })
const publicClient = createPublicClient({ chain: sepolia, transport: http(rpcUrl) })

console.log(`Deploying from ${account.address} on Sepolia…`)
const hash = await wallet.deployContract({
  abi: artifact.abi,
  bytecode: `0x${artifact.evm.bytecode.object}`,
})
console.log(`Deploy tx: https://sepolia.etherscan.io/tx/${hash}`)
const receipt = await publicClient.waitForTransactionReceipt({ hash })
console.log(`Contract: https://sepolia.etherscan.io/address/${receipt.contractAddress}`)
console.log(`\nSet this in .env.local (and your hosting env), then rebuild:\nNEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS=${receipt.contractAddress}`)
