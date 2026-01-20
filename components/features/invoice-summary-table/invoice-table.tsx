import useInvoiceStore from "@/stores/invoice-store";
import Table from "./components/table";
import TableFilters from "./components/table-filters";

export default function InvoiceTable() {
  const { invoices } = useInvoiceStore();
  return (
    <div>
      <TableFilters />
      <Table data={invoices} />
    </div>
  );
}
