"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, XCircle } from "lucide-react";
import { ToastMessage } from "../../lib/context/UltronContext";

interface ToastProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastProps) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 pointer-events-none">
      {toasts.map((toast) => {
        let icon = <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />;
        if (toast.type === "error") {
          icon = <XCircle className="w-4 h-4 text-[#DC2626]" />;
        } else if (toast.type === "warning") {
          icon = <AlertCircle className="w-4 h-4 text-[#FF7A1A]" />;
        } else if (toast.type === "info") {
          icon = <Info className="w-4 h-4 text-[#3CC8FF]" />;
        }

        return (
          <div
            key={toast.id}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0E1424] text-white border border-white/20 shadow-2xl backdrop-blur-xl animate-bounce-in pointer-events-auto"
            style={{
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.6), 0 0 15px rgba(34, 197, 94, 0.15)",
            }}
          >
            {icon}
            <span className="font-space text-xs font-semibold text-white/95">
              {toast.text}
            </span>
          </div>
        );
      })}
    </div>
  );
}
