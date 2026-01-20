"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import AmountWithCurrency from "@/components/shared/amount-with-currency";

type InvoiceItem = {
  id: number;
  item: string;
  quantity: string;
  price: number;
  total: number;
};

type Field = keyof Omit<InvoiceItem, "id" | "total">;

export default function AddInvoiceItem() {
  const [rows, setRows] = useState<InvoiceItem[]>([{ id: 1, item: "", quantity: "", price: 0, total: 0 }]);

  const addRow = () => {
    const newId = Math.max(...rows.map((row) => row.id), 0) + 1;
    setRows([...rows, { id: newId, item: "", quantity: "", price: 0, total: 0 }]);
  };

  const removeRow = (id: number) => {
    if (rows.length > 1) {
      setRows(rows.filter((row) => row.id !== id));
    }
  };

  const updateRow = ({ id, field, value }: { id: number; field: Field; value: string }) => {
    setRows(
      rows.map((row) => {
        if (row.id === id) {
          const updated = { ...row, [field]: value };

          if (field === "quantity" || field === "price") {
            const qty = Number(field === "quantity" ? value : updated.quantity) || 0;
            const price = Number(field === "price" ? value : updated.price) || 0;
            updated.total = qty * price;
          }

          return updated;
        }
        return row;
      }),
    );
  };

  const grandTotal = rows.reduce((sum, row) => sum + row.total, 0);

  return (
    <div className="w-full my-4">
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header */}
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] gap-y-2 mb-4 font-semibold text-gray-700 text-sm w-full">
            <div className="grid grid-cols-subgrid col-start-1 -col-end-1 h-fit w-full">
              <h3 className=" text-gray-500 font-normal">Item</h3>
              <h3 className=" text-gray-500 font-normal">Quantity</h3>
              <h3 className=" text-gray-500 font-normal">Price</h3>
              <h3 className=" text-gray-500 font-normal">Total</h3>
            </div>
            {/* Rows */}
            {rows.map((row) => (
              <div key={row.id} className="grid grid-cols-subgrid gap-x-1 gap-y-2 col-start-1 -col-end-1 h-fit">
                <div className="w-62.5 h-10">
                  <input
                    type="text"
                    value={row.item}
                    onChange={(e) => updateRow({ id: row.id, field: "item", value: e.target.value })}
                    placeholder="Item description"
                    className="w-full h-full border border-input px-3"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="number"
                    value={row.quantity}
                    onChange={(e) => updateRow({ id: row.id, field: "quantity", value: e.target.value })}
                    placeholder="0"
                    min="0"
                    step="1"
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="number"
                    value={row.price}
                    onChange={(e) => updateRow({ id: row.id, field: "price", value: e.target.value })}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="text"
                    value={row.total.toFixed(2)}
                    readOnly
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="flex items-center">
                  <Button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    disabled={rows.length === 1}
                    variant="ghost"
                    size="icon-sm"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-subgrid w-full  col-start-1 -col-end-2">
              <Button type="button" variant="ghost" onClick={addRow} className="w-fit text-primary uppercase text-sm">
                <Plus className="size-4" />
                Add Item
              </Button>
              <div className="flex-row-between col-start-3 -col-end-1 w-full">
                <span className="text-sm font-semibold text-gray-700 mr-4">Total:</span>
                <span className="text-sm font-bold text-gray-900">
                  <AmountWithCurrency amount={grandTotal} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
