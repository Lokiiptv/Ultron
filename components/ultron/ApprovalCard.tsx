"use client";

import React, { useState } from "react";
import { ApprovalRequest } from "../../lib/types";
import { AlertTriangle, Check, X, Edit3, ShieldAlert } from "lucide-react";

interface ApprovalCardProps {
  request: ApprovalRequest;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onEdit: (id: string, updatedPayload: any) => void;
}

export function ApprovalCard({
  request,
  onApprove,
  onReject,
  onEdit,
}: ApprovalCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(
    JSON.stringify(request.payload, null, 2)
  );

  const handleSaveEdit = () => {
    try {
      const parsed = JSON.parse(editText);
      onEdit(request.id, parsed);
      setIsEditing(false);
    } catch (e) {
      alert("Invalid JSON format. Please ensure valid syntax.");
    }
  };

  return (
    <div className="relative rounded-2xl bg-[#0E1424]/95 border-2 border-[#FF7A1A]/40 p-5 shadow-2xl backdrop-blur-xl transition-all duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#FF7A1A]/20 text-[#FF7A1A] border border-[#FF7A1A]/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-hud text-[10px] bg-[#FF7A1A] text-[#060912] font-black px-2 py-0.5 rounded-full">
                APPROVAL REQUIRED
              </span>
              <span className="font-mono-hud text-[10px] text-[#9FB0D6]">
                {request.createdAt}
              </span>
            </div>
            <h4 className="font-space font-bold text-white text-base mt-0.5">
              {request.title}
            </h4>
          </div>
        </div>

        <span
          className={`font-mono-hud text-[11px] font-bold px-2.5 py-1 rounded-full ${
            request.status === "approved"
              ? "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30"
              : request.status === "rejected"
              ? "bg-[#DC2626]/20 text-[#DC2626] border border-[#DC2626]/30"
              : "bg-[#FF7A1A]/20 text-[#FF7A1A] border border-[#FF7A1A]/30"
          }`}
        >
          {request.status.toUpperCase()}
        </span>
      </div>

      {/* Summary Content */}
      <div className="py-3.5">
        <p className="text-sm text-white/90 leading-relaxed font-sans mb-3">
          {request.summary}
        </p>

        {/* Payload details preview or edit */}
        {isEditing ? (
          <div className="space-y-2">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={4}
              className="w-full bg-[#060912] border border-[#3CC8FF]/50 rounded-xl p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:ring-1 focus:ring-[#3CC8FF]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 text-xs rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1 text-xs rounded-lg bg-[#3CC8FF] text-[#060912] font-bold hover:bg-[#3CC8FF]/80 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#060912]/80 border border-white/5 rounded-xl p-3 font-mono text-xs text-[#9FB0D6] overflow-x-auto max-h-32">
            <pre>{JSON.stringify(request.payload, null, 2)}</pre>
          </div>
        )}
      </div>

      {/* Action Buttons: Approve (Gradient) / Edit (Secondary white) / Cancel (Red outline) */}
      {request.status === "pending" && (
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
          <button
            onClick={() => onReject(request.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono-hud font-bold border border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626]/10 active:scale-95 transition-all"
          >
            <X className="w-3.5 h-3.5" />
            Cancel
          </button>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono-hud font-bold bg-white text-[#0E1424] hover:bg-white/90 active:scale-95 transition-all shadow-md"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit
          </button>

          <button
            onClick={() => onApprove(request.id)}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-mono-hud font-black bg-gradient-sig text-[#060912] hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-[#FF7A1A]/20"
          >
            <Check className="w-4 h-4" />
            Approve
          </button>
        </div>
      )}
    </div>
  );
}
