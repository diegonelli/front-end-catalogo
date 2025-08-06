"use client"

import { memo, useCallback } from "react"
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import { Close, Delete, Add, Remove, ShoppingBag } from "@mui/icons-material"
import { useCart } from "../hooks/useCart"

const CartDrawer = memo(() => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const { items, subtotal, total, totalDiscount, totalItems, isOpen, closeCart, removeItem, updateQuantity } = useCart()

  const handleQuantityChange = useCallback(
    (id: number, size: string, delta: number) => {
      const item = items.find((item) => item.id === id && item.size === size)
      if (item) {
        const newQuantity = item.quantity + delta
        if (newQuantity > 0) {
          updateQuantity(id, size, newQuantity)
        } else {
          removeItem(id, size)
        }
      }
    },
    [items, updateQuantity, removeItem],
  )


  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeCart}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 400 },
          maxWidth: "100vw",
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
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
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShoppingBag fontSize="small" />
            <Typography variant="h6" component="h2" sx={{ fontWeight: 500 }}>
              Sacola ({totalItems})
            </Typography>
          </Box>
          <IconButton 
            onClick={closeCart} 
            size="small"
            sx={{
              transition: "all 0.2s ease",
              "&:hover": {
                transform: "scale(1.1)",
                bgcolor: "grey.100",
              },
            }}
          >
            <Close />
          </IconButton>
        </Box>

        {/* Content */}
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {items.length === 0 ? (
            <Box sx={{ p: 4, textAlign: "center" }}>
              <ShoppingBag sx={{ fontSize: 64, color: "grey.300", mb: 2 }} />
              <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                Sua sacola está vazia
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Adicione produtos para começar suas compras
              </Typography>
              <Button 
                variant="outlined" 
                onClick={closeCart}
                sx={{
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-1px)",
                  },
                }}
              >
                Continuar comprando
              </Button>
            </Box>
          ) : (
            <Box sx={{ p: 2 }}>
              {items.map((item) => (
                <Box
                  key={`${item.id}-${item.size}`}
                  sx={{
                    display: "flex",
                    gap: 2,
                    mb: 3,
                    p: 2,
                    border: 1,
                    borderColor: "grey.200",
                    borderRadius: 2,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      boxShadow: 1,
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  {/* Product Image */}
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: "grey.100",
                      borderRadius: 1,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={item.imageUrl || `https://picsum.photos/400/400?random=${item.id}`}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  {/* Product Info */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 0.5 }} noWrap>
                      {item.name}
                    </Typography>

                    {/* Price */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                      <Typography variant="body2" sx={{ textDecoration: "line-through", color: "text.secondary" }}>
                        R$ {item.originalPrice.toFixed(2)}
                      </Typography>
                      <Typography variant="body1" color="primary" sx={{ fontWeight: 600 }}>
                        R$ {item.price.toFixed(2)}
                      </Typography>
                    </Box>

                    {/* Size and Color */}
                    <Typography variant="caption" color="text.secondary" display="block">
                      Tamanho: {item.size}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                      Cor: {item.color}
                    </Typography>

                    {/* Quantity Controls */}
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(item.id, item.size, -1)}
                          sx={{
                            bgcolor: "grey.100",
                            width: 32,
                            height: 32,
                            transition: "all 0.2s ease",
                            "&:hover": { 
                              bgcolor: "grey.200",
                              transform: "scale(1.1)",
                            },
                          }}
                        >
                          <Remove fontSize="small" />
                        </IconButton>
                        <Typography
                          variant="body2"
                          sx={{
                            minWidth: 32,
                            textAlign: "center",
                            fontWeight: 500,
                            px: 1,
                            py: 0.5,
                            bgcolor: "grey.50",
                            borderRadius: 1,
                          }}
                        >
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(item.id, item.size, 1)}
                          sx={{
                            bgcolor: "grey.900",
                            color: "white",
                            width: 32,
                            height: 32,
                            transition: "all 0.2s ease",
                            "&:hover": { 
                              bgcolor: "grey.800",
                              transform: "scale(1.1)",
                            },
                          }}
                        >
                          <Add fontSize="small" />
                        </IconButton>
                      </Box>

                      <IconButton
                        size="small"
                        onClick={() => removeItem(item.id, item.size)}
                        color="error"
                        sx={{ 
                          transition: "all 0.2s ease",
                          "&:hover": { 
                            bgcolor: "error.light", 
                            color: "error.contrastText",
                            transform: "scale(1.1)",
                          } 
                        }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Footer */}
        {items.length > 0 && (
          <Box
            sx={{
              p: 2,
              borderTop: 1,
              borderColor: "grey.200",
              bgcolor: "background.paper",
            }}
          >
            {/* Totals */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography variant="body2">Subtotal:</Typography>
                <Typography variant="body2">R$ {subtotal.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography variant="body2" color="success.main">
                  Descontos:
                </Typography>
                <Typography variant="body2" color="success.main">
                  -R$ {totalDiscount.toFixed(2)}
                </Typography>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Total:
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  R$ {total.toFixed(2)}
                </Typography>
              </Box>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  bgcolor: "grey.900",
                  color: "white",
                  py: 1.5,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  transition: "all 0.2s ease",
                  "&:hover": { 
                    bgcolor: "grey.800",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                FINALIZAR COMPRA
              </Button>
              <Button 
                variant="text" 
                fullWidth 
                size="small" 
                sx={{ 
                  color: "text.secondary",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-1px)",
                  },
                }}
              >
                VER SACOLA
              </Button>
            </Box>
          </Box>
        )}
      </Box>
    </Drawer>
  )
})

CartDrawer.displayName = "CartDrawer"

export default CartDrawer
