import { PaymentsSummaryCard } from "@/components/features/payments-summary-card";
import { UserAccountDropdown } from "@/components/features/user-account-dropdown";

export default function Payments() {
  return (
    <section className="px-8">
      <header className="flex flex-row justify-between h-16 shrink-0 items-center gap-2">
        <h1 className="text-lg font-medium">Payments</h1>

        <UserAccountDropdown />
      </header>

      <div className="summary grid grid-cols-[30%_1fr]">
        <PaymentsSummaryCard />
      </div>
    </section>
  );
}
