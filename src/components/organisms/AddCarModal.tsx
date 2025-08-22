import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Box,
} from "@mui/material";
import { useCarsStore } from "@/stores/useCarsStore";

interface AddCarModalProps {
  open: boolean;
  onClose: () => void;
}

interface CarFormData {
  brand: string;
  model: string;
  year: string;
  licensePlate: string;
  color: string;
}

const initialFormData: CarFormData = {
  brand: "",
  model: "",
  year: "",
  licensePlate: "",
  color: "",
};

const validationSchema = Yup.object({
  brand: Yup.string().trim().required("La marca es requerida"),
  model: Yup.string().trim().required("El modelo es requerido"),
  year: Yup.string()
    .required("El año es requerido")
    .test("valid-year", "El año debe ser válido", (value) => {
      if (!value) return false;
      const year = parseInt(value);
      return year >= 1900 && year <= new Date().getFullYear() + 1;
    }),
  licensePlate: Yup.string()
    .trim()
    .required("La placa es requerida")
    .min(3, "La placa debe tener al menos 3 caracteres"),
  color: Yup.string().required("El color es requerido"),
});

const colors = [
  "Rojo",
  "Azul",
  "Verde",
  "Negro",
  "Blanco",
  "Gris",
  "Plateado",
  "Amarillo",
  "Naranja",
  "Morado",
];

const years = Array.from(
  { length: 30 },
  (_, i) => new Date().getFullYear() - i
);

export const AddCarModal = ({ open, onClose }: AddCarModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");

  const { create } = useCarsStore();

  const handleSubmit = async (
    values: CarFormData,
    { resetForm }: { resetForm: () => void }
  ) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      await create({
        brand: values.brand.trim(),
        model: values.model.trim(),
        year: parseInt(values.year),
        licensePlate: values.licensePlate.trim().toUpperCase(),
        color: values.color,
      });

      // Limpiar formulario y cerrar modal
      resetForm();
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Error al crear el car"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setSubmitError("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Agregar Nuevo Car</DialogTitle>
      <DialogContent>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}

        <Formik
          initialValues={initialFormData}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
              >
                <Field
                  as={TextField}
                  fullWidth
                  label="Marca"
                  name="brand"
                  value={values.brand}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.brand && Boolean(errors.brand)}
                  helperText={touched.brand && errors.brand}
                  disabled={isSubmitting}
                />

                <Field
                  as={TextField}
                  fullWidth
                  label="Modelo"
                  name="model"
                  value={values.model}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.model && Boolean(errors.model)}
                  helperText={touched.model && errors.model}
                  disabled={isSubmitting}
                />

                <FormControl
                  fullWidth
                  error={touched.year && Boolean(errors.year)}
                  disabled={isSubmitting}
                >
                  <InputLabel>Año</InputLabel>
                  <Field
                    as={Select}
                    name="year"
                    value={values.year}
                    label="Año"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    {years.map((year) => (
                      <MenuItem key={year} value={year.toString()}>
                        {year}
                      </MenuItem>
                    ))}
                  </Field>
                  {touched.year && errors.year && (
                    <span
                      style={{
                        color: "#d32f2f",
                        fontSize: "0.75rem",
                        marginTop: "3px",
                      }}
                    >
                      {errors.year}
                    </span>
                  )}
                </FormControl>

                <Field
                  as={TextField}
                  fullWidth
                  label="Placa"
                  name="licensePlate"
                  value={values.licensePlate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.licensePlate && Boolean(errors.licensePlate)}
                  helperText={touched.licensePlate && errors.licensePlate}
                  disabled={isSubmitting}
                  inputProps={{ style: { textTransform: "uppercase" } }}
                />

                <FormControl
                  fullWidth
                  error={touched.color && Boolean(errors.color)}
                  disabled={isSubmitting}
                >
                  <InputLabel>Color</InputLabel>
                  <Field
                    as={Select}
                    name="color"
                    value={values.color}
                    label="Color"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    {colors.map((color) => (
                      <MenuItem key={color} value={color}>
                        {color}
                      </MenuItem>
                    ))}
                  </Field>
                  {touched.color && errors.color && (
                    <span
                      style={{
                        color: "#d32f2f",
                        fontSize: "0.75rem",
                        marginTop: "3px",
                      }}
                    >
                      {errors.color}
                    </span>
                  )}
                </FormControl>
              </Box>

              <DialogActions
                sx={{
                  flexDirection: { xs: "column", sm: "row" },
                  gap: { xs: 1, sm: 1 },
                  "& .MuiButton-root": {
                    width: { xs: "100%", sm: "auto" },
                  },
                }}
              >
                <Button onClick={handleClose} disabled={isSubmitting}>
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Guardando..." : "Guardar"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};
