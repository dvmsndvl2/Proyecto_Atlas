import { useEffect, useState, useCallback } from "react";
import { api } from "../lib/api";
import { toast } from "sonner";
import {
  Card,
  Box,
  Typography,
  Tabs,
  Tab,
  Stack,
  CircularProgress,
} from "@mui/material";
import { useAuth } from "../hooks/useAuth";

/**
 * Contenedor reutilizable de listado y creación por pestañas para entidades.
 */
export default function TabbedEntityPage({
  endpoint,
  deleteEndpoint = endpoint,
  deleteSuccessMessage,
  errorLogPrefix,
  showLoadingScreen = false,
  loadingLabel = "Cargando...",
  icon,
  title,
  description,
  listTabLabel,
  listTabIcon,
  createTabLabel,
  createTabIcon,
  restrictCreateToAdmin = false,
  TabListComponent,
  TabCreateComponent,
}) {
  const [items, setItems] = useState([]);
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const { role } = useAuth();

  const canCreate = !restrictCreateToAdmin || role === "administrador";

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get(endpoint);
      setItems(data || []);
    } catch (error) {
      console.error(errorLogPrefix, error);
    } finally {
      setLoading(false);
    }
  }, [endpoint, errorLogPrefix]);

  useEffect(() => {
    void load();
  }, [load]);

  const onDelete = useCallback(
    async (id) => {
      if (role !== "administrador") return;
      await api.delete(`${deleteEndpoint}/${id}`);
      toast.success(deleteSuccessMessage);
      await load();
    },
    [role, deleteEndpoint, deleteSuccessMessage, load]
  );

  if (showLoadingScreen && loading && items.length === 0) {
    return (
      <Stack
        spacing={3}
        alignItems="center"
        justifyContent="center"
        sx={{ minHeight: "400px" }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          {loadingLabel}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Por favor espera, esto puede tomar unos segundos
        </Typography>
      </Stack>
    );
  }

  return (
    <Stack spacing={3} maxWidth="100%">
      <div className="flex flex-row gap-4">
        {icon}
        <div className="flex flex-col pt-1">
          <Typography variant="h5" color="primary">
            {title}
          </Typography>
          <Typography variant="body" className="!pt-1 !mt-0 text-gray-800">
            {description}
          </Typography>
        </div>
      </div>

      <Card sx={{ boxShadow: "0 2px 0px rgba(0,0,0,0.1)" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={tabValue}
            onChange={(_event, newValue) => setTabValue(newValue)}
          >
            <Tab
              label={listTabLabel}
              icon={listTabIcon}
              iconPosition="start"
              className="!min-h-[auto] !h-auto !pt-4"
            />
            {canCreate && (
              <Tab
                label={createTabLabel}
                icon={createTabIcon}
                iconPosition="start"
                className="!min-h-[auto] !h-auto !pt-4"
              />
            )}
          </Tabs>
        </Box>

        {tabValue === 0 && (
          <TabListComponent
            items={items}
            onDelete={onDelete}
            onLoad={load}
            loading={loading}
          />
        )}

        {tabValue === 1 && canCreate && (
          <TabCreateComponent
            onSuccess={() => setTabValue(0)}
            onLoad={load}
          />
        )}
      </Card>
    </Stack>
  );
}
