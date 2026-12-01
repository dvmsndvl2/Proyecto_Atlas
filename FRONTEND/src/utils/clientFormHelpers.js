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
