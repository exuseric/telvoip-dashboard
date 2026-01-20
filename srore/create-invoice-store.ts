import { create } from "zustand";

export type CreateInvoiceStoreState = {
  isOpen: boolean;
};

export type CreateInvoiceStoreActions = {
  openSheet: () => void;
  closeSheet: () => void;
};

export type CreateInvoiceStore = CreateInvoiceStoreState & CreateInvoiceStoreActions;

const useCreateInvoiceStore = create<CreateInvoiceStore>((set) => ({
  isOpen: false,
  openSheet: () => set({ isOpen: true }),
  closeSheet: () => set({ isOpen: false }),
}));

export default useCreateInvoiceStore;
