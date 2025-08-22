import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  Box,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useCarsStore } from "@/stores/useCarsStore";
import type { Car } from "@/api/types/cars";

interface DeleteCarModalProps {
  open: boolean;
  onClose: () => void;
  car: Car | null;
}

export const DeleteCarModal = ({ open, onClose, car }: DeleteCarModalProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string>("");

  const { deleteById } = useCarsStore();

  const handleDelete = async () => {
    if (!car) return;

    setIsDeleting(true);
    setError("");

    try {
      await deleteById(car.id);
      onClose();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Error al eliminar el car"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) {
      setError("");
      onClose();
    }
  };

  if (!car) {
    return null;
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Confirmar Eliminación</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mt: 1 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            ¿Estás seguro de que quieres eliminar el siguiente car?
          </Typography>

          <Box
            sx={{
              bgcolor: "grey.50",
              p: 2,
              borderRadius: 1,
              border: "1px solid",
              borderColor: "grey.200",
            }}
          >
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Detalles del car:
            </Typography>
            <Typography variant="body2">
              <strong>Marca:</strong> {car.brand}
            </Typography>
            <Typography variant="body2">
              <strong>Modelo:</strong> {car.model}
            </Typography>
            <Typography variant="body2">
              <strong>Año:</strong> {car.year}
            </Typography>
            <Typography variant="body2">
              <strong>Placa:</strong> {car.licensePlate}
            </Typography>
            <Typography variant="body2">
              <strong>Color:</strong> {car.color}
            </Typography>
          </Box>

          <Typography variant="body2" color="error" sx={{ mt: 2 }}>
            <strong>⚠️ Esta acción no se puede deshacer.</strong>
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions
        sx={{
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 1, sm: 1 },
          "& .MuiButton-root": {
            width: { xs: "100%", sm: "auto" },
          },
        }}
      >
        <Button onClick={handleClose} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={isDeleting}
        >
          {isDeleting ? "Eliminando..." : "Eliminar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
