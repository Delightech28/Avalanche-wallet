"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatEther } from "ethers";
import { getProvider } from "@/lib/provider";
import { useWalletStore } from "@/store/walletStore";

export default function DashboardPage() {
  const address = useWalletStore((s) => s.address);
  const [balance, setBalance] = useState<string>("0");

  useEffect(() => {
    let ignore = false;
    async function run() {
      if (!address) return;
      const provider = getProvider();
      const bal = await provider.getBalance(address);
      if (!ignore) setBalance(formatEther(bal));
    }
    run();
    return () => { ignore = true; };
  }, [address]);

  if (!address) {
    return (
      <div className="max-w-md mx-auto p-6 space-y-4">
        <h1 className="text-2xl font-semibold">No wallet set</h1>
        <Link className="px-3 py-2 rounded bg-black text-white inline-block" href="/onboarding">Go to Onboarding</Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="p-4 rounded border">
        <div className="text-sm text-gray-500">Address</div>
        <div className="font-mono break-all">{address}</div>
      </div>
      <div className="p-4 rounded border">
        <div className="text-sm text-gray-500">AVAX Balance</div>
        <div className="text-xl font-semibold">{balance}</div>
      </div>
      <div className="flex gap-2">
        <Link className="px-3 py-2 rounded bg-blue-600 text-white" href="/send">Send</Link>
        <Link className="px-3 py-2 rounded border" href="/receive">Receive</Link>
        <Link className="px-3 py-2 rounded border" href="/tokens">Tokens</Link>
      </div>
    </div>
  );
}


