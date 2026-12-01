import { api } from "../lib/api";
import { toast } from "sonner";

/**
 * Genera o actualiza el enlace compartido de un contrato.
 */
export async function shareContract({
  id,
  role,
  sharePassword,
  setLoading,
  setShareUrl,
  setShareInfo,
}) {
  if (role !== "administrador") {
    toast.error("No tienes permisos para compartir contratos");
    return;
  }
  if (!sharePassword || sharePassword.length < 4) {
    toast.error("La contraseña debe tener al menos 4 caracteres");
    return;
  }
  try {
    setLoading(true);
    const { data } = await api.post(`/contratos/${id}/share`, {
      password: sharePassword,
    });
    setShareUrl(data.shareUrl);
    setShareInfo({ shareEnabled: true, shareUrl: data.shareUrl });
    toast.success("Enlace compartido generado exitosamente");
  } catch (error) {
    toast.error(
      error.response?.data?.glosa || "Error al generar enlace compartido"
    );
  } finally {
    setLoading(false);
  }
}

/**
 * Desactiva el enlace compartido de un contrato previa confirmación.
 */
export async function disableContractShare({
  id,
  role,
  setLoading,
  setShareUrl,
  setShareInfo,
}) {
  if (role !== "administrador") {
    toast.error("No tienes permisos para desactivar enlaces compartidos");
    return;
  }
  if (!window.confirm("¿Estás seguro de desactivar el enlace compartido?")) {
    return;
  }
  try {
    setLoading(true);
    await api.delete(`/contratos/${id}/share`);
    setShareUrl("");
    setShareInfo({ shareEnabled: false, shareUrl: null });
    toast.success("Enlace compartido desactivado");
  } catch {
    toast.error("Error al desactivar enlace compartido");
  } finally {
    setLoading(false);
  }
}

/**
 * Copia el enlace compartido al portapapeles.
 */
export function copyShareLink(shareUrl) {
  void navigator.clipboard.writeText(shareUrl);
  toast.success("Enlace copiado al portapapeles");
}

/**
 * Lee un archivo local como DataURL para previsualizarlo en el modal PDF.
 */
export function readFileAsPreview(
  file,
  { setPreviewUrl, setPreviewFileName, setPreviewOpen }
) {
  try {
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target.result);
      setPreviewFileName(file.name);
      setPreviewOpen(true);
    };
    reader.onerror = () => {
      toast.error("Error al leer el archivo");
    };
    reader.readAsDataURL(file);
  } catch {
    toast.error("Error al previsualizar el archivo");
  }
}
