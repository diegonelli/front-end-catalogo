"use client"

import { memo, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { AppBar, Toolbar, Typography, Box, Badge, IconButton, useTheme, useMediaQuery } from "@mui/material"
import { ShoppingCart, Search, Favorite } from "@mui/icons-material"
import { useCart } from "../hooks/useCart"

interface HeaderProps {
  onSearch?: (query: string) => void
}

const Header = memo<HeaderProps>(({ onSearch }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const { totalItems, openCart } = useCart()
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (onSearch && searchQuery.trim()) {
        onSearch(searchQuery.trim())
      }
    },
    [onSearch, searchQuery],
  )

  const handleLogoClick = useCallback(() => {
    router.push("/")
  }, [router])

  const handleCartClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    openCart()
  }, [openCart, totalItems])


  return (
    <>

      <Box sx={{ bgcolor: "grey.100", borderBottom: 1, borderColor: "grey.300" }}>
        <Box sx={{ maxWidth: "xl", mx: "auto", px: 2, py: 0.5 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "0.75rem",
              color: "text.secondary",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <span>FRETE GRÁTIS</span>
              <span>PARCELAMENTO</span>
              <span>TROCA</span>
            </Box>
            {!isMobile && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <span>Atendimento: (11) 3003-4832</span>
                <span>CADASTRE-SE</span>
                <span>ENTRAR</span>
                <span>PT</span>
                <span>EN</span>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      <AppBar
        component="header"
        position="sticky"
        elevation={0}
        sx={{ bgcolor: "background.paper", color: "text.primary", borderBottom: 1, borderColor: "grey.300" }}
      >
        <Box sx={{ maxWidth: "xl", mx: "auto", width: "100%" }}>
          <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
            <Typography
              variant="h6"
              component="h1"
              onClick={handleLogoClick}
              sx={{
                fontWeight: 300,
                letterSpacing: 1,
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  transform: "scale(1.02)",
                  color: "primary.main",
                },
              }}
            >
              melissa
            </Typography>

            {!isMobile && (
              <Box component="nav" sx={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  LANÇAMENTOS
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  SANDÁLIAS
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  SAPATOS
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  BOTAS
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  ACESSÓRIOS
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ 
                    cursor: "pointer", 
                    color: "error.main", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  OFF
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    "&:hover": { 
                      textDecoration: "underline",
                      transform: "translateY(-1px)"
                    } 
                  }}
                >
                  MELISSA+
                </Typography>
              </Box>
            )}

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box component="form" onSubmit={handleSearchSubmit} sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  component="input"
                  placeholder="Buscar"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{
                    px: 2,
                    py: 1,
                    border: 1,
                    borderColor: "grey.300",
                    borderRadius: 1,
                    fontSize: "0.875rem",
                    width: { xs: "120px", sm: "200px" },
                    transition: "all 0.2s ease",
                    "&:focus": {
                      outline: "none",
                      borderColor: "primary.main",
                      transform: "scale(1.02)",
                    },
                  }}
                />
                <IconButton 
                  type="submit" 
                  size="small" 
                  aria-label="Buscar"
                  sx={{
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "scale(1.1)",
                    },
                  }}
                >
                  <Search />
                </IconButton>
              </Box>
              <IconButton 
                size="small" 
                aria-label="Favoritos"
                sx={{
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Favorite />
              </IconButton>
              <IconButton
                size="small"
                onClick={handleCartClick}
                aria-label={`Carrinho com ${totalItems} itens`}
                sx={{
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Badge
                  badgeContent={totalItems}
                  color="error"
                  sx={{
                    "& .MuiBadge-badge": {
                      fontSize: "0.75rem",
                      minWidth: 18,
                      height: 18,
                      right: -3,
                      top: -3,
                      backgroundColor: totalItems > 0 ? "#f44336" : "transparent",
                      animation: totalItems > 0 ? "pulse 0.3s ease-in-out" : "none",
                      "@keyframes pulse": {
                        "0%": { transform: "scale(1)" },
                        "50%": { transform: "scale(1.3)" },
                        "100%": { transform: "scale(1)" },
                      },
                    },
                  }}
                  showZero={false}
                >
                  <ShoppingCart />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </Box>
      </AppBar>
    </>
  )
})

Header.displayName = "Header"

export default Header
