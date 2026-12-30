import type { createInventoryRecord } from "../models/inventory.model.js";

type InventoryRecord = Awaited<ReturnType<typeof createInventoryRecord>>;

export function inventoryView(inventory: InventoryRecord) {
  return {
    id: inventory.id,
    name: inventory.name,
    quantity: inventory.quantity,
    createdAt: inventory.createdAt.toISOString(),
  };
}
