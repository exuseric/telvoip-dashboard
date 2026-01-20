import AmountWithCurrency from "@/components/shared/amount-with-currency";
import { Badge } from "@/components/shared/ui/badge";

const data = {
  summary: {
    amount: 84254.58,
    status: "+10% since last month",
  },
  payments: [
    {
      amount: 1254.5,
      status: "pending",
    },
    {
      amount: 0,
      status: "in drafts",
    },
  ],
} as const;

export default function TotalPaymentsSummary() {
  return (
    <article className="grid grid-cols-[1fr_auto] items-center justify-center gap-x-8 w-full h-full">
      <Summary summary={data.summary} />
      <div className="flex flex-col gap-y-3 items-start justify-center h-full">
        {data.payments.map((payment, idx) => (
          <Payments key={idx} payment={payment} />
        ))}
      </div>
    </article>
  );
}

function Summary({ summary }: { summary: (typeof data)["summary"] }) {
  return (
    <header className="flex flex-col items-start justify-center gap-y-2 h-full">
      <span>
        <h2 className="uppercase text-gray-400 text-sm tracking-[1.5]">Total Received</h2>
        <AmountWithCurrency amount={summary.amount} className="text-3xl" />
      </span>
      <Badge variant="success">{summary.status}</Badge>
    </header>
  );
}

function Payments({ payment }: { payment: Partial<(typeof data)["payments"][number]> }) {
  return (
    <div className="flex flex-col items-start justify-start">
      <Badge variant={payment.status?.toLowerCase() === "pending" ? "ghost default" : "ghost warning"}>
        <span className="text-sm flex items-center justify-center w-fit h-fit aspect-square">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48">
            <path fill="currentColor" stroke="currentColor" strokeWidth="4" d="M24 33a9 9 0 1 0 0-18a9 9 0 0 0 0 18Z" />
          </svg>
        </span>
        <span className="capitalize">{payment.status}</span>
      </Badge>
      <AmountWithCurrency amount={payment.amount!} />
    </div>
  );
}
