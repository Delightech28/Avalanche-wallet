"use client";

import QRCode from "react-qr-code";
import Link from "next/link";
import { useWalletStore } from "@/store/walletStore";

export default function ReceivePage() {
  const address = useWalletStore((s) => s.address);

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Receive AVAX</h1>
      {address ? (
        <div className="flex flex-col items-center gap-4">
          <QRCode value={address} size={180} />
          <div className="font-mono break-all text-sm">{address}</div>
        </div>
      ) : (
        <div>No wallet address. Go to onboarding.</div>
      )}
      <Link className="px-3 py-2 rounded border inline-block" href="/dashboard">Back</Link>
    </div>
  );
}


