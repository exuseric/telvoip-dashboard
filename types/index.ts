export type Invoice = {
  description: string;
  invoiceNumber: string;
  dateIssued: string;
  dateDue: string;
  client: Client["id"];
  recurring: boolean;
  status: "paid" | "pending" | "draft";
  items: InvoiceItem[];
  total: number;
  notes: string;
};

export type InvoiceItem = {
  id: number;
  title: string;
  quantity: number;
  price: number;
  total: number;
};

export type Client = {
  id: number;
  name: string;
  email: string;
  address: string;
};
