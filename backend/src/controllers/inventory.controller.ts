import type { NextFunction, Request, Response } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import { createInventoryRecord } from "../models/inventory.model.js";
import type { CreateInventoryInput } from "../schemas/inventory.schema.js";
import { inventoryView } from "../views/inventory.view.js";

export async function createInventory(
  request: Request<ParamsDictionary, unknown, CreateInventoryInput>,
  response: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const inventory = await createInventoryRecord(request.body);
    response.status(201).json(inventoryView(inventory));
  } catch (error) {
    next(error);
  }
}
