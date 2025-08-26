import { JsonRpcProvider } from "ethers";

export type EvmNetwork = {
  name: string;
  chainId: number;
  rpcUrl: string;
};

export const AvalancheCChain: EvmNetwork = {
  name: "avalanche",
  chainId: 43114,
  rpcUrl: "https://api.avax.network/ext/bc/C/rpc",
};

let cachedProvider: JsonRpcProvider | null = null;

export function getProvider(network: EvmNetwork = AvalancheCChain): JsonRpcProvider {
  if (cachedProvider) return cachedProvider;
  cachedProvider = new JsonRpcProvider(network.rpcUrl, {
    chainId: network.chainId,
    name: network.name,
  });
  return cachedProvider;
}


