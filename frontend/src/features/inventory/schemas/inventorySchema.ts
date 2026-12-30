import { z } from 'zod'

export const inventorySchema = z.object({
  name: z.string().trim().min(1, 'Enter an item name.'),
  quantity: z
    .number({ error: 'Enter a positive whole number.' })
    .int('Enter a positive whole number.')
    .positive('Enter a positive whole number.'),
})
