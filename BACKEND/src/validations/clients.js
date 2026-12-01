const yup = require("yup");

const reqText = (reqMsg, maxLen, maxMsg) =>
  yup.string().required(reqMsg).max(maxLen, maxMsg);

const clienteSchema = yup.object().shape({
  nombre: reqText("El nombre es requerido", 255, "El nombre no puede exceder 255 caracteres")
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  correo: reqText("El correo es requerido", 255, "El correo no puede exceder 255 caracteres")
    .email("El correo debe tener un formato válido"),
  telefono: reqText("El teléfono es requerido", 50, "El teléfono no puede exceder 50 caracteres"),
  es_empresa: yup.boolean().default(false),
  rut: reqText("El RUT es requerido", 20, "El RUT no puede exceder 20 caracteres"),
  nombre_fantasia: reqText("El nombre de fantasía es requerido", 255, "El nombre de fantasía no puede exceder 255 caracteres"),
  giro_actividad_economica: reqText("El giro o actividad económica es requerido", 255, "El giro no puede exceder 255 caracteres"),
  nombre_representante: reqText("El nombre del representante es requerido", 255, "El nombre del representante no puede exceder 255 caracteres"),
  cargo_representante: reqText("El cargo del representante es requerido", 100, "El cargo no puede exceder 100 caracteres"),
  correo_representante: reqText("El correo del representante es requerido", 255, "El correo no puede exceder 255 caracteres")
    .email("El correo del representante debe tener un formato válido"),
  telefono_representante: reqText("El teléfono del representante es requerido", 50, "El teléfono del representante no puede exceder 50 caracteres"),
  relacion_representante: reqText("La relación del representante es requerida", 100, "La relación no puede exceder 100 caracteres"),
  direccion_calle: reqText("La calle es requerida", 255, "La calle no puede exceder 255 caracteres"),
  direccion_numero: reqText("El número es requerido", 20, "El número no puede exceder 20 caracteres"),
  direccion_ciudad: reqText("La ciudad es requerida", 100, "La ciudad no puede exceder 100 caracteres"),
  direccion_region: reqText("La región es requerida", 100, "La región no puede exceder 100 caracteres"),
  sitio_web: reqText("El sitio web es requerido", 255, "El sitio web no puede exceder 255 caracteres")
    .url("El sitio web debe ser una URL válida"),
  telefono_corporativo: reqText("El teléfono corporativo es requerido", 50, "El teléfono corporativo no puede exceder 50 caracteres"),
  nombre_banco: reqText("El nombre del banco es requerido", 100, "El nombre del banco no puede exceder 100 caracteres"),
  numero_cuenta: reqText("El número de cuenta es requerido", 50, "El número de cuenta no puede exceder 50 caracteres"),
  titular_cuenta: reqText("El titular de la cuenta es requerido", 255, "El titular no puede exceder 255 caracteres"),
  metodo_pago: yup
    .string()
    .required("El método de pago es requerido")
    .oneOf(["transferencia", "cheque", "efectivo", "tarjeta", "otro"], "Método de pago inválido"),
  dia_pago: reqText("El día de pago es requerido", 10, "El día de pago no puede exceder 10 caracteres"),
  moneda: yup
    .string()
    .required("La moneda es requerida")
    .oneOf(["CLP", "USD", "EUR"], "Moneda inválida"),
});

module.exports = {
  clienteSchema,
};
