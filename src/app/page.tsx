import Link from "next/link";
import { Rocket, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold leading-tight">
            Welcome
            <br />
            <span className="text-[color:var(--accent)]">to Avalanche Wallet</span>
          </h1>
        </div>

        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 rounded-full p-2 bg-white/5 border border-white/10">
              <Rocket size={18} className="text-[color:var(--accent)]" />
            </div>
            <div>
              <div className="font-semibold">World-class speed</div>
              <p className="text-sm text-gray-400">
                Built on Avalanche C-Chain. Transactions confirm in seconds with low fees.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 rounded-full p-2 bg-white/5 border border-white/10">
              <ShieldCheck size={18} className="text-[color:var(--accent)]" />
            </div>
            <div>
              <div className="font-semibold">End‑to‑end security</div>
              <p className="text-sm text-gray-400">
                Your keys stay on your device. Non‑custodial by design.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link href="/onboarding" className="btn-primary w-full block text-center py-3 rounded-xl font-medium">
            Get started
          </Link>
        </div>
      </div>
    </div>
  );
}
