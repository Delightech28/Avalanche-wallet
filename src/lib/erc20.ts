import { Contract, formatUnits, JsonRpcProvider } from "ethers";

export const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
];

export type TokenInfo = {
  address: string;
  symbol: string;
  decimals: number;
  name?: string;
};

export async function readTokenInfo(tokenAddress: string, provider: JsonRpcProvider): Promise<TokenInfo> {
  const c = new Contract(tokenAddress, ERC20_ABI, provider);
  const [symbol, decimals, name] = await Promise.all([
    c.symbol(),
    c.decimals(),
    c.name().catch(() => undefined),
  ]);
  return { address: tokenAddress, symbol, decimals, name };
}

export async function readTokenBalance(token: TokenInfo, owner: string, provider: JsonRpcProvider): Promise<string> {
  const c = new Contract(token.address, ERC20_ABI, provider);
  const raw = await c.balanceOf(owner);
  return formatUnits(raw, token.decimals);
}


