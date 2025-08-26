import * as bip39 from "bip39";
import { HDNodeWallet, Mnemonic } from "ethers";

// Avalanche C-Chain uses Ethereum derivation: m/44'/60'/0'/0/index
export const DEFAULT_DERIVATION_PATH_PREFIX = "m/44'/60'/0'/0/";

export async function generateMnemonic(words: 12 | 24 = 12): Promise<string> {
  const strength = words === 24 ? 256 : 128;
  return bip39.generateMnemonic(strength);
}

export function validateMnemonic(mnemonic: string): boolean {
  return bip39.validateMnemonic(mnemonic);
}

export type DerivedAccount = {
  address: string;
  privateKey: string; // hex 0x
  path: string;
  index: number;
};

export function deriveAccount(mnemonic: string, index: number = 0): DerivedAccount {
  const trimmed = mnemonic.trim().toLowerCase();
  if (!bip39.validateMnemonic(trimmed)) {
    throw new Error("Invalid mnemonic");
  }

  const path = `${DEFAULT_DERIVATION_PATH_PREFIX}${index}`;
  const wallet = HDNodeWallet.fromMnemonic(Mnemonic.fromPhrase(trimmed), path);
  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    path,
    index,
  };
}


