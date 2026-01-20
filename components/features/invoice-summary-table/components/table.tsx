import AmountWithCurrency from "@/components/shared/amount-with-currency";
import DateFormatted from "@/components/shared/date-formatted";
import { Badge } from "@/components/shared/ui/badge";
import { CheckIcon, CircleIcon } from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Invoice } from "@/types";

export default function InvoiceTable({ data }: { data: Invoice[] }) {
  const getStatusVariant = (status: Invoice["status"]) => {
    switch (status) {
      case "paid":
        return "success";
      case "pending":
        return "default";
      default:
        return "warning";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-36">No.</TableHead>
          <TableHead className="w-36">Date</TableHead>
          <TableHead>Client</TableHead>
          <TableHead className="w-36 text-right">Amount</TableHead>
          <TableHead className="text-right w-36">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((invoice) => (
          <TableRow key={invoice.invoiceNumber}>
            <TableCell className="font-medium">
              <Link
                href={{
                  pathname: "/",
                  query: { invoice: invoice.invoiceNumber },
                }}
                scroll={false}
              >
                {invoice.invoiceNumber}
              </Link>
            </TableCell>
            <TableCell>
              <DateFormatted date={invoice.dateDue} />
            </TableCell>
            <TableCell>{invoice.client}</TableCell>
            <TableCell>
              <AmountWithCurrency amount={invoice.amount} className="justify-end!" />
            </TableCell>
            <TableCell className="text-right">
              <Badge variant={getStatusVariant(invoice.status)} className="capitalize">
                {invoice.status === "paid" ? (
                  <CheckIcon className="size-4" />
                ) : (
                  <CircleIcon className="size-4 p-0.5 fill-current" />
                )}
                {invoice.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
