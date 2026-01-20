"use client";

import AmountWithCurrency from "@/components/shared/amount-with-currency";
import DateFormatted from "@/components/shared/date-formatted";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import useInvoiceModalStore from "@/stores/invoice-store";
import { InvoiceItem } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/table";
import { ClientDetails } from "@/components/shared/client-details";

export function InvoiceModal() {
  const isOpen = useInvoiceModalStore((state) => state.isOpen);
  const invoice = useInvoiceModalStore((state) => state.invoice);
  const closeInvoice = useInvoiceModalStore((state) => state.closeInvoice);
  console.log(invoice, isOpen);
  if (!invoice) return;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeInvoice();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>#{invoice.invoiceNumber}</DialogTitle>
          <DialogDescription>{invoice.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex-row-between max-w-50">
            <article>
              <h3 className="text-sm text-gray-600">Issued On:</h3>
              <DateFormatted date={invoice.dateIssued} />
            </article>
            <article>
              <h3 className="text-sm text-gray-600">Due On:</h3>
              <DateFormatted date={invoice.dateDue} />
            </article>
          </div>

          <div>
            <p className="text-sm text-gray-600">Invoice for:</p>
            <ClientDetails id={invoice.client} />
          </div>

          <ItemsTable items={invoice.items} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ItemsTable({ items }: { items: InvoiceItem[] }) {
  return (
    <Table className="border border-input">
      <TableHeader>
        <TableRow>
          <TableHead className="w-full">Item.</TableHead>
          <TableHead className="w-fit text-right">Quantity</TableHead>
          <TableHead className="w-fit text-right">Price</TableHead>
          <TableHead className="w-fit text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.title}</TableCell>
            <TableCell className="text-right">{item.quantity}</TableCell>
            <TableCell>
              <AmountWithCurrency amount={item.price} className="justify-end!" />
            </TableCell>
            <TableCell>
              <AmountWithCurrency amount={item.total} className="justify-end!" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
