"use client";

import { useEffect, useState } from "react";
import { generateMnemonic, validateMnemonic } from "@/lib/wallet";
import { saveEncrypted } from "@/lib/storage";
import { useWalletStore } from "@/store/walletStore";
import { useToastStore } from "@/components/Toast";
import { useRouter } from "next/navigation";
import Modal from "@/components/Modal";
import { Cog, Check } from "lucide-react";
import Link from "next/link";

export default function CreateWalletPage() {
  const [mnemonic, setMnemonic] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmWordIndex, setConfirmWordIndex] = useState<number | null>(null);
  const [confirmInput, setConfirmInput] = useState("");
  const setFromMnemonic = useWalletStore((s) => s.setFromMnemonic);
  const push = useToastStore((s) => s.push);
  const router = useRouter();
  const [showGenerating, setShowGenerating] = useState(false);
  const [showCreated, setShowCreated] = useState(false);
  const [showBackupNotice, setShowBackupNotice] = useState(false);
  const [showPhrase, setShowPhrase] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [verifyIdx, setVerifyIdx] = useState<number[]>([]); // 0-based indices
  const [verifyInputs, setVerifyInputs] = useState<string[]>(["", "", ""]);

  async function handleCreate() {
    setShowGenerating(true);
    const m = await generateMnemonic(24);
    setMnemonic(m);
    const words = m.split(" ");
    const idx = Math.floor(Math.random() * words.length);
    setConfirmWordIndex(idx);
    setConfirmInput("");
    setTimeout(() => {
      setShowGenerating(false);
      setShowCreated(true);
      setTimeout(() => {
        setShowCreated(false);
        setShowBackupNotice(true);
      }, 1600);
    }, 5000);
  }

  // Auto-start generation as soon as the page opens
  useEffect(() => {
    handleCreate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function closeAllAndGoHome() {
    setShowGenerating(false);
    setShowCreated(false);
    setShowBackupNotice(false);
    setShowPhrase(false);
    setShowVerify(false);
    router.push("/");
  }

  async function handleSave() {
    const trimmed = mnemonic.trim();
    if (!validateMnemonic(trimmed)) { push("Generate mnemonic first", "error"); return; }
    if (!password) { push("Set a password to encrypt your seed", "error"); return; }
    if (confirmWordIndex !== null) {
      const w = trimmed.split(" ")[confirmWordIndex] ?? "";
      if ((confirmInput || "").trim().toLowerCase() !== w) { push(`Word #${confirmWordIndex + 1} does not match`, "error"); return; }
    }
    await saveEncrypted("seed", trimmed, password);
    setFromMnemonic(trimmed, 0);
    push("Wallet created", "success");
    router.push("/dashboard");
  }

  function HeroBackdrop() {
    return (
      <div className="fixed inset-0 -z-10 flex items-center justify-center p-6">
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
              <div className="shrink-0 mt-1 rounded-full p-2 bg-white/5 border border-white/10" />
              <div>
                <div className="font-semibold">World-class speed</div>
                <p className="text-sm text-gray-400">Built on Avalanche C-Chain. Transactions confirm in seconds with low fees.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-1 rounded-full p-2 bg-white/5 border border-white/10" />
              <div>
                <div className="font-semibold">End‑to‑end security</div>
                <p className="text-sm text-gray-400">Your keys stay on your device. Non‑custodial by design.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      {(showGenerating || showCreated || showBackupNotice || showPhrase || showVerify) && <HeroBackdrop />}
      <Modal open={showGenerating} onClose={closeAllAndGoHome} onBack={closeAllAndGoHome}>
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full w-24 h-24 bg-red-500/20 flex items-center justify-center">
            <Cog size={44} className="text-red-500 animate-spin" />
          </div>
          <div className="text-xl font-semibold">Generating wallet...</div>
        </div>
      </Modal>
      <Modal open={showCreated} onClose={closeAllAndGoHome} onBack={() => { setShowCreated(false); setShowGenerating(true); }}>
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full w-24 h-24 bg-green-500/20 flex items-center justify-center">
            <Check size={44} className="text-green-400" />
          </div>
          <div className="text-xl font-semibold">Your wallet has just been created!</div>
        </div>
      </Modal>
      <Modal open={showBackupNotice} onClose={closeAllAndGoHome} onBack={() => { setShowBackupNotice(false); setShowCreated(true); }}>
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 rounded-2xl bg-blue-500/20 border border-white/10 animate-float" />
            <div className="absolute -bottom-2 -right-3 p-2 bg-white/10 rounded-lg border border-white/10 animate-wiggle">
              <div className="w-5 h-1 bg-blue-400 rounded" />
            </div>
          </div>
          <div className="text-2xl font-extrabold">Grab a pen<br />and a piece of paper</div>
          <p className="text-sm text-gray-400">
            Write down your 24-word recovery phrase. It's the only way to access and
            recover your wallet on a new device. Never share it. Do not email or screenshot it.
          </p>
          <button className="btn-primary w-full px-3 py-3 rounded-lg" onClick={() => { setShowBackupNotice(false); setShowPhrase(true); }}>Continue</button>
        </div>
      </Modal>
      <Modal open={showPhrase} onClose={closeAllAndGoHome} onBack={() => { setShowPhrase(false); setShowBackupNotice(true); }}>
        <div className="space-y-4">
          <div className="text-center text-2xl font-extrabold">Your recovery phrase</div>
          <p className="text-sm text-gray-400 text-center">Write down these 24 words in order and store them safely.</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {mnemonic.split(" ").map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-gray-400 w-6 text-right">{i + 1}.</span>
                <span className="font-medium">{w}</span>
              </div>
            ))}
          </div>
          <button
            className="btn-primary w-full px-3 py-3 rounded-lg"
            onClick={() => {
              // pick three unique random indices from 0..23
              const chosen = new Set<number>();
              while (chosen.size < 3) {
                chosen.add(Math.floor(Math.random() * 24));
              }
              const arr = Array.from(chosen).sort((a, b) => a - b);
              setVerifyIdx(arr);
              setVerifyInputs(["", "", ""]);
              setShowPhrase(false);
              setShowVerify(true);
            }}
          >
            Continue
          </button>
        </div>
      </Modal>
      <Modal open={showVerify} onClose={closeAllAndGoHome} onBack={() => { setShowVerify(false); setShowPhrase(true); }}>
        <div className="space-y-4">
          <div className="text-center text-2xl font-extrabold">So, let’s check</div>
          <p className="text-sm text-gray-400 text-center">
            To check whether you’ve written down your recovery phrase correctly, please enter the {verifyIdx.map((v, i) => `${v + 1}${i < verifyIdx.length - 1 ? (i === verifyIdx.length - 2 ? ", and " : ", ") : ""}`).join("")} words.
          </p>
          {(() => {
            const words = mnemonic.split(" ");
            const matches = verifyIdx.map((idx, i) => (verifyInputs[i] || "").trim().toLowerCase() === (words[idx] || "").toLowerCase());
            const allMatch = matches.length === verifyIdx.length && matches.every(Boolean);
            return (
              <>
                {verifyIdx.map((idx, i) => {
                  const val = (verifyInputs[i] || "").trim();
                  const isFilled = val.length > 0;
                  const isMatch = matches[i];
                  const border = isMatch ? "border-green-500" : isFilled ? "border-red-500" : "border-white/20";
                  const bg = isMatch ? "bg-green-500/10" : isFilled ? "bg-red-500/10" : "bg-transparent";
                  return (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        className={`flex-1 p-2 border rounded outline-none focus:outline-none focus:ring-0 ${border} ${bg}`}
                        placeholder={`${idx + 1}`}
                        value={verifyInputs[i]}
                        onChange={(e) => {
                          const next = [...verifyInputs];
                          next[i] = e.target.value.toLowerCase();
                          setVerifyInputs(next);
                        }}
                      />
                    </div>
                  );
                })}
                <button
                  className="btn-primary w-full px-3 py-3 rounded-lg disabled:opacity-50"
                  disabled={!allMatch}
                  onClick={() => {
                    if (!allMatch) return;
                    setShowVerify(false);
                    push("Backup confirmed", "success");
                  }}
                >
                  Continue
                </button>
              </>
            );
          })()}
        </div>
      </Modal>
    </div>
  );
}


