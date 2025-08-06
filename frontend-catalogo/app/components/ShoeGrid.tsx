"use client"

import React, { useState, useCallback, useMemo } from "react"
import {
  Box,
  Checkbox,
  FormControlLabel,
  Typography,
  CircularProgress,
  Alert,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import { FixedSizeGrid as VirtualGrid } from "react-window"
import ShoeCard from "./ShoeCard"
import type { Shoe } from "../types/shoe"

interface ShoeGridProps {
  shoes: Shoe[]
  selectedShoes: Set<number>
  onShoeSelect: (shoeId: number, selected: boolean) => void
  onSelectAll: (selected: boolean) => void
  isLoading: boolean
  error: any
}

const ShoeGrid: React.FC<ShoeGridProps> = ({ shoes, selectedShoes, onShoeSelect, onSelectAll, isLoading, error }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.down("md"))

  const [editingShoe, setEditingShoe] = useState<number | null>(null)

  const handleEditShoe = useCallback((shoeId: number) => {
    setEditingShoe(shoeId)
  }, [])

  const handleSaveShoe = useCallback((shoeId: number, updatedShoe: Partial<Shoe>) => {
    setEditingShoe(null)
  }, [])

  const handleCancelEdit = useCallback(() => {
    setEditingShoe(null)
  }, [])

  const allSelected = shoes.length > 0 && selectedShoes.size === shoes.length
  const someSelected = selectedShoes.size > 0 && selectedShoes.size < shoes.length

  const columnCount = useMemo(() => {
    if (isMobile) return 1
    if (isTablet) return 2
    return 4
  }, [isMobile, isTablet])

  const rowCount = Math.ceil(shoes.length / columnCount)

  const Cell = useCallback(
    ({ columnIndex, rowIndex, style }: any) => {
      const shoeIndex = rowIndex * columnCount + columnIndex
      const shoe = shoes[shoeIndex]

      if (!shoe) return <div style={style} />

      return (
        <div style={style}>
          <Box sx={{ p: 1, height: "100%" }}>
            <ShoeCard
              shoe={shoe}
              selected={selectedShoes.has(shoe.id)}
              onSelect={(selected) => onShoeSelect(shoe.id, selected)}
              onEdit={() => handleEditShoe(shoe.id)}
              onSave={(updatedShoe) => handleSaveShoe(shoe.id, updatedShoe)}
              onCancelEdit={handleCancelEdit}
              isEditing={editingShoe === shoe.id}
            />
          </Box>
        </div>
      )
    },
    [shoes, selectedShoes, onShoeSelect, handleEditShoe, handleSaveShoe, handleCancelEdit, editingShoe, columnCount],
  )

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Erro ao carregar os sapatos. Tente novamente.
      </Alert>
    )
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={(e) => onSelectAll(e.target.checked)}
            />
          }
          label="Selecionar todos"
        />
        <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
          {selectedShoes.size} de {shoes.length} selecionados
        </Typography>
      </Box>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ height: 600, width: "100%" }}>
          <VirtualGrid
            columnCount={columnCount}
            columnWidth={isMobile ? 350 : isTablet ? 300 : 280}
            height={600}
            rowCount={rowCount}
            rowHeight={400}
            width="100%"
            style={{ overflowX: "hidden" }}
          >
            {Cell}
          </VirtualGrid>
        </Box>
      )}
    </Box>
  )
}

export default React.memo(ShoeGrid)
