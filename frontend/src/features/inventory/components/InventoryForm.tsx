import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-toastify'
import Button from '../../../shared/components/Button'
import { inventorySchema } from '../schemas/inventorySchema'
import { createInventoryItem } from '../services/inventoryService'
import type { InventoryItem } from '../types/inventory'

function InventoryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InventoryItem>({
    resolver: zodResolver(inventorySchema),
  })

  const getFailureMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
      const data: unknown = error.response?.data
      if (typeof data === 'string' && data.trim()) {
        return data.trim()
      }

      if (typeof data === 'object' && data !== null) {
        if ('message' in data && typeof data.message === 'string') {
          return data.message
        }
        if ('detail' in data && typeof data.detail === 'string') {
          return data.detail
        }
      }
    }

    return error instanceof Error
      ? `Could not add the item. ${error.message}`
      : 'Could not add the item. Please try again.'
  }

  const submitInventoryItem = async (item: InventoryItem) => {
    try {
      const responseMessage = await createInventoryItem(item)
      reset()
      toast.success(responseMessage ?? 'Item added to inventory.')
    } catch (error) {
      toast.error(getFailureMessage(error))
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
      <section className="w-full max-w-[640px] rounded-xl border border-slate-200 bg-[#FAF9FF] p-4 shadow-sm sm:p-6">
        <div className="mb-6">
          <span
            className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-6"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14m-7-7h14"
              />
            </svg>
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Create inventory item
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Enter an item name and the quantity to add to your inventory.
          </p>
        </div>

        <form
          noValidate
          className="space-y-4"
          onSubmit={handleSubmit(submitInventoryItem)}
        >
          <div>
            <label
              htmlFor="item-name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Item name
            </label>
            <input
              id="item-name"
              type="text"
              autoComplete="off"
              placeholder="e.g. Storage boxes"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'item-name-error' : undefined}
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus-visible:border-indigo-600 focus-visible:ring-4 focus-visible:ring-indigo-300"
              {...register('name')}
            />
            {errors.name && (
              <p
                id="item-name-error"
                className="mt-1.5 rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                role="alert"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="item-quantity"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Quantity
            </label>
            <input
              id="item-quantity"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              placeholder="e.g. 12"
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={
                errors.quantity ? 'item-quantity-error' : undefined
              }
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus-visible:border-indigo-600 focus-visible:ring-4 focus-visible:ring-indigo-300"
              {...register('quantity', { valueAsNumber: true })}
            />
            {errors.quantity && (
              <p
                id="item-quantity-error"
                className="mt-1.5 rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                role="alert"
              >
                {errors.quantity.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Creating…' : 'Create Inventory'}
          </Button>
        </form>
      </section>
    </main>
  )
}

export default InventoryForm
