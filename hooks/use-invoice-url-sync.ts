"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useInvoiceModalStore from "@/stores/invoice-store";

export function useInvoiceUrlSync() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isOpen = useInvoiceModalStore((state) => state.isOpen);
  const invoiceNumber = useInvoiceModalStore((state) => state.invoiceNumber);
  const setInvoiceNumber = useInvoiceModalStore((state) => state.setInvoiceNumber);

  const prevInvoiceNumberRef = useRef<string | null>(invoiceNumber);
  const prevUrlInvoiceNumberRef = useRef<string | null>(null);

  useEffect(() => {
    const urlInvoiceNumber = searchParams.get("invoice");

    const urlChanged = urlInvoiceNumber !== prevUrlInvoiceNumberRef.current;
    const storeChanged = invoiceNumber !== prevInvoiceNumberRef.current;

    if (urlChanged) {
      if (urlInvoiceNumber !== invoiceNumber) {
        setInvoiceNumber(urlInvoiceNumber ?? "");
        console.log(isOpen, invoiceNumber);
      }
      prevUrlInvoiceNumberRef.current = urlInvoiceNumber;
    } else if (storeChanged) {
      const params = new URLSearchParams(searchParams.toString());

      if (isOpen && invoiceNumber) {
        params.set("invoice", invoiceNumber);
        router.replace(`?${params.toString()}`, { scroll: false });
      } else if (!isOpen && !invoiceNumber && urlInvoiceNumber) {
        params.delete("invoice");
        const newUrl = params.toString() ? `?${params.toString()}` : "/";
        router.replace(newUrl, { scroll: false });
      }
    }

    prevInvoiceNumberRef.current = invoiceNumber;
  }, [searchParams, invoiceNumber, isOpen, setInvoiceNumber, router]);
}
