import { Box, IconButton, Stack, Typography } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import WarningIcon from "@mui/icons-material/Warning";

/**
 * Muestra el enlace compartido con botón para copiar y advertencia de contraseña.
 */
export default function ShareUrlBox({ shareUrl, onCopy }) {
  return (
    <>
      <Box
        sx={{
          p: 2,
          bgcolor: "grey.100",
          borderRadius: 1,
          border: "1px solid",
          borderColor: "grey.300",
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          sx={{ mb: 1 }}
        >
          Enlace compartido:
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography
            variant="body2"
            sx={{
              flex: 1,
              wordBreak: "break-all",
              fontFamily: "monospace",
              fontSize: "0.875rem",
            }}
          >
            {shareUrl}
          </Typography>
          <IconButton size="small" onClick={onCopy} color="primary">
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Box>
      <Box className="bg-orange-100 p-5 rounded-md">
        <Typography variant="body2" className="text-orange-800">
          <WarningIcon className="text-orange-800" /> Recuerda compartir la
          contraseña junto con el enlace. Sin la contraseña, no se podrá acceder
          al contrato.
        </Typography>
      </Box>
    </>
  );
}
