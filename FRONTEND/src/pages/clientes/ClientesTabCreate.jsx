import { useState } from "react";
import { CLIENT_INITIAL_VALUES } from "../../utils/clientFormHelpers";
import ClienteFormFields from "../../components/clientes/ClienteFormFields";
import {
  Button,
  CardContent,
  Stack,
  TextField,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Divider,
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { api } from "../../lib/api";
import { toast } from "sonner";
import { useAuth } from "../../hooks/useAuth";
import { useFormik } from "formik";
import { clienteSchema } from "../../validations/clients";
import { formatRut, RutFormat } from "@fdograph/rut-utilities";

export default function ClientesTabCreate({ onSuccess, onLoad }) {
  const { role } = useAuth();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: { ...CLIENT_INITIAL_VALUES },
    validationSchema: clienteSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await api.post("/clientes", values);
        toast.success("Cliente creado");
        formik.resetForm();
        onLoad();
        onSuccess(); // Cambiar a la pestaÃ±a de listar despuÃ©s de crear
      } catch {
        // El error ya se maneja en el interceptor
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <CardContent className="!p-6">
      <div className="py-2">
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Crear nuevo cliente
        </Typography>
        <Typography variant="body" color="text.secondary">
          Ingresa los datos del nuevo cliente para crearlo en el sistema.
        </Typography>
      </div>
      <Divider sx={{ mb: 3, mt: 2 }} />
      <Stack spacing={4}>
        {/* 1. InformaciÃ³n del cliente */}
        <Stack spacing={2}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
            1. InformaciÃ³n del cliente
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Tipo de cliente</InputLabel>
              <Select
                value={formik.values.es_empresa ? "empresa" : "persona"}
                label="Tipo de cliente"
                onChange={(e) =>
                  formik.setFieldValue("es_empresa", e.target.value === "empresa")
                }
              >
                <MenuItem value="persona">Persona</MenuItem>
                <MenuItem value="empresa">Empresa</MenuItem>
              </Select>
            </FormControl>
            <TextField
              id="rut-cliente-create"
              label="RUT"
              name="rut"
              value={formik.values.rut}
              onChange={formik.handleChange}
              onBlur={(e) => {
                const formatted = formatRut(e.target.value, RutFormat.DOTS_DASH);
                formik.setFieldValue("rut", formatted);
                formik.handleBlur(e);
              }}
              error={formik.touched.rut && Boolean(formik.errors.rut)}
              helperText={formik.touched.rut && formik.errors.rut}
              sx={{ flex: 1, minWidth: 200 }}
              variant="outlined"
              required
            />
          </Stack>
        </Stack>
        <ClienteFormFields formik={formik} idSuffix="create" />
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button
            id="crear-cliente-create"
            variant="contained"
            onClick={formik.handleSubmit}
            disabled={loading || formik.isSubmitting}
            startIcon={<PersonAddIcon />}
            sx={{
              minWidth: 150,
              backgroundColor: "#1B7576",
              "&:hover": {
                backgroundColor: "#155a5b",
              },
            }}
          >
            Crear Cliente
          </Button>
        </Stack>
      </Stack>
    </CardContent>
  );
}

