export type Invoice = {
  invoiceNumber: string;
  date: string;
  client: string;
  amount: number;
  status: "paid" | "pending" | "draft";
};
