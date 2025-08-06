"use client"

import { useState, useCallback, useMemo, memo } from "react"
import { Box, Typography, Breadcrumbs, Link, Alert, AlertTitle } from "@mui/material"
import { NavigateNext, CloudOff, CheckCircle } from "@mui/icons-material"
import { useShoes } from "../hooks/useShoes"
import ProductGrid from "./ProductGrid"
import FilterBar from "./FilterBar"
import BulkActions from "./BulkActions"

interface FilterState {
  search?: string
  type?: string
  size?: string
  maxPrice?: number
}

type SortOption = "recent" | "price-asc" | "price-desc" | "name"

const ShoeCatalog = memo(() => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [filters, setFilters] = useState<FilterState>({})
  const [sortBy, setSortBy] = useState<SortOption>("recent")
  const [displayCount, setDisplayCount] = useState(20)

  const { shoes, isMockData, isLoading, updateShoe, bulkDelete, isUpdating, isDeleting } = useShoes()

  const filteredShoes = useMemo(() => {
    let result = [...shoes]

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      result = result.filter(
        (shoe) => shoe.name.toLowerCase().includes(searchTerm) || shoe.collection.toLowerCase().includes(searchTerm),
      )
    }

    if (filters.type) {
      result = result.filter((shoe) => shoe.type === filters.type)
    }

    if (filters.size) {
      result = result.filter((shoe) => shoe.availableSizes.includes(filters.size!))
    }

    if (filters.maxPrice) {
      result = result.filter((shoe) => Number.parseFloat(shoe.salePrice) <= filters.maxPrice!)
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => Number.parseFloat(a.salePrice) - Number.parseFloat(b.salePrice))
        break
      case "price-desc":
        result.sort((a, b) => Number.parseFloat(b.salePrice) - Number.parseFloat(a.salePrice))
        break
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        break
    }

    return result
  }, [shoes, filters, sortBy])

  const displayedShoes = useMemo(() => filteredShoes.slice(0, displayCount), [filteredShoes, displayCount])

  const selectedShoes = useMemo(
    () => displayedShoes.filter((shoe) => selectedIds.has(shoe.id)),
    [displayedShoes, selectedIds],
  )

  const updateFilter = useCallback((key: keyof FilterState, value: string | number | undefined) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  const toggleSelection = useCallback((id: number) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }, [])

  const selectAll = useCallback(
    (selected: boolean) => {
      setSelectedIds(selected ? new Set(displayedShoes.map((shoe) => shoe.id)) : new Set())
    },
    [displayedShoes],
  )

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  const handleLoadMore = useCallback(() => {
    setDisplayCount((prev) => Math.min(prev + 20, filteredShoes.length))
  }, [filteredShoes.length])

  const handleBulkDelete = useCallback(
    (ids: number[]) => {
      bulkDelete(ids)
      setSelectedIds(new Set())
    },
    [bulkDelete],
  )

  return (
    <Box component="section" role="main">
      <header>
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }} aria-label="Navegação">
          <Link color="inherit" href="/" underline="hover">
            Home
          </Link>
          <Typography color="text.primary">OFF</Typography>
        </Breadcrumbs>

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "1.75rem", md: "2.5rem" },
            fontWeight: 300,
            mb: 3,
            color: "text.primary",
          }}
        >
          OFF Melissa
        </Typography>
      </header>

      {isMockData ? (
        <Alert severity="info" icon={<CloudOff />} sx={{ mb: 3 }}>
          <AlertTitle>Modo Demonstração</AlertTitle>
          Backend indisponível. Usando dados simulados. As alterações não serão persistidas.
        </Alert>
      ) : (
        <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 3 }}>
          <AlertTitle>Conectado ao Backend</AlertTitle>
          Todas as alterações serão salvas no servidor.
        </Alert>
      )}

      <FilterBar
        filters={filters}
        onFilterChange={updateFilter}
        onClearFilters={clearFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
        totalCount={filteredShoes.length}
      />

      {selectedIds.size > 0 && (
        <BulkActions
          selectedShoes={selectedShoes}
          onDelete={handleBulkDelete}
          onCancel={clearSelection}
          isLoading={isDeleting}
        />
      )}

      <ProductGrid
        shoes={displayedShoes}
        selectedIds={selectedIds}
        onToggleSelection={toggleSelection}
        onSelectAll={selectAll}
        onLoadMore={handleLoadMore}
        onUpdateShoe={updateShoe}
        hasMore={displayCount < filteredShoes.length}
        isLoading={isLoading}
        isUpdating={isUpdating}
        totalSelected={selectedIds.size}
      />
    </Box>
  )
})

ShoeCatalog.displayName = "ShoeCatalog"

export default ShoeCatalog
