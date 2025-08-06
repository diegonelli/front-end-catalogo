"use client"

import { useState, memo, useCallback } from "react"
import {
  Box,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  CircularProgress,
} from "@mui/material"
import { Delete, Close } from "@mui/icons-material"
import type { Shoe } from "../services/shoesService"

interface BulkActionsProps {
  selectedShoes: Shoe[]
  onDelete: (ids: number[]) => void
  onCancel: () => void
  isLoading: boolean
}

const BulkActions = memo<BulkActionsProps>(({ selectedShoes, onDelete, onCancel, isLoading }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const [dialogOpen, setDialogOpen] = useState(false)

  const selectedCount = selectedShoes.length

  const handleDeleteClick = useCallback(() => {
    setDialogOpen(true)
  }, [])

  const handleConfirm = useCallback(() => {
    const ids = selectedShoes.map((shoe) => shoe.id)
    onDelete(ids)
    setDialogOpen(false)
  }, [selectedShoes, onDelete])

  const handleCancel = useCallback(() => {
    setDialogOpen(false)
  }, [])

  const handleDialogClose = useCallback(() => {
    if (!isLoading) {
      setDialogOpen(false)
    }
  }, [isLoading])

  if (selectedCount === 0) return null

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: 1,
          zIndex: 1000,
        }}
        role="toolbar"
        aria-label="Ações em massa"
      >
        <Fab
          color="error"
          onClick={handleDeleteClick}
          sx={{ mb: isMobile ? 1 : 0 }}
          aria-label={`Excluir ${selectedCount} produtos selecionados`}
          disabled={isLoading}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : <Delete />}
        </Fab>

        <Fab color="default" onClick={onCancel} size="small" aria-label="Cancelar seleção" disabled={isLoading}>
          <Close />
        </Fab>
      </Box>

      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
        aria-labelledby="bulk-action-dialog-title"
        disableEscapeKeyDown={isLoading}
      >
        <DialogTitle id="bulk-action-dialog-title">Confirmar exclusão em massa</DialogTitle>

        <DialogContent>
          <Typography gutterBottom>Você está prestes a excluir {selectedCount} produto(s):</Typography>

          <List sx={{ maxHeight: 300, overflow: "auto" }}>
            {selectedShoes.map((shoe, index) => (
              <Box key={shoe.id}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar src={shoe.imageUrl} alt="" sx={{ width: 48, height: 48 }} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={shoe.name}
                    secondary={`R$ ${Number.parseFloat(shoe.salePrice).toFixed(2)} - ID: ${shoe.id}`}
                  />
                </ListItem>
                {index < selectedShoes.length - 1 && <Divider />}
              </Box>
            ))}
          </List>

          <Box
            sx={{
              mt: 2,
              p: 2,
              bgcolor: "error.light",
              borderRadius: 1,
              border: 1,
              borderColor: "error.main",
            }}
          >
            <Typography variant="body2" color="error.dark">
              <strong>Atenção:</strong> Esta ação não pode ser desfeita. Os produtos serão removidos permanentemente.
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCancel} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            onClick={handleConfirm}
            color="error"
            variant="contained"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={16} /> : <Delete />}
          >
            {isLoading ? "Excluindo..." : `Excluir ${selectedCount} produto(s)`}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
})

BulkActions.displayName = "BulkActions"

export default BulkActions
