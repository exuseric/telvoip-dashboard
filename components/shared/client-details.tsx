import { useInvoiceClient } from "@/hooks/use-invoice-client";
import { Client } from "@/types";

export function ClientName({ id }: { id: Client["id"] }) {
  const client = useInvoiceClient({ id });
  return <span>{client?.name || "Unknown Client"}</span>;
}

export function ClientDetails({ id }: { id: Client["id"] }) {
  const client = useInvoiceClient({ id });

  return (
    <article>
      <h3 className="space-y-2">
        {client?.name}&nbsp;({client?.email})
      </h3>
      <p className="text-sm text-gray-600">{client?.address}</p>
    </article>
  );
}
