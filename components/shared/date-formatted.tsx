export default function DateFormatted({ date, className = "" }: { date: string; className?: string }) {
  const formatDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));

  return (
    <p className={`font-normal flex flex-row flex-nowrap items-center justify-start ${className}`}>{formatDate}</p>
  );
}
