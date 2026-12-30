import { prisma } from "../prisma/client.js";
import type { CreateInventoryInput } from "../schemas/inventory.schema.js";

export function createInventoryRecord(input: CreateInventoryInput) {
  return prisma.orm.public.Inventory.create(input);
}
