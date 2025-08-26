"use client";

import Link from "next/link";
import { Plus, Import, Search, ChevronRight } from "lucide-react";

export default function OnboardingPage() {
  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-semibold">Add Wallet</h1>
        <p className="text-sm text-gray-400">Create a new wallet or add an existing one.</p>
      </div>

      <div className="space-y-3">
        <Link href="/onboarding/create" className="card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2 bg-white/5 border border-white/10"><Plus size={18} className="text-[color:var(--accent)]" /></div>
            <div>
              <div className="font-semibold">New Wallet</div>
              <div className="text-xs text-gray-400">Create new wallet</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-500" />
        </Link>

        <Link href="/onboarding/import" className="card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2 bg-white/5 border border-white/10"><Import size={18} className="text-[color:var(--accent)]" /></div>
            <div>
              <div className="font-semibold">Import Wallet</div>
              <div className="text-xs text-gray-400">Import with 12/24‑word seed</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-500" />
        </Link>

        <Link href="/onboarding/watch" className="card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2 bg-white/5 border border-white/10"><Search size={18} className="text-[color:var(--accent)]" /></div>
            <div>
              <div className="font-semibold">Watch Account</div>
              <div className="text-xs text-gray-400">Monitor activity without seed</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-500" />
        </Link>

        <div className="text-center text-xs text-gray-500 pt-2">Other Options</div>
        <Link href="/onboarding/import" className="card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2 bg-white/5 border border-white/10"><Import size={18} className="text-[color:var(--accent)]" /></div>
            <div>
              <div className="font-semibold">Testnet Account</div>
              <div className="text-xs text-gray-400">Import wallet with a 24 secret recovery words to Testnet.</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-500" />
        </Link>
      </div>
    </div>
  );
}


