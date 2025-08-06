"use client"

import type React from "react"
import { useState, useCallback, memo } from "react"
import {
  Card,
  CardMedia,
  CardContent,
  Box,
  Typography,
  Button,
  CircularProgress,
  useTheme,
  useMediaQuery,
  Chip,
  IconButton,
} from "@mui/material"
import { ShoppingCart, CheckCircle, Delete, Edit } from "@mui/icons-material"
import { useCart } from "../hooks/useCart"
import { useSnackbar } from "notistack"
import type { MelissaShoe } from "../types/shoe"

interface ProductCardProps {
  shoe: MelissaShoe
  isFavorite: boolean
  isSelected: boolean
  onToggleFavorite: () => void
  onSelect: (selected: boolean) => void
  onEdit: (newName: string) => void
  onDelete: () => void
  hasSelectedItems?: boolean
  isUpdating?: boolean
  isDeleting?: boolean
}

const ProductCard = memo<ProductCardProps>(
  ({ 
    shoe, 
    isFavorite, 
    isSelected, 
    onToggleFavorite, 
    onSelect, 
    onEdit, 
    onDelete,
    hasSelectedItems = false,
    isUpdating = false,
    isDeleting = false
  }) => {
    
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
    const { addItem } = useCart()
    const { enqueueSnackbar } = useSnackbar()
    
    const [isEditing, setIsEditing] = useState(false)
    const [editName, setEditName] = useState(shoe.name)
    const [imageLoaded, setImageLoaded] = useState(false)
    const [isAddingToCart, setIsAddingToCart] = useState(false)
    const [selectedSize, setSelectedSize] = useState("")
    const [sizeError, setSizeError] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)

    // Calcula desconto usando os preços da API
    const originalPrice = parseFloat(shoe.originalPrice) || 0
    const salePrice = parseFloat(shoe.salePrice) || 0
    const discountPercentage = originalPrice > salePrice 
      ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
      : 0

    const handleCardClick = useCallback(
      (e: React.MouseEvent) => {
        const target = e.target as HTMLElement
        const isInteractive = target.closest("button, input, select, .size-button, .favorite-button, .edit-button")

        if (!isInteractive && hasSelectedItems) {
          onSelect(!isSelected)
        }
      },
      [hasSelectedItems, isSelected, onSelect],
    )

    const handleAddToCart = useCallback(async (e: React.MouseEvent) => {
      e.stopPropagation()

      if (!selectedSize) {
        setSizeError(true)
        enqueueSnackbar("Por favor, selecione um tamanho", { variant: "error" })
        setTimeout(() => setSizeError(false), 3000)
        return
      }

      setIsAddingToCart(true)
      try {
        const success = await addItem(shoe, selectedSize)
        if (success) {
          setSizeError(false)
          setShowSuccess(true)
          setTimeout(() => setShowSuccess(false), 1000)
        }
      } finally {
        setIsAddingToCart(false)
      }
    }, [addItem, shoe, selectedSize, enqueueSnackbar])

    const handleSizeSelect = useCallback((e: React.MouseEvent, size: string) => {
      e.stopPropagation()
      setSelectedSize(size)
      setSizeError(false)
    }, [shoe.id])

    const handleEditSave = useCallback((e?: React.MouseEvent) => {
      if (e) e.stopPropagation()

      if (editName.trim() && editName !== shoe.name) {
        onEdit(editName.trim())
      }
      setIsEditing(false)
    }, [editName, shoe.name, shoe.id, onEdit])

    const handleEditCancel = useCallback((e?: React.MouseEvent) => {
      if (e) e.stopPropagation()
      setEditName(shoe.name)
      setIsEditing(false)
    }, [shoe.name, shoe.id])

    const handleEditClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation()
      setIsEditing(true)
    }, [shoe.id])

    const handleDeleteClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation()
      if (window.confirm(`Tem certeza que deseja excluir "${shoe.name}"?`)) {
        onDelete()
      }
    }, [onDelete, shoe.name, shoe.id])

    const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation()
      onToggleFavorite()
      enqueueSnackbar(isFavorite ? "Removido dos favoritos" : "Adicionado aos favoritos", {
        variant: isFavorite ? "info" : "success",
      })
    }, [onToggleFavorite, isFavorite, enqueueSnackbar, shoe.id])

    const handleCheckboxClick = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation()
        onSelect(!isSelected)
      },
      [isSelected, onSelect],
    )

    return (
      <Card
        onClick={handleCardClick}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          border: isSelected ? 2 : 1,
          borderColor: isSelected ? "primary.main" : sizeError ? "error.main" : "grey.300",
          transition: "all 0.2s ease",
          cursor: hasSelectedItems ? "pointer" : "default",
          opacity: isDeleting ? 0.5 : 1,
          "&:hover": {
            transform: isDeleting ? "none" : "translateY(-2px)",
            boxShadow: isDeleting ? "none" : 2,
          },
          ...(sizeError && {
            animation: "shake 0.5s ease-in-out",
            "@keyframes shake": {
              "0%, 100%": { transform: "translateX(0)" },
              "25%": { transform: "translateX(-5px)" },
              "75%": { transform: "translateX(5px)" },
            },
          }),
          ...(showSuccess && {
            borderColor: "success.main",
            boxShadow: "0 0 0 2px rgba(76, 175, 80, 0.2)",
          }),
        }}
      >
        {/* Loading overlay para operações */}
        {(isUpdating || isDeleting) && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bgcolor: "rgba(255, 255, 255, 0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              flexDirection: "column",
              gap: 1,
            }}
          >
            <CircularProgress size={32} />
            <Typography variant="caption" color="text.secondary">
              {isUpdating ? "Atualizando..." : "Excluindo..."}
            </Typography>
          </Box>
        )}

        {/* Selection Checkbox */}
        <Box sx={{ position: "absolute", top: 8, left: 8, zIndex: 2 }}>
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckboxClick}
            onClick={handleCheckboxClick}
            style={{
              width: 16,
              height: 16,
              cursor: "pointer",
            }}
          />
        </Box>

        {/* Success Indicator */}
        {showSuccess && (
          <Box
            sx={{
              position: "absolute",
              top: 8,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 3,
              bgcolor: "success.main",
              color: "white",
              px: 1,
              py: 0.5,
              borderRadius: 1,
              fontSize: "0.75rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <CheckCircle fontSize="small" />
            Adicionado!
          </Box>
        )}

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 2,
              bgcolor: "error.main",
              color: "white",
              px: 1,
              py: 0.5,
              borderRadius: 1,
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            -{discountPercentage}%
          </Box>
        )}

        {/* Action Buttons */}
        <Box sx={{ position: "absolute", top: 40, right: 8, zIndex: 2, display: "flex", flexDirection: "column", gap: 0.5 }}>
          <IconButton
            size="small"
            onClick={handleFavoriteClick}
            sx={{ bgcolor: "rgba(255,255,255,0.9)" }}
          >
            {isFavorite ? "❤️" : "🤍"}
          </IconButton>
          
          <IconButton
            size="small"
            onClick={handleEditClick}
            disabled={isUpdating || isDeleting}
            sx={{ p: 0.5 }}
          >
            <Edit fontSize="small" />
          </IconButton>
          
          <IconButton
            size="small"
            onClick={handleDeleteClick}
            disabled={isUpdating || isDeleting}
            color="error"
            sx={{ bgcolor: "rgba(255,255,255,0.9)" }}
          >
            <Delete fontSize="small" />
          </IconButton>
        </Box>

        {/* Product Image */}
        <Box sx={{ position: "relative", overflow: "hidden" }}>
          {!imageLoaded && (
            <Box
              sx={{
                height: { xs: 180, sm: 200 },
                bgcolor: "grey.200",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CircularProgress size={24} />
            </Box>
          )}
          <CardMedia
            component="img"
            height={isMobile ? "180" : "200"}
            image={shoe.imageUrl}
            alt={shoe.name}
            onLoad={() => setImageLoaded(true)}
            sx={{
              objectFit: "cover",
              display: imageLoaded ? "block" : "none",
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
          {isEditing ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }} onClick={(e) => e.stopPropagation()}>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleEditSave()
                  if (e.key === "Escape") handleEditCancel()
                }}
                style={{
                  flex: 1,
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                }}
                autoFocus
              />
              <button onClick={handleEditSave} style={{ background: "none", border: "none", cursor: "pointer", color: "#4caf50" }}>
                ✓
              </button>
              <button onClick={handleEditCancel} style={{ background: "none", border: "none", cursor: "pointer", color: "#f44336" }}>
                ✕
              </button>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontSize: { xs: "0.875rem", sm: "1rem" },
                  fontWeight: 500,
                  lineHeight: 1.3,
                  flex: 1,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {shoe.name}
              </Typography>
              <IconButton
                size="small"
                onClick={handleEditClick}
                disabled={isUpdating || isDeleting}
                sx={{ 
                  p: 0.5,
                  minWidth: 'auto',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                <Edit fontSize="small" />
              </IconButton>
            </Box>
          )}

          <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontSize: "0.75rem" }}>
            {shoe.collection} • {shoe.color}
          </Typography>

          {/* Pricing */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography
              variant="h6"
              color="primary"
              sx={{ fontWeight: 600, fontSize: { xs: "1rem", sm: "1.125rem" } }}
            >
              R$ {salePrice.toFixed(2)}
            </Typography>
            {originalPrice > salePrice && (
              <Typography
                variant="body2"
                sx={{
                  textDecoration: "line-through",
                  color: "text.secondary",
                  fontSize: "0.75rem",
                }}
              >
                R$ {originalPrice.toFixed(2)}
              </Typography>
            )}
          </Box>

          {/* Size Selection Buttons */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>
              Tamanhos disponíveis:
            </Typography>
            <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
              {shoe.availableSizes.map((size) => (
                <button
                  key={size}
                  className="size-button"
                  onClick={(e) => handleSizeSelect(e, size)}
                  style={{
                    padding: "6px 12px",
                    border: selectedSize === size ? "2px solid #1976d2" : "1px solid #ccc",
                    borderRadius: 4,
                    backgroundColor: selectedSize === size ? "#e3f2fd" : "white",
                    color: selectedSize === size ? "#1976d2" : "#666",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    fontWeight: selectedSize === size ? 600 : 400,
                    transition: "all 0.2s ease",
                    minWidth: 32,
                  }}
                  onMouseEnter={(e) => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.backgroundColor = "#f5f5f5"
                      e.currentTarget.style.borderColor = "#999"
                      e.currentTarget.style.transform = "translateY(-1px)"
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.backgroundColor = "white"
                      e.currentTarget.style.borderColor = "#ccc"
                      e.currentTarget.style.transform = "translateY(0)"
                    }
                  }}
                >
                  {size}
                </button>
              ))}
            </Box>
          </Box>

          {/* Size Error */}
          {sizeError && (
            <Box sx={{ mb: 1 }}>
              <Chip label="Selecione um tamanho" color="error" size="small" />
            </Box>
          )}

          {/* Action Buttons */}
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              size="small"
              startIcon={isAddingToCart ? <CircularProgress size={16} color="inherit" /> : <ShoppingCart fontSize="small" />}
              onClick={handleAddToCart}
              disabled={isAddingToCart || isUpdating || isDeleting}
              sx={{
                bgcolor: sizeError ? "error.main" : showSuccess ? "success.main" : "grey.900",
                fontSize: "0.75rem",
                px: 2,
                py: 0.5,
                "&:disabled": { bgcolor: "grey.400" },
              }}
            >
              {isAddingToCart ? "Adicionando..." : "Adicionar"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    )
  },
)

ProductCard.displayName = "ProductCard"

export default ProductCard
