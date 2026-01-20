import Table from "./components/table";
import TableFilters from "./components/table-filters";
import { Invoice } from "./types";

const invoices: Invoice[] = [
  {
    invoiceNumber: "INV-001",
    date: "2025-01-05",
    client: "Acme Corp",
    amount: 1200.5,
    status: "paid",
  },
  {
    invoiceNumber: "INV-002",
    date: "2025-01-12",
    client: "Bright Solutions",
    amount: 850,
    status: "pending",
  },
  {
    invoiceNumber: "INV-003",
    date: "2025-01-18",
    client: "Northwind Traders",
    amount: 430.75,
    status: "draft",
  },
  {
    invoiceNumber: "INV-004",
    date: "2025-01-22",
    client: "Blue Horizon LLC",
    amount: 2100,
    status: "paid",
  },
  {
    invoiceNumber: "INV-005",
    date: "2025-02-01",
    client: "Greenleaf Studio",
    amount: 640,
    status: "pending",
  },
  {
    invoiceNumber: "INV-006",
    date: "2025-02-04",
    client: "Ironclad Systems",
    amount: 1750.25,
    status: "paid",
  },
  {
    invoiceNumber: "INV-007",
    date: "2025-02-10",
    client: "Sunrise Consulting",
    amount: 980,
    status: "draft",
  },
  {
    invoiceNumber: "INV-008",
    date: "2025-02-14",
    client: "Vertex Labs",
    amount: 1325,
    status: "pending",
  },
  {
    invoiceNumber: "INV-009",
    date: "2025-02-18",
    client: "Atlas Industries",
    amount: 560,
    status: "paid",
  },
  {
    invoiceNumber: "INV-010",
    date: "2025-02-20",
    client: "Nimbus Works",
    amount: 2240,
    status: "draft",
  },
];

export default function InvoiceTable() {
  return (
    <div>
      <TableFilters />
      <Table data={invoices} />
    </div>
  );
}
