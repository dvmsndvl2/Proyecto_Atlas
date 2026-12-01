import BusinessIcon from "@mui/icons-material/Business";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";
import TabbedEntityPage from "../../components/TabbedEntityPage";
import ClientesTabList from "./ClientesTabList";
import ClientesTabCreate from "./ClientesTabCreate";

export default function ClientesList() {
  return (
    <TabbedEntityPage
      endpoint="/clientes"
      deleteSuccessMessage="Cliente eliminado"
      errorLogPrefix="Error al cargar clientes:"
      showLoadingScreen
      loadingLabel="Cargando clientes..."
      icon={<BusinessIcon className="text-primary" sx={{ fontSize: 40 }} />}
      title="Gestión de Clientes"
      description="Administra la información de tus clientes. Puedes crear, editar y eliminar clientes según tus permisos."
      listTabLabel="Listar Clientes"
      listTabIcon={<ListIcon />}
      createTabLabel="Crear Cliente"
      createTabIcon={<AddIcon />}
      TabListComponent={ClientesTabList}
      TabCreateComponent={ClientesTabCreate}
    />
  );
}
