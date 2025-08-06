"use client"

import React, { useState, useCallback, useMemo, useEffect } from "react"
import { Box, Container, Alert, AlertTitle, CircularProgress, Typography } from "@mui/material"
import { CheckCircle } from "@mui/icons-material"
import Header from "./Header"
import ProductCard from "./ProductCard"
import FilterBar from "./FilterBar"
import BulkActionModal from "./BulkActionModal"
import ProductGridSkeleton from "./ProductGridSkeleton"
import CartDrawer from "./CartDrawer"
import { useShoes } from "../hooks/useShoes"
import { useInfiniteScroll } from "../hooks/useInfiniteScroll"
import type { MelissaShoe, FilterState } from "../types/shoe"

interface ShoesResponse {
  shoes: MelissaShoe[]
  total: number
  isFromApi: boolean
}

interface MelissaCatalogProps {
  initialData: ShoesResponse
  serverRendered?: boolean
}

const MelissaCatalog: React.FC<MelissaCatalogProps> = ({ 
  initialData, 
  serverRendered = false 
}) => {
  
  const { 
    shoes, 
    isLoading, 
    updateShoe, 
    deleteShoe, 
    bulkDelete, 
    isUpdating, 
    isDeleting,
  } = useShoes(initialData.shoes)

  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set())
  const [filters, setFilters] = useState<FilterState>({})
  const [sortBy, setSortBy] = useState<string>("recent")
  const [mounted, setMounted] = useState(serverRendered)
  const [showBulkModal, setShowBulkModal] = useState(false)
  const [displayedItems, setDisplayedItems] = useState(20)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  useEffect(() => {
    if (!serverRendered) {
      setMounted(true)
    }
  }, [serverRendered])

  // Filtros e ordenação
  const filteredAndSortedShoes = useMemo(() => {
    let filtered = [...shoes]

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter((shoe) => 
        (shoe.name || '').toLowerCase().includes(searchTerm) ||
        (shoe.brand || '').toLowerCase().includes(searchTerm) ||
        (shoe.collection || '').toLowerCase().includes(searchTerm)
      )
    }
    if (filters.type) {
      filtered = filtered.filter((shoe) => shoe.type === filters.type)
    }
    if (filters.brand) {
      filtered = filtered.filter((shoe) => (shoe.brand || '').toLowerCase() === filters.brand!.toLowerCase())
    }
    if (filters.maxPrice) {
      filtered = filtered.filter((shoe) => parseFloat(shoe.salePrice) <= filters.maxPrice!)
    }

    // Ordenação
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => parseFloat(a.salePrice) - parseFloat(b.salePrice))
        break
      case "price-high":
        filtered.sort((a, b) => parseFloat(b.salePrice) - parseFloat(a.salePrice))
        break
      case "name":
        filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
        break
    }

    return filtered
  }, [shoes, filters, sortBy])

  const itemsToShow = useMemo(() => {
    return filteredAndSortedShoes.slice(0, displayedItems)
  }, [filteredAndSortedShoes, displayedItems])

  const hasMore = displayedItems < filteredAndSortedShoes.length

  // Load more function for infinite scroll
  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoadingMore) {
      setIsLoadingMore(true)
      
      // Simulate loading delay
      setTimeout(() => {
        setDisplayedItems(prev => Math.min(prev + 20, filteredAndSortedShoes.length))
        setIsLoadingMore(false)
      }, 500)
    }
  }, [hasMore, isLoadingMore, displayedItems, filteredAndSortedShoes.length])

  // Setup infinite scroll
  useInfiniteScroll({
    hasMore,
    isLoading: isLoadingMore,
    onLoadMore: handleLoadMore,
    threshold: 300
  })

  // Handlers
  const handleItemSelect = useCallback((shoeId: number, selected: boolean) => {
    setSelectedItems((prev) => {
      const newSet = new Set(prev)
      if (selected) {
        newSet.add(shoeId)
      } else {
        newSet.delete(shoeId)
      }
      return newSet
    })
  }, [])

  const handleSelectAll = useCallback(() => {
    const allSelected = selectedItems.size === itemsToShow.length
    if (allSelected) {
      setSelectedItems(new Set())
    } else {
      setSelectedItems(new Set(itemsToShow.map((shoe) => shoe.id)))
    }
  }, [selectedItems.size, itemsToShow])

  const handleBulkDelete = useCallback(() => {
    setShowBulkModal(true)
  }, [selectedItems.size])

  const handleBulkDeleteConfirm = useCallback(() => {
    const selectedIds = Array.from(selectedItems)
    bulkDelete(selectedIds)
    setSelectedItems(new Set())
    setShowBulkModal(false)
  }, [selectedItems, bulkDelete])

  const handleItemEdit = useCallback((shoeId: number, newName: string) => {
    updateShoe(shoeId, { name: newName })
  }, [updateShoe])

  const handleItemDelete = useCallback((shoeId: number) => {
    deleteShoe(shoeId)
  }, [deleteShoe])

  const handleToggleFavorite = useCallback((shoeId: number) => {
    setFavorites((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(shoeId)) {
        newSet.delete(shoeId)
      } else {
        newSet.add(shoeId)
      }
      return newSet
    })
  }, [])

  const handleFiltersChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters)
    setDisplayedItems(20) // Reset pagination when filters change
  }, [])

  const handleSortChange = useCallback((newSortBy: string) => {
    setSortBy(newSortBy)
  }, [])

  const handleSearch = useCallback((query: string) => {
    handleFiltersChange({ ...filters, search: query })
  }, [filters, handleFiltersChange])

  const selectedCount = selectedItems.size
  const hasSelectedItems = selectedCount > 0

  if (!mounted || isLoading) {
    return <ProductGridSkeleton />
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Header onSearch={handleSearch} />
      <CartDrawer />

      <Container maxWidth="xl" component="main" sx={{ py: 3 }}>
        {/* Status da API */}
        <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 3 }}>
          <AlertTitle>Conectado à API</AlertTitle>
          Dados carregados do servidor. Todas as alterações serão persistidas.
        </Alert>

        <FilterBar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          totalProducts={filteredAndSortedShoes.length}
        />

        {/* Controles de Seleção */}
        {itemsToShow.length > 0 && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
              p: 2,
              bgcolor: hasSelectedItems ? "primary.light" : "grey.50",
              borderRadius: 1,
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 2, sm: 0 },
              border: hasSelectedItems ? 2 : 1,
              borderColor: hasSelectedItems ? "primary.main" : "grey.200",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={selectedCount === itemsToShow.length && selectedCount > 0}
                  onChange={handleSelectAll}
                  style={{ width: 16, height: 16 }}
                />
                <span style={{ fontSize: "0.875rem", fontWeight: 500, color: hasSelectedItems ? "white" : "inherit" }}>
                  Selecionar todos ({selectedCount} de {itemsToShow.length})
                </span>
              </label>
            </Box>

            {selectedCount > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={isDeleting}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "8px 16px",
                  backgroundColor: isDeleting ? "#ccc" : "#d32f2f",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  cursor: isDeleting ? "not-allowed" : "pointer",
                  fontSize: "0.875rem",
                }}
              >
                🗑️ {isDeleting ? "Excluindo..." : `Excluir (${selectedCount})`}
              </button>
            )}
          </Box>
        )}

        {/* Grid de Produtos */}
        <section aria-label="Lista de produtos">
          {itemsToShow.length > 0 ? (
            <>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, 1fr)",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                    lg: "repeat(4, 1fr)",
                  },
                  gap: { xs: 2, sm: 3, md: 4 },
                  mb: 4,
                }}
              >
                {itemsToShow.map((shoe) => (
                  <ProductCard
                    key={shoe.id}
                    shoe={shoe}
                    isFavorite={favorites.has(shoe.id)}
                    isSelected={selectedItems.has(shoe.id)}
                    onToggleFavorite={() => handleToggleFavorite(shoe.id)}
                    onSelect={(selected) => handleItemSelect(shoe.id, selected)}
                    onEdit={(newName) => handleItemEdit(shoe.id, newName)}
                    onDelete={() => handleItemDelete(shoe.id)}
                    hasSelectedItems={hasSelectedItems}
                    isUpdating={isUpdating}
                    isDeleting={isDeleting}
                  />
                ))}
              </Box>

              {/* Loading indicator for infinite scroll */}
              {isLoadingMore && (
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 4 }}>
                  <CircularProgress size={32} />
                  <Typography variant="body2" sx={{ ml: 2, color: "text.secondary" }}>
                    Carregando mais produtos...
                  </Typography>
                </Box>
              )}

              {/* End of results indicator */}
              {!hasMore && filteredAndSortedShoes.length > 20 && (
                <Box sx={{ textAlign: "center", py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    ✨ Você viu todos os {filteredAndSortedShoes.length} produtos disponíveis
                  </Typography>
                </Box>
              )}
            </>
          ) : (
            <Box sx={{ textAlign: "center", py: 6 }}>
              <p style={{ color: "#666", fontSize: "1.125rem", marginBottom: 16 }}>
                Nenhum produto encontrado.
              </p>
              <button
                onClick={() => handleFiltersChange({})}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#000",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Limpar filtros
              </button>
            </Box>
          )}
        </section>
      </Container>

      {/* Modal de Exclusão em Massa */}
      <BulkActionModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        onConfirm={handleBulkDeleteConfirm}
        actionType="delete"
        selectedItems={filteredAndSortedShoes.filter((shoe) => selectedItems.has(shoe.id))}
      />
    </Box>
  )
}

export default React.memo(MelissaCatalog)
