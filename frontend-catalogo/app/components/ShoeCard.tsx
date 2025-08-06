"use client"

import React, { useState, useCallback, useMemo } from "react"
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Checkbox,
  IconButton,
  Chip,
  Box,
  TextField,
  Button,
  Rating,
  Fade,
  Skeleton,
} from "@mui/material"
import { Edit, Save, Cancel, ShoppingCart } from "@mui/icons-material"
import type { Shoe } from "../types/shoe"

interface ShoeCardProps {
  shoe: Shoe
  selected: boolean
  onSelect: (selected: boolean) => void
  onEdit: () => void
  onSave: (updatedShoe: Partial<Shoe>) => void
  onCancelEdit: () => void
  isEditing: boolean
}

const ShoeCard: React.FC<ShoeCardProps> = ({ shoe, selected, onSelect, onEdit, onSave, onCancelEdit, isEditing }) => {
  const [editedShoe, setEditedShoe] = useState<Partial<Shoe>>({})
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleEditChange = useCallback((field: keyof Shoe, value: any) => {
    setEditedShoe((prev) => ({ ...prev, [field]: value }))
  }, [])

  const handleSave = useCallback(() => {
    onSave(editedShoe)
    setEditedShoe({})
  }, [editedShoe, onSave])

  const handleCancel = useCallback(() => {
    setEditedShoe({})
    onCancelEdit()
  }, [onCancelEdit])

  const displayShoe = useMemo(
    () => ({
      ...shoe,
      ...editedShoe,
    }),
    [shoe, editedShoe],
  )

  const discountPercentage = useMemo(() => {
    if (shoe.originalPrice && shoe.price < shoe.originalPrice) {
      return Math.round(((shoe.originalPrice - shoe.price) / shoe.originalPrice) * 100)
    }
    return 0
  }, [shoe.price, shoe.originalPrice])

  return (
    <Fade in timeout={300}>
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          border: selected ? 2 : 0,
          borderColor: "primary.main",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <Box sx={{ position: "absolute", top: 8, left: 8, zIndex: 1 }}>
          <Checkbox
            checked={selected}
            onChange={(e) => onSelect(e.target.checked)}
            sx={{ bgcolor: "rgba(255,255,255,0.8)", borderRadius: 1 }}
          />
        </Box>

        {discountPercentage > 0 && (
          <Chip
            label={`-${discountPercentage}%`}
            color="error"
            size="small"
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 1,
            }}
          />
        )}

        <Box sx={{ position: "relative" }}>
          {!imageLoaded && <Skeleton variant="rectangular" height={200} animation="wave" />}
          <CardMedia
            component="img"
            height="200"
            image={shoe.image}
            alt={shoe.name}
            onLoad={() => setImageLoaded(true)}
            sx={{
              display: imageLoaded ? "block" : "none",
              objectFit: "cover",
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          {isEditing ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <TextField
                size="small"
                label="Nome"
                value={editedShoe.name ?? shoe.name}
                onChange={(e) => handleEditChange("name", e.target.value)}
              />
              <TextField
                size="small"
                label="Preço"
                type="number"
                value={editedShoe.price ?? shoe.price}
                onChange={(e) => handleEditChange("price", Number(e.target.value))}
              />
            </Box>
          ) : (
            <>
              <Typography variant="h6" component="h2" noWrap>
                {displayShoe.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {shoe.brand} • {shoe.category}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Rating value={shoe.rating} readOnly size="small" />
                <Typography variant="caption" sx={{ ml: 1 }}>
                  ({shoe.rating})
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="h6" color="primary">
                  R$ {displayShoe.price?.toFixed(2)}
                </Typography>
                {shoe.originalPrice && shoe.originalPrice > shoe.price && (
                  <Typography variant="body2" sx={{ textDecoration: "line-through", color: "text.secondary" }}>
                    R$ {shoe.originalPrice.toFixed(2)}
                  </Typography>
                )}
              </Box>

              <Box sx={{ display: "flex", gap: 0.5, mt: 1, flexWrap: "wrap" }}>
                <Chip label={shoe.size} size="small" variant="outlined" />
                <Chip label={shoe.color} size="small" variant="outlined" />
                {!shoe.inStock && <Chip label="Esgotado" size="small" color="error" />}
              </Box>
            </>
          )}
        </CardContent>

        <CardActions sx={{ justifyContent: "space-between", pt: 0 }}>
          {isEditing ? (
            <Box sx={{ display: "flex", gap: 1, width: "100%" }}>
              <Button size="small" startIcon={<Save />} onClick={handleSave} variant="contained" fullWidth>
                Salvar
              </Button>
              <Button size="small" startIcon={<Cancel />} onClick={handleCancel} variant="outlined" fullWidth>
                Cancelar
              </Button>
            </Box>
          ) : (
            <>
              <IconButton size="small" onClick={onEdit}>
                <Edit />
              </IconButton>
              <Button size="small" startIcon={<ShoppingCart />} variant="contained" disabled={!shoe.inStock}>
                Comprar
              </Button>
            </>
          )}
        </CardActions>
      </Card>
    </Fade>
  )
}

export default React.memo(ShoeCard)
