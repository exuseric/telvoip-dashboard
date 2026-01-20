import { Invoice } from "@/types";
import { create } from "zustand";
import { invoices } from "@/data/invoice";
export type InvoiceState = {
  isOpen: boolean;
  invoices: Invoice[];
  invoice: Invoice | null;
  invoiceNumber: string | null;
};

export type InvoiceActions = {
  openInvoice: (invoiceNumber: Invoice["invoiceNumber"]) => void;
  closeInvoice: () => void;
  setInvoiceNumber: (invoiceNumber: Invoice["invoiceNumber"]) => void;
  addInvoice: (invoice: Invoice) => void;
};

export type InvoiceStore = InvoiceState & InvoiceActions;

const useInvoiceStore = create<InvoiceStore>((set) => ({
  isOpen: false,
  invoices: invoices,
  invoice: null,
  invoiceNumber: null,
  openInvoice: (invoiceNumber) => set({ isOpen: true, invoiceNumber }),
  closeInvoice: () => set({ isOpen: false, invoiceNumber: null }),
  setInvoiceNumber: (invoiceNumber) =>
    set({
      isOpen: !!invoiceNumber,
      invoiceNumber,
      invoice: invoices.find((invoice) => invoice.invoiceNumber === invoiceNumber),
    }),
  addInvoice: (invoice) =>
    set((state) => ({
      invoices: [invoice, ...state.invoices],
    })),
}));

export default useInvoiceStore;
