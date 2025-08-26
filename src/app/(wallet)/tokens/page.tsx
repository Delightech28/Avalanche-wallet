"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTokenStore } from "@/store/tokenStore";

export default function TokensPage() {
  const { tokens, balances, addToken, refreshBalances } = useTokenStore();
  const [addr, setAddr] = useState("");

  useEffect(() => {
    refreshBalances();
  }, [refreshBalances]);

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Tokens</h1>
      <div className="flex gap-2">
        <input className="flex-1 p-2 border rounded" placeholder="Token address" value={addr} onChange={(e) => setAddr(e.target.value)} />
        <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={() => { if (addr) addToken(addr).then(() => setAddr("")); }}>Add</button>
      </div>
      <div className="space-y-2">
        {tokens.length === 0 && <div className="text-sm text-gray-500">No tokens added</div>}
        {tokens.map((t) => (
          <div key={t.address} className="p-3 border rounded flex items-center justify-between">
            <div>
              <div className="font-semibold">{t.symbol}</div>
              <div className="text-xs text-gray-500 break-all">{t.address}</div>
            </div>
            <div className="text-right">
              <div>{balances[t.address] ?? "0"}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-2 rounded border" onClick={refreshBalances}>Refresh</button>
        <Link className="px-3 py-2 rounded border inline-block" href="/dashboard">Back</Link>
      </div>
    </div>
  );
}


