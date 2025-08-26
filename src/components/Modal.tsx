"use client";

import { ReactNode, useEffect } from "react";

export default function Modal({ open, onClose, onBack, children }: { open: boolean; onClose?: () => void; onBack?: () => void; children: ReactNode; }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[92%] max-w-md">
        <div className="card p-6 animate-pop relative">
          {(onClose || onBack) && (
            <div className="absolute -top-10 inset-x-0 flex items-center justify-between px-2">
              <button onClick={onBack} className="rounded-full w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center" aria-label="Back">
                <span className="text-lg">‹</span>
              </button>
              <button onClick={onClose} className="rounded-full w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center" aria-label="Close">
                <span className="text-base">×</span>
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}


