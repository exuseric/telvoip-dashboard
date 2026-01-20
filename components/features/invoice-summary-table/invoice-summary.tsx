"use client";

import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import InvoiceTable from "./invoice-table";
import useCreateInvoiceStore from "@/stores/create-invoice-store";

export default function InvoiceSummary() {
  const { openSheet } = useCreateInvoiceStore();
  return (
    <section className="container my-12">
      <header className="flex flex-row justify-between items-center">
        <div className="w-fit">
          <h2 className="text-lg font-medium">Invoices</h2>
          <p className="text-gray-500">List of all your recent transactions</p>
        </div>

        <Button size="lg" onClick={openSheet}>
          <PlusIcon />
          New Invoice
        </Button>
      </header>

      <InvoiceTable />
    </section>
  );
}
