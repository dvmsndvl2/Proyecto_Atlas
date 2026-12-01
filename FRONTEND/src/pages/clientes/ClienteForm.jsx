import { useState, useEffect } from "react";
import { CLIENT_INITIAL_VALUES } from "../../utils/clientFormHelpers";
import ClienteFormFields from "../../components/clientes/ClienteFormFields";
import {
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import BusinessIcon from "@mui/icons-material/Business";
import { api } from "../../lib/api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useFormik } from "formik";
import { clienteSchema } from "../../validations/clients";
import { formatRut, RutFormat } from "@fdograph/rut-utilities";
import { formatRut, RutFormat } from "@fdograph/rut-utilities";

export default function ClienteForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const formik = useFormik({
    initialValues: { ...CLIENT_INITIAL_VALUES },
    validationSchema: clienteSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      console.log(values);
      setLoading(true);
      try {
        if (isEdit) {
          await api.put(`/clientes/${id}`, values);
          toast.success("Cliente actualizado");
        } else {
          await api.post("/clientes", values);
          toast.success("Cliente creado");
        }
        navigate("/clientes");
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (!isEdit) return;
    void (async () => {
      try {
        const { data } = await api.get(`/clientes/${id}`);
        const formData = {
          // InformaciÃ³n del cliente
          es_empresa: data.es_empresa || false,
          rut: data.rut ? formatRut(data.rut, RutFormat.DOTS_DASH) : "",
          nombre: data.nombre || "",
          nombre_fantasia: data.nombre_fantasia || "",
          giro_actividad_economica: data.giro_actividad_economica || "",
          // InformaciÃ³n del representante
          nombre_representante: data.nombre_representante || "",
          cargo_representante: data.cargo_representante || "",
          correo_representante: data.correo_representante || "",
          telefono_representante: data.telefono_representante || "",
          relacion_representante: data.relacion_representante || "",
          // InformaciÃ³n de contacto
          direccion_calle: data.direccion_calle || "",
          direccion_numero: data.direccion_numero || "",
          direccion_ciudad: data.direccion_ciudad || "",
          direccion_region: data.direccion_region || "",
          sitio_web: data.sitio_web || "",
          telefono_corporativo: data.telefono_corporativo || "",
          correo: data.correo || "",
          telefono: data.telefono || "",
          direccion: data.direccion || "",
          // InformaciÃ³n financiera
          metodo_pago: data.metodo_pago || "",
          dia_pago: data.dia_pago || "",
          moneda: data.moneda || "",
          nombre_banco: data.nombre_banco || "",
          numero_cuenta: data.numero_cuenta || "",
          titular_cuenta: data.titular_cuenta || "",
        };
        formik.setValues(formData);
      } catch {
        toast.error("Error al cargar cliente");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit]);  

  return (
    <Stack spacing={3}>
      {isEdit && (
        <div className="flex flex-row gap-4">
          <BusinessIcon className="text-primary" sx={{ fontSize: 40 }} />
          <div className="flex flex-col pt-1">
            <Typography variant="h5" color="primary">
              Editar Cliente
            </Typography>
            <Typography variant="body" className="!pt-1 !mt-0 text-gray-800">
              Actualiza la informaciÃ³n del cliente en el sistema. Puedes
              modificar todos los datos del cliente segÃºn tus permisos.
            </Typography>
          </div>
        </div>
      )}

      <Card sx={{ boxShadow: "0 2px 0px rgba(0,0,0,0.1)" }}>
        <CardContent className="!p-6">
          <div className="py-2">
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {isEdit ? "Editar cliente" : "Crear nuevo cliente"}
            </Typography>
            <Typography variant="body" color="text.secondary">
              {isEdit
                ? "Actualiza los datos del cliente en el sistema."
                : "Ingresa los datos del nuevo cliente para crearlo en el sistema."}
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
                    inputProps={{ "data-testid": "select-cliente-tipo" }}
                    onChange={(e) =>
                      formik.setFieldValue("es_empresa", e.target.value === "empresa")
                    }
                  >
                    <MenuItem value="persona">Persona</MenuItem>
                    <MenuItem value="empresa">Empresa</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  id="rut-cliente-form"
                  label="RUT"
                  name="rut"
                  value={formik.values.rut}
                  onChange={(e) => {
                    const rawValue = e.target.value.replace(/[^0-9kK-]/g, "");
                    const formatted = formatRut(rawValue, RutFormat.DOTS_DASH);
                    formik.setFieldValue("rut", formatted);
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.rut && Boolean(formik.errors.rut)}
                  helperText={formik.touched.rut && formik.errors.rut}
                  inputProps={{ "data-testid": "input-cliente-rut" }}
                  sx={{ flex: 1, minWidth: 200 }}
                  variant="outlined"
                  required
                />
              </Stack>
            </Stack>
            <ClienteFormFields formik={formik} idSuffix="form" includeTestIds />
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button
                id="cancelar-cliente-form"
                variant="outlined"
                data-testid="button-cliente-cancelar"
                onClick={() => navigate("/clientes")}
                sx={{
                  minWidth: 120,
                  borderColor: "divider",
                  "&:hover": {
                    borderColor: "primary.main",
                    backgroundColor: "rgba(25, 118, 210, 0.04)",
                  },
                }}
              >
                Cancelar
              </Button>
              <Button
                id="crear-cliente-form"
                variant="contained"
                data-testid="button-cliente-guardar"
                onClick={formik.handleSubmit}
                disabled={loading || formik.isSubmitting}
                startIcon={isEdit ? <EditIcon /> : <PersonAddIcon />}
                sx={{
                  minWidth: 150,
                  backgroundColor: "#1B7576",
                  "&:hover": {
                    backgroundColor: "#155a5b",
                  },
                }}
              >
                {isEdit ? "Actualizar Cliente" : "Crear Cliente"}
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
