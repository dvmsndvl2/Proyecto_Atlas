export const CLIENT_INITIAL_VALUES = {
  // Información del cliente
  es_empresa: false,
  rut: "",
  nombre: "",
  nombre_fantasia: "",
  giro_actividad_economica: "",
  // Información del representante
  nombre_representante: "",
  cargo_representante: "",
  correo_representante: "",
  telefono_representante: "",
  relacion_representante: "",
  // Información de contacto
  direccion_calle: "",
  direccion_numero: "",
  direccion_ciudad: "",
  direccion_region: "",
  sitio_web: "",
  telefono_corporativo: "",
  correo: "",
  telefono: "",
  direccion: "",
  // Información financiera
  metodo_pago: "",
  dia_pago: "",
  moneda: "",
  nombre_banco: "",
  numero_cuenta: "",
  titular_cuenta: "",
};

/**
 * Valida que el día de pago esté vacío o en el rango 1..31 antes de propagar el cambio.
 */
export function handleDiaPagoChange(e, onChange) {
  const value = e.target.value;
  if (
    value === "" ||
    (Number.parseInt(value, 10) >= 1 && Number.parseInt(value, 10) <= 31)
  ) {
    onChange(e);
  }
}
