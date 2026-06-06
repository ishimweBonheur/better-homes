import { useMemo, useState } from 'react'

export const LISTINGS_PAGE_SIZE = 6

export function usePaginatedListings<T>(items: T[], pageSize = LISTINGS_PAGE_SIZE) {
  const [requestedPage, setPage] = useState(1)
  const [prevItems, setPrevItems] = useState(items)

  if (items !== prevItems) {
    setPrevItems(items)
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const page = Math.min(requestedPage, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize
    return items.slice(start, start + pageSize)
  }, [items, page, pageSize])

  return {
    page,
    setPage,
    totalPages,
    paginatedItems,
    pageSize,
    totalItems: items.length,
  }
}
