import { useMemo } from 'react'

export function useVirtual(
  scrollTop: number,
  containerHeight: number,
  itemHeight: number,
  total: number,
  overscan: number
) {
  return useMemo(() => {
    if (containerHeight === 0) {
      return {
        startIndex: 0,
        endIndex: 0,
        visibleCount: 0
      }
    }

    const visibleCount = Math.ceil(containerHeight / itemHeight)
    const startIndex = Math.floor(scrollTop / itemHeight)
    const endIndex = Math.min(
      total,
      startIndex + visibleCount + overscan
    )

    return {
      startIndex,
      endIndex,
      visibleCount
    }
  }, [scrollTop, containerHeight, itemHeight, total, overscan])
}
