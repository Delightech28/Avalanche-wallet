"use client";

import { useState } from "react";
import Link from "next/link";
import { validateMnemonic } from "@/lib/wallet";
import { saveEncrypted } from "@/lib/storage";
import { useWalletStore } from "@/store/walletStore";
import { useToastStore } from "@/components/Toast";
import { useRouter } from "next/navigation";

export default function ImportSeedPage() {
  const [mnemonic, setMnemonic] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const setFromMnemonic = useWalletStore((s) => s.setFromMnemonic);
  const push = useToastStore((s) => s.push);
  const router = useRouter();

  async function handleImport() {
    try {
      const trimmed = mnemonic.trim();
      if (!validateMnemonic(trimmed)) { push("Invalid mnemonic", "error"); return; }
      if (!password) { push("Set a password to encrypt your seed", "error"); return; }
      setLoading(true);
      await saveEncrypted("seed", trimmed, password);
      setFromMnemonic(trimmed, 0);
      push("Wallet imported", "success");
      router.push("/dashboard");
    } catch (e) {
      push("Import failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Import Seed</h1>
      <textarea
        className="w-full h-28 p-2 border rounded"
        placeholder="Enter your 12/24-word seed"
        value={mnemonic}
        onChange={(e) => setMnemonic(e.target.value)}
      />
      <input
        type="password"
        className="w-full p-2 border rounded"
        placeholder="Encryption password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="grid gap-2">
        <button disabled={loading} className="btn-primary w-full px-3 py-3 rounded-lg disabled:opacity-60" onClick={handleImport}>{loading ? "Importing..." : "Import & Continue"}</button>
        <Link className="w-full px-3 py-3 rounded-lg border text-center" href="/onboarding">Back</Link>
      </div>
    </div>
  );
}


