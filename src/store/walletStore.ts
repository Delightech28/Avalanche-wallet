import { create } from "zustand";
import { persist } from "zustand/middleware";
import { deriveAccount } from "@/lib/wallet";

type WalletState = {
  address: string | null;
  privateKey: string | null;
  index: number;
  setFromMnemonic: (mnemonic: string, index?: number) => void;
  reset: () => void;
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      address: null,
      privateKey: null,
      index: 0,
      setFromMnemonic: (mnemonic: string, index: number = 0) => {
        const acct = deriveAccount(mnemonic, index);
        set({ address: acct.address, privateKey: acct.privateKey, index: acct.index });
      },
      reset: () => set({ address: null, privateKey: null, index: 0 }),
    }),
    {
      name: "avaw:wallet",
      partialize: (state) => ({ address: state.address, index: state.index }),
    }
  )
);


