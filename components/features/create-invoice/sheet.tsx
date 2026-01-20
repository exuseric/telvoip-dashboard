"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CopyIcon, XIcon } from "lucide-react";
import AddInvoiceItem from "./components/add-invoice-item";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import useCreateInvoiceStore from "@/stores/create-invoice-store";

export function CreateInvoiceSheet() {
  const { isOpen, closeSheet } = useCreateInvoiceStore();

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
          <InvoiceRecipientEmail />
          <CreateInvoiceForm />
        </div>

        <SheetFooter className="border-t border-t-foreground/20">
          <div className="flex-row-between">
            <Button variant="ghost" className="text-primary uppercase">
              Preview
            </Button>
            <div className="flex-row-between w-fit gap-x-2">
              <Button type="button" variant="outline" className="uppercase font-normal">
                Save as draft
              </Button>
              <Button type="submit" className="uppercase">
                Send
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function InvoiceRecipientEmail() {
  return (
    <section className="bg-primary-elevated-1 border-2 border-primary/20 p-3 rounded-md flex flex-col gap-y-2">
      <h3>Recipient Email</h3>
      <Select defaultValue="alex@email.com">
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose Recipient" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="alex@email.com">Alex Parkinson(alex@email.com)</SelectItem>
        </SelectContent>
      </Select>
    </section>
  );
}

function CreateInvoiceForm() {
  return (
    <form className="flex-col-start gap-y-3 my-4" id="createInvoiceForm">
      <div className="form-group">
        <label htmlFor="description">Project / Description</label>
        <input
          type="text"
          id="description"
          name="description"
          placeholder="Enter Project / Description"
          className="w-full px-3 py-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex-row-between gap-x-4 w-full">
        <div className="form-group">
          <label htmlFor="created_at">Issued On</label>
          <input type="date" id="created_at" name="created_at" placeholder="Issued On" />
        </div>
        <div className="form-group">
          <label htmlFor="due_at">Due On</label>
          <input type="date" id="due_at" name="due_at" placeholder="Due On" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="recurring" className="flex-row-start">
          <input type="checkbox" value="recurring" id="recurring" name="recurring" />
          This is a recurring invoice(monthly)
        </label>
      </div>

      <AddInvoiceItem />

      <div className="form-group">
        <label htmlFor="notes">Additional Notes</label>
        <textarea name="notes" id="notes" cols={100} className="resize-none"></textarea>
      </div>
    </form>
  );
}
