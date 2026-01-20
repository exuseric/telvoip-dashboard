import { Invoice } from "@/types";

export const generateInvoiceNumber = (invoices: Invoice[]) => {
  const maxNumber = invoices.reduce((max, inv) => {
    const num = parseInt(inv.invoiceNumber.replace("INV-", ""));
    return num > max ? num : max;
  }, 0);
  return `INV-${String(maxNumber + 1).padStart(3, "0")}`;
};
