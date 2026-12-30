import { z } from "zod";

const positiveWholeNumber = z
  .number()
  .refine(Number.isSafeInteger, "Quantity must be a whole number")
  .refine((quantity) => quantity <= 2_147_483_647, "Quantity is too large")
  .refine((quantity) => quantity > 0, "Quantity must be greater than zero");

const quantitySchema = z.preprocess(
  (value: unknown) => {
    if (typeof value !== "string") {
      return value;
    }

    const trimmedValue = value.trim();
    return /^\d+$/.test(trimmedValue) ? Number(trimmedValue) : Number.NaN;
  },
  positiveWholeNumber,
);

export const createInventorySchema = z
  .object({
    name: z.string().trim().min(1, "Name must not be empty").max(255),
    quantity: quantitySchema,
  })
  .strict();

export type CreateInventoryInput = z.output<typeof createInventorySchema>;
