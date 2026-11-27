"use client";

import React from "react";
import { useUltron } from "../../lib/context/UltronContext";
import { ToastContainer } from "./Toast";

export function ToastContainerWrapper() {
  const { toasts } = useUltron();
  return <ToastContainer toasts={toasts} />;
}
