"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useClientStore } from "@/stores/client-store";
import useCreateInvoiceStore from "@/stores/create-invoice-store";
import useInvoiceStore from "@/stores/invoice-store";
import { Invoice, InvoiceItem } from "@/types";
import { CopyIcon, XIcon } from "lucide-react";
import { useState } from "react";
import AddInvoiceItem from "./components/add-invoice-item";
import { generateInvoiceNumber } from "./lib/utils/generate-invoice-number";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";

export function CreateInvoiceSheet() {
  const isOpen = useCreateInvoiceStore((state) => state.isOpen);
  const closeSheet = useCreateInvoiceStore((state) => state.closeSheet);
  const addInvoice = useInvoiceStore((state) => state.addInvoice);
  const invoices = useInvoiceStore((state) => state.invoices);

  const [items, setItems] = useState<InvoiceItem[]>([{ id: 1, title: "", quantity: 0, price: 0, total: 0 }]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [clientId, setClientId] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, status: Invoice["status"] = "pending") => {
    e.preventDefault();
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      invoiceNumber: generateInvoiceNumber(invoices),
      client: Number(clientId),
      description: formData.get("description") as string,
      dateIssued: formData.get("created_at") as string,
      dateDue: formData.get("due_at") as string,
      recurring: formData.get("recurring") === "recurring",
      items,
      status,
      notes: formData.get("notes") as string,
      total: items.reduce((sum, item) => sum + item.total, 0),
    };
    console.log(data);
    addInvoice(data);
    console.log(invoices);
    closeSheet();

    // Reset form
    e.currentTarget.reset();
    setItems([{ id: 1, title: "", quantity: 0, price: 0, total: 0 }]);
  };

  return (
    <Sheet open={isOpen}>
      <SheetContent side="right">
        <SheetHeader className="relative">
          <SheetTitle className="flex-row-between">
            Create New Invoice
            <SheetClose asChild>
              <Button variant="ghost" onClick={closeSheet}>
                <XIcon className="size-4" />
                <span className="sr-only">Close the create invoice sheet</span>
              </Button>
            </SheetClose>
          </SheetTitle>
          <div className="flex-row-between">
            <SheetDescription> #INV-001 </SheetDescription>
            <Button variant="ghost" size="sm" className="uppercase text-xs text-primary">
              <CopyIcon className="size-4" />
              Copy Payment Link
            </Button>
          </div>
        </SheetHeader>
        <div className="px-4 overflow-y-auto overscroll-y-contain max-h-full hide-scrollbar">
          <InvoiceRecipientEmail value={clientId} onChange={setClientId} error={errors.clientId} />
          <CreateInvoiceForm items={items} setItems={setItems} onSubmit={handleSubmit} errors={errors} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function InvoiceRecipientEmail({
  value,
  onChange,
  error,
}: {
  value: string | undefined;
  onChange: (value: string) => void;
  error?: string;
}) {
  const { clients } = useClientStore();

  return (
    <section className="bg-primary-elevated-1 border-2 border-primary/20 p-3 rounded-md flex flex-col gap-y-2">
      <h3>Recipient Email</h3>
      <Select value={String(value)} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose Recipient" />
        </SelectTrigger>
        <SelectContent>
          {clients.map((client) => (
            <SelectItem value={String(client.id)} key={client.id}>
              {client.name}({client.email})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </section>
  );
}

function CreateInvoiceForm({
  items,
  setItems,
  onSubmit,
  errors,
}: {
  items: InvoiceItem[];
  setItems: (items: InvoiceItem[]) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>, status: "pending" | "draft") => void;
  errors: Record<string, string>;
}) {
  return (
    <form onSubmit={(e) => onSubmit(e, "pending")} className="flex-col-start gap-y-3 my-4" id="createInvoiceForm">
      <div className="form-group">
        <label htmlFor="description">Project / Description</label>
        <input
          type="text"
          id="description"
          name="description"
          placeholder="Enter Project / Description"
          required
          className="w-full px-3 py-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>
      <div className="flex-row-between gap-x-4 w-full">
        <div className="form-group">
          <label htmlFor="created_at">Issued On</label>
          <input type="date" id="created_at" name="created_at" placeholder="Issued On" required />
          {errors.created_at && <p className="text-red-500 text-xs mt-1">{errors.created_at}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="due_at">Due On</label>
          <input type="date" id="due_at" name="due_at" placeholder="Due On" required />
          {errors.due_at && <p className="text-red-500 text-xs mt-1">{errors.due_at}</p>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="recurring" className="flex-row-start">
          <input type="checkbox" value="recurring" id="recurring" name="recurring" />
          This is a recurring invoice(monthly)
        </label>
      </div>

      <AddInvoiceItem items={items} setItems={setItems} />
      {errors.items && <p className="text-red-500 text-xs mt-1">{errors.items}</p>}

      <div className="form-group">
        <label htmlFor="notes">Additional Notes</label>
        <textarea name="notes" id="notes" cols={100} className="resize-none"></textarea>
      </div>

      <div className="flex-row-between sticky bottom-0 inset-x-0 w-full z-50 py-4 bg-background">
        <Button variant="ghost" className="text-primary uppercase">
          Preview
        </Button>
        <div className="flex-row-between w-fit gap-x-2">
          <Button type="submit" variant="outline" className="uppercase font-normal">
            Save as draft
          </Button>
          <Button type="submit" className="uppercase">
            Send
          </Button>
        </div>
      </div>
    </form>
  );
}
