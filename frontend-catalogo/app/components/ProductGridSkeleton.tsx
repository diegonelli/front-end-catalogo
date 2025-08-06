"use client"

import { memo } from "react"
import { Box, Card, CardContent, Skeleton, Container, useTheme, useMediaQuery } from "@mui/material"
import Header from "./Header"

const ProductGridSkeleton = memo(() => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Header />

      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Breadcrumb Skeleton */}
        <Box sx={{ mb: 2 }}>
          <Skeleton variant="text" width={100} height={20} />
          <Skeleton variant="text" width={200} height={40} sx={{ mt: 1 }} />
        </Box>

        {/* Filter Bar Skeleton */}
        <Box sx={{ mb: 4 }}>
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
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Skeleton variant="rectangular" width={120} height={40} />
              <Skeleton variant="rectangular" width={100} height={40} />
              <Skeleton variant="rectangular" width={140} height={40} />
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Skeleton variant="rectangular" width={140} height={40} />
              <Skeleton variant="text" width={80} height={40} />
            </Box>
          </Box>
          <Skeleton variant="rectangular" width="100%" height={48} />
        </Box>

        {/* Grid Skeleton */}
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
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <Card key={i} sx={{ height: "100%" }}>
              <Skeleton variant="rectangular" height={isMobile ? 180 : 200} />
              <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                <Skeleton variant="text" height={24} />
                <Skeleton variant="text" height={20} width="60%" />
                <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                  <Skeleton variant="text" height={28} width={80} />
                  <Skeleton variant="text" height={20} width={60} />
                </Box>
                <Box sx={{ display: "flex", gap: 0.5, mt: 1 }}>
                  {Array.from({ length: 4 }).map((_, j) => (
                    <Skeleton key={j} variant="rectangular" height={20} width={24} />
                  ))}
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                  <Skeleton variant="circular" width={24} height={24} />
                  <Skeleton variant="rectangular" width={80} height={32} />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  )
})

ProductGridSkeleton.displayName = "ProductGridSkeleton"

export default ProductGridSkeleton
