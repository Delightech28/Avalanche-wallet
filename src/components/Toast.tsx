"use client";

import { create } from "zustand";

type Toast = { id: number; message: string; type?: "success" | "error" | "info" };

type ToastState = {
  toasts: Toast[];
  push: (message: string, type?: Toast["type"]) => void;
  remove: (id: number) => void;
};

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, type = "info") => set((s) => {
    const id = Date.now() + Math.random();
    return { toasts: [...s.toasts, { id, message, type }] };
  }),
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function ToastContainer() {
  const { toasts, remove } = useToastStore();
  return (
    <div className="fixed bottom-4 inset-x-0 px-4 z-50 flex flex-col items-center gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`min-w-[260px] max-w-[480px] w-full card p-3 border flex items-center justify-between ${
            t.type === "error" ? "border-red-500/40" : t.type === "success" ? "border-green-500/40" : ""
          }`}
        >
          <span className="text-sm">{t.message}</span>
          <button className="text-xs text-gray-400" onClick={() => remove(t.id)}>Close</button>
        </div>
      ))}
    </div>
  );
}


