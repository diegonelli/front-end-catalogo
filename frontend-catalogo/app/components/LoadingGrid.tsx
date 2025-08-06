"use client"

import { memo } from "react"
import { Grid, Card, CardContent, Skeleton, Box } from "@mui/material"

const LoadingGrid = memo(() => {
  return (
    <Box component="section" aria-label="Carregando produtos">
      <Grid container spacing={3}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card sx={{ height: 400 }}>
              <Skeleton variant="rectangular" height={200} animation="wave" />
              <CardContent>
                <Skeleton variant="text" height={32} animation="wave" />
                <Skeleton variant="text" height={20} width="60%" animation="wave" />
                <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                  <Skeleton variant="text" height={24} width={60} animation="wave" />
                  <Skeleton variant="text" height={24} width={80} animation="wave" />
                </Box>
                <Box sx={{ display: "flex", gap: 0.5, mt: 1 }}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} variant="rectangular" height={24} width={32} animation="wave" />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
})

LoadingGrid.displayName = "LoadingGrid"

export default LoadingGrid
