export type Invoice = {
  description: string;
  invoiceNumber: string;
  dateIssued: string;
  dateDue: string;
  client: string;
  address: string;
  amount: number;
  status: "paid" | "pending" | "draft";
  items: InvoiceItem[];
  total: number;
};

export type InvoiceItem = {
  id: number;
  title: string;
  quantity: number;
  price: number;
  total: number;
};
