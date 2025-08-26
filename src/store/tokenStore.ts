import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProvider } from "@/lib/provider";
import { readTokenInfo, readTokenBalance, TokenInfo } from "@/lib/erc20";
import { useWalletStore } from "@/store/walletStore";

type TokenState = {
  tokens: TokenInfo[];
  balances: Record<string, string>;
  addToken: (address: string) => Promise<void>;
  refreshBalances: () => Promise<void>;
};

export const useTokenStore = create<TokenState>()(
  persist(
    (set, get) => ({
      tokens: [],
      balances: {},
      addToken: async (address: string) => {
        const provider = getProvider();
        const info = await readTokenInfo(address, provider);
        set({ tokens: [...get().tokens, info] });
      },
      refreshBalances: async () => {
        const address = useWalletStore.getState().address;
        if (!address) return;
        const provider = getProvider();
        const entries = await Promise.all(
          get().tokens.map(async (t) => [t.address, await readTokenBalance(t, address, provider)] as const)
        );
        const map: Record<string, string> = {};
        for (const [addr, bal] of entries) map[addr] = bal;
        set({ balances: map });
      },
    }),
    {
      name: "avaw:tokens",
    }
  )
);


