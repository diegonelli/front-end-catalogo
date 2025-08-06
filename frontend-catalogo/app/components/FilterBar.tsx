"use client"

import { memo } from "react"
import { Box, Typography, useTheme, useMediaQuery, Chip } from "@mui/material"
import FilterDrawer from "./FilterDrawer"

interface FilterBarProps {
  filters: any
  onFiltersChange: (filters: any) => void
  sortBy: string
  onSortChange: (sortBy: string) => void
  totalProducts: number
}

const FilterBar = memo<FilterBarProps>(({ filters, onFiltersChange, sortBy, onSortChange, totalProducts }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const hasActiveFilters = filters.search || filters.type || filters.size || filters.maxPrice

  const removeFilter = (filterKey: string) => {
    const newFilters = { ...filters }
    delete newFilters[filterKey]
    onFiltersChange(newFilters)
  }

  const clearAllFilters = () => {
    onFiltersChange({})
  }

  return (
    <Box sx={{ mb: 4 }}>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          <span>HOME</span> / <span>OFF</span>
        </Typography>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 300, mt: 1, mb: 3 }}>
          OFF Melissa
        </Typography>
      </Box>


      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 2, md: 0 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            width: { xs: "100%", md: "auto" },
          }}
        >
          <FilterDrawer onFiltersChange={onFiltersChange} totalProducts={totalProducts} currentFilters={filters} />
          
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              style={{
                padding: "8px 16px",
                backgroundColor: "#f44336",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: "0.875rem",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
              }}
            >
              Limpar Filtros
            </button>
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            style={{
              padding: "8px 12px",
              border: "1px solid #ccc",
              borderRadius: 4,
              fontSize: "0.875rem",
              minWidth: "140px",
            }}
          >
            <option value="recent">Mais recentes</option>
            <option value="price-low">Menor preço</option>
            <option value="price-high">Maior preço</option>
            <option value="name">Nome A-Z</option>
          </select>

          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
            {totalProducts} produtos
          </Typography>
        </Box>
      </Box>

      {hasActiveFilters && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Filtros aplicados:
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {filters.search && (
              <Chip
                label={`Busca: "${filters.search}"`}
                onDelete={() => removeFilter("search")}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {filters.type && (
              <Chip
                label={`Tipo: ${filters.type}`}
                onDelete={() => removeFilter("type")}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {filters.size && (
              <Chip
                label={`Tamanho: ${filters.size}`}
                onDelete={() => removeFilter("size")}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
            {filters.maxPrice && (
              <Chip
                label={`Preço máx: R$ ${filters.maxPrice}`}
                onDelete={() => removeFilter("maxPrice")}
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  )
})

FilterBar.displayName = "FilterBar"

export default FilterBar
