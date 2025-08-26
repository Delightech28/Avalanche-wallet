"use client";

import { useState } from "react";
import Link from "next/link";
import { Wallet, parseEther, isAddress } from "ethers";
import { getProvider } from "@/lib/provider";
import { useWalletStore } from "@/store/walletStore";
import { useToastStore } from "@/components/Toast";

export default function SendPage() {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const privateKey = useWalletStore((s) => s.privateKey);
  const push = useToastStore((s) => s.push);

  async function handleSend() {
    try {
      if (!privateKey) { push("No wallet loaded. Go to onboarding.", "error"); return; }
      if (!isAddress(to)) { push("Invalid recipient address", "error"); return; }
      const value = parseEther(amount || "0");
      setSending(true);
      setTxHash(null);
      const provider = getProvider();
      const wallet = new Wallet(privateKey, provider);
      const tx = await wallet.sendTransaction({ to, value });
      const receipt = await tx.wait();
      setTxHash(receipt?.hash ?? tx.hash);
      push("Transaction sent", "success");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      push(`Send failed: ${message}`, "error");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Send AVAX</h1>
      <input className="w-full p-2 border rounded" placeholder="Recipient address" value={to} onChange={(e) => setTo(e.target.value)} />
      <input className="w-full p-2 border rounded" placeholder="Amount (AVAX)" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <div className="flex gap-2 items-center">
        <button disabled={sending} className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50" onClick={handleSend}>{sending ? "Sending..." : "Send"}</button>
        <Link className="px-3 py-2 rounded border" href="/dashboard">Back</Link>
      </div>
      {txHash && (
        <div className="text-sm break-all">
          Tx Hash: <a className="underline" href={`https://snowtrace.io/tx/${txHash}`} target="_blank" rel="noreferrer">{txHash}</a>
        </div>
      )}
    </div>
  );
}


