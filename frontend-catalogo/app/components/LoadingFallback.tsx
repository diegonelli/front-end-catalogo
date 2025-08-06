"use client"

import { memo } from "react"
import { Container, Box, CircularProgress, Typography } from "@mui/material"

const LoadingFallback = memo(() => {
  return (
    <Container>
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="50vh" gap={2}>
        <CircularProgress size={60} />
        <Typography variant="body1" color="text.secondary">
          Carregando produtos...
        </Typography>
      </Box>
    </Container>
  )
})

LoadingFallback.displayName = "LoadingFallback"

export default LoadingFallback
