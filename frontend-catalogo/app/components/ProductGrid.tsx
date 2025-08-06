"use client"

import type React from "react"
import { memo, useCallback } from "react"
import { Grid, Box, FormControlLabel, Checkbox, Typography, Button } from "@mui/material"
import ProductCard from "./ProductCard"
import LoadingGrid from "./LoadingGrid"
import type { Shoe, UpdateShoeData } from "../services/shoesService"

interface ProductGridProps {
  shoes: Shoe[]
  selectedIds: Set<number>
  onToggleSelection: (id: number) => void
  onSelectAll: (selected: boolean) => void
  onLoadMore: () => void
  onUpdateShoe: (id: number, data: UpdateShoeData) => void
  hasMore: boolean
  isLoading: boolean
  isUpdating: boolean
  totalSelected: number
}

const ProductGrid = memo<ProductGridProps>(
  ({
    shoes,
    selectedIds,
    onToggleSelection,
    onSelectAll,
    onLoadMore,
    onUpdateShoe,
    hasMore,
    isLoading,
    isUpdating,
    totalSelected,
  }) => {
    const allSelected = shoes.length > 0 && totalSelected === shoes.length
    const someSelected = totalSelected > 0 && totalSelected < shoes.length

    const handleSelectAllChange = useCallback(
      (event: React.ChangeEvent<HTMLInputElement>) => {
        onSelectAll(event.target.checked)
      },
      [onSelectAll],
    )

    if (isLoading) {
      return <LoadingGrid />
    }

    if (shoes.length === 0) {
      return (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            color: "text.secondary",
          }}
          role="status"
          aria-live="polite"
        >
          <Typography variant="h6" gutterBottom>
            Nenhum produto encontrado
          </Typography>
          <Typography variant="body2">Tente ajustar os filtros para encontrar o que procura</Typography>
        </Box>
      )
    }

    return (
      <Box component="section" aria-label="Lista de produtos">
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={handleSelectAllChange}
                inputProps={{
                  "aria-label": `Selecionar todos os ${shoes.length} produtos`,
                }}
              />
            }
            label={`Selecionar todos (${totalSelected} de ${shoes.length})`}
          />
        </Box>

        <Grid container spacing={3} component="div" sx={{ mb: 4 }}>
          {shoes.map((shoe) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={shoe.id}>
              <ProductCard
                shoe={shoe}
                isSelected={selectedIds.has(shoe.id)}
                onToggleSelection={onToggleSelection}
                onUpdateShoe={onUpdateShoe}
                isUpdating={isUpdating}
              />
            </Grid>
          ))}
        </Grid>

        {hasMore && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button variant="outlined" size="large" onClick={onLoadMore} sx={{ minWidth: 200 }}>
              Carregar mais produtos
            </Button>
          </Box>
        )}
      </Box>
    )
  },
)

ProductGrid.displayName = "ProductGrid"

export default ProductGrid
