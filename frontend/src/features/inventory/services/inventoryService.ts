import type { InventoryItem } from '../types/inventory'
import axiosInstance from '../../../shared/lib/axiosInstance'

function getResponseMessage(data: unknown): string | undefined {
  if (typeof data === 'string') {
    return data.trim() || undefined
  }

  if (
    typeof data === 'object' &&
    data !== null &&
    'message' in data &&
    typeof data.message === 'string'
  ) {
    return data.message.trim() || undefined
  }

  return undefined
}

export async function createInventoryItem(
  item: InventoryItem,
): Promise<string | undefined> {
  const response = await axiosInstance.post<unknown>('/inventory', item)
  return getResponseMessage(response.data)
}
