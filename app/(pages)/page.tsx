import { CreateInvoiceSheet } from "@/components/features/create-invoice";
import { InvoiceModal } from "@/components/features/edit-invoice-modal";
import InvoiceSummary from "@/components/features/invoice-summary-table/invoice-summary";
import { PaymentsSummaryCard } from "@/components/features/payments-summary-card";
import PublicNote from "@/components/features/public-note/public-note";
import { UserAccountDropdown } from "@/components/features/user-account-dropdown";
import InvoiceUrlSyncProvider from "@/components/shared/inventory-sync-provider";
import { Suspense } from "react";

export default function Payments() {
  return (
    <section className="px-24">
      <header className="flex flex-row justify-between h-16 shrink-0 items-center gap-2">
        <h1 className="text-lg font-medium">Payments</h1>

        <UserAccountDropdown />
      </header>

      <div className="container grid grid-cols-[35%_1fr] gap-x-12 justify-between mt-4">
        <PaymentsSummaryCard />
        <PublicNote />
      </div>
      <Suspense>
        <InvoiceUrlSyncProvider>
          <InvoiceSummary />
          <InvoiceModal />
        </InvoiceUrlSyncProvider>
      </Suspense>
      <CreateInvoiceSheet />
    </section>
  );
}
