"use client";

import { useClientStore } from "@/stores/client-store";
import { Client } from "@/types";

export function useInvoiceClient({ id }: { id: Client["id"] }) {
  return useClientStore((state) => state.clients.find((c) => c.id === id));
}
