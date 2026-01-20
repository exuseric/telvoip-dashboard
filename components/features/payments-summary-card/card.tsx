import TotalPaymentsSummary from "./components/total-payments-summary";

export function PaymentsSummaryCard() {
  return (
    <div className="bg-white p-4 h-fit w-full rounded-xl shadow-sm">
      <TotalPaymentsSummary />
    </div>
  );
}
