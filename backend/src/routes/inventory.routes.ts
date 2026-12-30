import { Router } from "express";
import { createInventory } from "../controllers/inventory.controller.js";
import { asyncHandler } from "../middleware/async-handler.js";
import { validateBody } from "../middleware/validate-body.js";
import { createInventorySchema } from "../schemas/inventory.schema.js";

export const inventoryRouter = Router();

inventoryRouter.post(
  "/inventory",
  validateBody(createInventorySchema),
  asyncHandler(createInventory),
);
