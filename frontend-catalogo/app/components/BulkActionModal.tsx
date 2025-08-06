"use client"

import { memo } from "react"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import type { MelissaShoe } from "../types/shoe"

interface BulkActionModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  actionType: "delete" | "edit"
  selectedItems: MelissaShoe[]
}

const BulkActionModal = memo<BulkActionModalProps>(({ isOpen, onClose, onConfirm, actionType, selectedItems }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  if (!isOpen) return null

  const isDelete = actionType === "delete"
  const actionText = isDelete ? "excluir" : "editar"

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: { xs: 0, sm: 2 },
        },
      }}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <span>{isDelete ? "🗑️" : "✏️"}</span>
        Confirmar ação em massa
      </DialogTitle>

      <DialogContent>
        <Typography gutterBottom>
          Você está prestes a <strong>{actionText}</strong> {selectedItems.length} item(s) selecionado(s):
        </Typography>

        <Box
          sx={{
            maxHeight: 300,
            overflowY: "auto",
            border: 1,
            borderColor: "grey.300",
            borderRadius: 1,
            mt: 2,
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: 2,
              p: 2,
            }}
          >
            {selectedItems.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 1.5,
                  bgcolor: "grey.50",
                  borderRadius: 1,
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: "grey.200",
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
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.875rem" }} noWrap>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    R$ {parseFloat(item.salePrice).toFixed(2)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    ID: {item.id}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            mt: 3,
            p: 2,
            bgcolor: isDelete ? "error.light" : "info.light",
            borderRadius: 1,
            border: 1,
            borderColor: isDelete ? "error.main" : "info.main",
          }}
        >
          <Typography variant="body2" color={isDelete ? "error.dark" : "info.dark"}>
            <strong>{isDelete ? "Atenção:" : "Informação:"}</strong>{" "}
            {isDelete
              ? "Esta ação não pode ser desfeita. Os itens serão removidos permanentemente."
              : 'Todos os itens selecionados terão "(Editado)" adicionado ao nome.'}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" fullWidth={isMobile}>
          Cancelar
        </Button>
        <Button onClick={onConfirm} variant="contained" color={isDelete ? "error" : "primary"} fullWidth={isMobile}>
          {isDelete ? `Excluir ${selectedItems.length} item(s)` : `Editar ${selectedItems.length} item(s)`}
        </Button>
      </DialogActions>
    </Dialog>
  )
})

BulkActionModal.displayName = "BulkActionModal"

export default BulkActionModal
