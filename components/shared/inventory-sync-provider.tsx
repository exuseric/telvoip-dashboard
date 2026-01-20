"use client";

import { useInvoiceUrlSync } from "@/hooks/use-invoice-url-sync";
export default function InvoiceUrlSyncProvider({ children }: { children: React.ReactNode }) {
  useInvoiceUrlSync();

  return <>{children}</>;
}
