import {
  Stack,
  TextField,
  Typography,
  Divider,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Autocomplete,
} from "@mui/material";
import {
  cargosRepresentante,
  regionesDeChile,
  bancosChile,
  giros,
} from "../../lib/utils";
import { handleDiaPagoChange } from "../../utils/clientFormHelpers";

function FormikTextField({
  formik,
  name,
  label,
  id,
  testId,
  type = "text",
  sx = { flex: 1, minWidth: 200 },
  fullWidth = true,
}) {
  return (
    <TextField
      id={id}
      label={label}
      name={name}
      type={type}
      value={formik.values[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={formik.touched[name] && Boolean(formik.errors[name])}
      helperText={formik.touched[name] && formik.errors[name]}
      inputProps={testId ? { "data-testid": testId } : undefined}
      sx={sx}
      variant="outlined"
      fullWidth={fullWidth}
      required
    />
  );
}

function FormikAutocomplete({
  formik,
  name,
  label,
  id,
  options,
  testId,
}) {
  return (
    <Autocomplete
      id={id}
      options={options}
      value={formik.values[name] || null}
      onChange={(_event, newValue) => {
        void formik.setFieldValue(name, newValue || "");
      }}
      onBlur={formik.handleBlur}
      sx={{ flex: 1, minWidth: 200 }}
      renderInput={(params) => (
        <TextField
          {...params}
          name={name}
          label={label}
          error={formik.touched[name] && Boolean(formik.errors[name])}
          helperText={formik.touched[name] && formik.errors[name]}
          inputProps={
            testId
              ? { ...params.inputProps, "data-testid": testId }
              : params.inputProps
          }
          required
        />
      )}
    />
  );
}

/**
 * Campos compartidos de creación/edición de clientes (secciones 1 a 4).
 */
export default function ClienteFormFields({
  formik,
  idSuffix = "form",
  includeTestIds = false,
}) {
  const tid = (id) => (includeTestIds ? id : undefined);

  return (
    <>
      <Stack spacing={2}>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="nombre"
            label="Nombre completo"
            id={`nombre-cliente-${idSuffix}`}
            testId={tid("input-cliente-nombre")}
          />
          <FormikTextField
            formik={formik}
            name="nombre_fantasia"
            label="Nombre de fantasía"
            id={`nombre-fantasia-cliente-${idSuffix}`}
            testId={tid("input-cliente-nombre-fantasia")}
          />
        </Stack>
        <FormikAutocomplete
          formik={formik}
          name="giro_actividad_economica"
          label="Giro o actividad económica"
          id={`giro-cliente-${idSuffix}`}
          options={giros}
          testId={tid("autocomplete-cliente-giro")}
        />
      </Stack>

      <Divider />

      {/* 2. Información del representante del cliente */}
      <Stack spacing={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
          2. Información del representante del cliente
        </Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="nombre_representante"
            label="Nombre del representante"
            id={`nombre-representante-cliente-${idSuffix}`}
            testId={tid("input-cliente-nombre-representante")}
          />
          <FormikAutocomplete
            formik={formik}
            name="cargo_representante"
            label="Cargo del representante"
            id={`cargo-representante-cliente-${idSuffix}`}
            options={cargosRepresentante}
            testId={tid("autocomplete-cliente-cargo-representante")}
          />
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="correo_representante"
            label="Correo del representante"
            id={`correo-representante-cliente-${idSuffix}`}
            type="email"
            testId={tid("input-cliente-correo-representante")}
          />
          <FormikTextField
            formik={formik}
            name="telefono_representante"
            label="Teléfono del representante"
            id={`telefono-representante-cliente-${idSuffix}`}
            testId={tid("input-cliente-telefono-representante")}
          />
        </Stack>
        <FormikTextField
          formik={formik}
          name="relacion_representante"
          label="Relación"
          id={`relacion-representante-cliente-${idSuffix}`}
          testId={tid("input-cliente-relacion-representante")}
          sx={undefined}
        />
      </Stack>

      <Divider />

      {/* 3. Información de contacto */}
      <Stack spacing={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
          3. Información de contacto
        </Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="direccion_calle"
            label="Calle"
            id={`direccion-calle-cliente-${idSuffix}`}
            testId={tid("input-cliente-direccion-calle")}
          />
          <FormikTextField
            formik={formik}
            name="direccion_numero"
            label="Número"
            id={`direccion-numero-cliente-${idSuffix}`}
            testId={tid("input-cliente-direccion-numero")}
            sx={{ minWidth: 120 }}
            fullWidth={false}
          />
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="direccion_ciudad"
            label="Ciudad"
            id={`direccion-ciudad-cliente-${idSuffix}`}
            testId={tid("input-cliente-direccion-ciudad")}
          />
          <FormikAutocomplete
            formik={formik}
            name="direccion_region"
            label="Región"
            id={`direccion-region-cliente-${idSuffix}`}
            options={regionesDeChile}
            testId={tid("autocomplete-cliente-direccion-region")}
          />
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="sitio_web"
            label="Sitio web"
            id={`sitio-web-cliente-${idSuffix}`}
            type="url"
            testId={tid("input-cliente-sitio-web")}
          />
          <FormikTextField
            formik={formik}
            name="telefono_corporativo"
            label="Teléfono corporativo"
            id={`telefono-corporativo-cliente-${idSuffix}`}
            testId={tid("input-cliente-telefono-corporativo")}
          />
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikTextField
            formik={formik}
            name="correo"
            label="Correo"
            id={`correo-cliente-${idSuffix}`}
            type="email"
            testId={tid("input-cliente-correo")}
          />
          <FormikTextField
            formik={formik}
            name="telefono"
            label="Teléfono"
            id={`telefono-cliente-${idSuffix}`}
            testId={tid("input-cliente-telefono")}
          />
        </Stack>
      </Stack>

      <Divider />

      {/* 4. Información financiera */}
      <Stack spacing={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
          4. Información financiera
        </Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormControl sx={{ flex: 1, minWidth: 200 }}>
            <InputLabel>Método de pago</InputLabel>
            <Select
              value={formik.values.metodo_pago || ""}
              label="Método de pago"
              inputProps={
                includeTestIds
                  ? { "data-testid": "select-cliente-metodo-pago" }
                  : undefined
              }
              onChange={(e) => {
                void formik.setFieldValue("metodo_pago", e.target.value);
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.metodo_pago && Boolean(formik.errors.metodo_pago)
              }
            >
              <MenuItem value="">Seleccionar</MenuItem>
              <MenuItem value="transferencia">Transferencia</MenuItem>
              <MenuItem value="cheque">Cheque</MenuItem>
              <MenuItem value="efectivo">Efectivo</MenuItem>
              <MenuItem value="tarjeta">Tarjeta</MenuItem>
              <MenuItem value="otro">Otro</MenuItem>
            </Select>
          </FormControl>
          <TextField
            id={`dia-pago-cliente-${idSuffix}`}
            label="Día de pago"
            name="dia_pago"
            type="number"
            inputProps={
              includeTestIds
                ? { min: 1, max: 31, "data-testid": "input-cliente-dia-pago" }
                : { min: 1, max: 31 }
            }
            value={formik.values.dia_pago}
            onChange={(e) => handleDiaPagoChange(e, formik.handleChange)}
            onBlur={formik.handleBlur}
            error={formik.touched.dia_pago && Boolean(formik.errors.dia_pago)}
            helperText={formik.touched.dia_pago && formik.errors.dia_pago}
            sx={{ minWidth: 150 }}
            variant="outlined"
            required
          />
          <FormControl sx={{ flex: 1, minWidth: 150 }}>
            <InputLabel>Moneda</InputLabel>
            <Select
              value={formik.values.moneda || ""}
              label="Moneda"
              inputProps={
                includeTestIds
                  ? { "data-testid": "select-cliente-moneda" }
                  : undefined
              }
              onChange={(e) => {
                void formik.setFieldValue("moneda", e.target.value);
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.moneda && Boolean(formik.errors.moneda)}
            >
              <MenuItem value="">Seleccionar</MenuItem>
              <MenuItem value="CLP">CLP (Peso Chileno)</MenuItem>
              <MenuItem value="USD">USD (Dólar)</MenuItem>
              <MenuItem value="EUR">EUR (Euro)</MenuItem>
            </Select>
          </FormControl>
        </Stack>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <FormikAutocomplete
            formik={formik}
            name="nombre_banco"
            label="Nombre del banco"
            id={`nombre-banco-cliente-${idSuffix}`}
            options={bancosChile}
            testId={tid("autocomplete-cliente-nombre-banco")}
          />
          <FormikTextField
            formik={formik}
            name="numero_cuenta"
            label="Nº de cuenta bancaria"
            id={`numero-cuenta-cliente-${idSuffix}`}
            testId={tid("input-cliente-numero-cuenta")}
          />
        </Stack>
        <FormikTextField
          formik={formik}
          name="titular_cuenta"
          label="Titular de la cuenta"
          id={`titular-cuenta-cliente-${idSuffix}`}
          testId={tid("input-cliente-titular-cuenta")}
          sx={undefined}
        />
      </Stack>
    </>
  );
}
