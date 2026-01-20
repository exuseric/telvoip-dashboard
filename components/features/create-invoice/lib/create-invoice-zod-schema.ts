import { z } from "zod";

export const invoiceItemSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Item description is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  price: z.number().min(0.01, "Price must be greater than 0"),
  total: z.number(),
});

export const createInvoiceSchema = z.object({
  clientId: z.number(),
  description: z.string().min(1, "Project/Description is required"),
  created_at: z.string().min(1, "Issue date is required"),
  due_at: z.string().min(1, "Due date is required"),
  recurring: z.boolean().optional(),
  items: z.array(invoiceItemSchema).min(1, "At least one item is required"),
  notes: z.string().optional(),
});

export type CreateInvoiceFormData = z.infer<typeof createInvoiceSchema>;
