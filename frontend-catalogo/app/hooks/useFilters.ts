"use client"

import { useState, useCallback } from "react"
import type { FilterState } from "../types/shoe"

export const useFilters = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [tempFilters, setTempFilters] = useState<FilterState>({})
  const [appliedFilters, setAppliedFilters] = useState<FilterState>({})

  const openFilters = useCallback(() => {
    setTempFilters(appliedFilters)
    setIsOpen(true)
  }, [appliedFilters])

  const closeFilters = useCallback(() => {
    setIsOpen(false)
    setTempFilters({})
  }, [])

  const updateTempFilter = useCallback((key: keyof FilterState, value: string | number | undefined) => {
    setTempFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }))
  }, [])

  const applyFilters = useCallback(() => {
    setAppliedFilters(tempFilters)
    setIsOpen(false)
  }, [tempFilters])

  const clearFilters = useCallback(() => {
    setTempFilters({})
    setAppliedFilters({})
    setIsOpen(false)
  }, [])

  return {
    isOpen,
    tempFilters,
    appliedFilters,
    openFilters,
    closeFilters,
    updateTempFilter,
    applyFilters,
    clearFilters,
  }
}
