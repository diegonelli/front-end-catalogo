"use client"

import { memo, useCallback, useState, useEffect } from "react"
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import { Close, FilterList } from "@mui/icons-material"

interface FilterDrawerProps {
  onFiltersChange: (filters: any) => void
  totalProducts: number
  currentFilters: any
}

const FilterDrawer = memo<FilterDrawerProps>(({ onFiltersChange, totalProducts, currentFilters }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const [isOpen, setIsOpen] = useState(false)
  const [tempFilters, setTempFilters] = useState(currentFilters || {})


  useEffect(() => {
    if (isOpen) {
      setTempFilters(currentFilters || {})
    }
  }, [isOpen, currentFilters])

  const openFilters = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closeFilters = useCallback(() => {
    setIsOpen(false)
  }, [])

  const updateTempFilter = useCallback((key: string, value: string | number | undefined) => {
    setTempFilters((prev: any) => ({
      ...prev,
      [key]: value || undefined,
    }))
  }, [])

  const handleApply = useCallback(() => {
    const filtersToApply = {
      search: tempFilters.search || undefined,
      type: tempFilters.type || undefined,
      size: tempFilters.size || undefined,
      maxPrice: tempFilters.maxPrice || undefined,
    }
    
    onFiltersChange(filtersToApply)
    setIsOpen(false)
  }, [tempFilters, onFiltersChange])

  const handleClear = useCallback(() => {
    const emptyFilters = {
      search: undefined,
      type: undefined,
      size: undefined,
      maxPrice: undefined,
    }
    setTempFilters(emptyFilters)
    onFiltersChange(emptyFilters)
    setIsOpen(false)
  }, [onFiltersChange])

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleApply()
      }
    },
    [handleApply],
  )

  return (
    <>

      <Button
        variant="outlined"
        startIcon={<FilterList />}
        onClick={openFilters}
        sx={{
          borderColor: "grey.300",
          color: "text.primary",
          "&:hover": {
            borderColor: "grey.400",
            bgcolor: "grey.50",
          },
        }}
      >
        Filtrar
      </Button>


      <Drawer
        anchor="right"
        open={isOpen}
        onClose={closeFilters}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 400 },
            maxWidth: "100vw",
          },
        }}
      >
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
              borderBottom: 1,
              borderColor: "grey.200",
            }}
          >
            <Typography variant="h6" component="h2" sx={{ fontWeight: 500 }}>
              Filtros
            </Typography>
            <IconButton onClick={closeFilters} size="small">
              <Close />
            </IconButton>
          </Box>
          
          <Box sx={{ flex: 1, p: 3, display: "flex", flexDirection: "column", gap: 3 }}>

            <TextField
              fullWidth
              label="Buscar produtos"
              variant="outlined"
              value={tempFilters.search || ""}
              onChange={(e) => updateTempFilter("search", e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite o nome do produto..."
            />


            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Tipo de produto
              </Typography>
              <select
                value={tempFilters.type || ""}
                onChange={(e) => updateTempFilter("type", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ccc",
                  borderRadius: 4,
                  fontSize: "1rem",
                  backgroundColor: "white",
                }}
              >
                <option value="">Todos os tipos</option>
                <option value="sandalia">Sandália</option>
                <option value="sapato">Sapato</option>
                <option value="bota">Bota</option>
                <option value="tenis">Tênis</option>
              </select>
            </Box>


            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Tamanho
              </Typography>
              <select
                value={tempFilters.size || ""}
                onChange={(e) => updateTempFilter("size", e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #ccc",
                  borderRadius: 4,
                  fontSize: "1rem",
                  backgroundColor: "white",
                }}
              >
                <option value="">Todos os tamanhos</option>
                {Array.from({ length: 8 }, (_, i) => i + 33).map((size) => (
                  <option key={size} value={size.toString()}>
                    {size}
                  </option>
                ))}
              </select>
            </Box>


            <TextField
              fullWidth
              label="Preço máximo"
              type="number"
              variant="outlined"
              value={tempFilters.maxPrice || ""}
              onChange={(e) => updateTempFilter("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
              onKeyPress={handleKeyPress}
              placeholder="Ex: 200"
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1, color: "text.secondary" }}>R$</Typography>,
              }}
            />

            <Box
              sx={{
                p: 2,
                bgcolor: "grey.50",
                borderRadius: 1,
                textAlign: "center",
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {totalProducts} produtos encontrados
              </Typography>
            </Box>
          </Box>


          <Box
            sx={{
              p: 2,
              borderTop: 1,
              borderColor: "grey.200",
              display: "flex",
              gap: 1,
            }}
          >
            <Button variant="outlined" onClick={handleClear} fullWidth>
              Limpar
            </Button>
            <Button variant="contained" onClick={handleApply} fullWidth sx={{ bgcolor: "grey.900" }}>
              Aplicar Filtros
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  )
})

FilterDrawer.displayName = "FilterDrawer"

export default FilterDrawer
