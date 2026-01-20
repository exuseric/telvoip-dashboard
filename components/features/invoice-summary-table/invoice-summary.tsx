import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import InvoiceTable from "./invoice-table";

export default function InvoiceSummary() {
  return (
    <section className="container my-12">
      <header className="flex flex-row justify-between items-center">
        <div className="w-fit">
          <h2 className="text-lg font-medium">Invoices</h2>
          <p className="text-gray-500">List of all your recent transactions</p>
        </div>

        <Button size="lg">
          <PlusIcon />
          New Invoice
        </Button>
      </header>

      <InvoiceTable />
    </section>
  );
}
