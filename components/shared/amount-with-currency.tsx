export default function AmountWithCurrency({ amount, className = "" }: { amount: number; className?: string }) {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    minimumIntegerDigits: 2,
  }).format(amount);
  const [whole, decimal] = formattedAmount.split(".");

  return (
    <p className={`font-medium flex flex-row flex-nowrap items-center justify-start ${className}`}>
      <span>{whole}</span>
      <span className="text-gray-400">.{decimal}</span>
    </p>
  );
}
