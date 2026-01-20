"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import AmountWithCurrency from "@/components/shared/amount-with-currency";
import type { InvoiceItem } from "@/types";

type Field = keyof Omit<InvoiceItem, "id" | "total">;

export default function AddInvoiceItem({
  items,
  setItems,
}: {
  items: InvoiceItem[];
  setItems: (items: InvoiceItem[]) => void;
}) {
  const addItem = () => {
    const newId = Math.max(...items.map((item) => item.id), 0) + 1;
    setItems([...items, { id: newId, title: "", quantity: 0, price: 0, total: 0 }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = ({ id, field, value }: { id: number; field: Field; value: number | string }) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };

          if (field === "quantity" || field === "price") {
            const qty = Number(field === "quantity" ? value : updated.quantity) || 0;
            const price = Number(field === "price" ? value : updated.price) || 0;
            updated.total = qty * price;
          }

          return updated;
        }
        return item;
      }),
    );
  };

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);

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
            {/* items */}
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-subgrid gap-x-1 gap-y-2 col-start-1 -col-end-1 h-fit">
                <div className="w-62.5 h-10">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem({ id: item.id, field: "title", value: e.target.value })}
                    placeholder="Item description"
                    required
                    className="w-full h-full border border-input px-3"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateItem({ id: item.id, field: "quantity", value: Number(e.target.value) })}
                    placeholder="0"
                    min="0"
                    step="1"
                    required
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => updateItem({ id: item.id, field: "price", value: Number(e.target.value) })}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="w-full h-full">
                  <input
                    type="text"
                    value={item.total.toFixed(2)}
                    readOnly
                    className="w-full h-full pl-3 border border-input"
                  />
                </div>
                <div className="flex items-center">
                  <Button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={items.length === 1}
                    variant="ghost"
                    size="icon-sm"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-subgrid w-full  col-start-1 -col-end-2">
              <Button type="button" variant="ghost" onClick={addItem} className="w-fit text-primary uppercase text-sm">
                <Plus className="size-4" />
                Add Item
              </Button>
              <div className="flex-item-between col-start-3 -col-end-1 w-full">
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
