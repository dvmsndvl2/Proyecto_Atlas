import DescriptionIcon from "@mui/icons-material/Description";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";
import TabbedEntityPage from "../../components/TabbedEntityPage";
import ContratosTabList from "./ContratosTabList";
import ContratosTabCreate from "./ContratosTabCreate";

export default function ContratosList() {
  return (
    <TabbedEntityPage
      endpoint="/contratos"
      deleteSuccessMessage="Contrato eliminado"
      errorLogPrefix="Error al cargar contratos:"
      showLoadingScreen
      loadingLabel="Cargando contratos..."
      icon={<DescriptionIcon className="text-primary" sx={{ fontSize: 40 }} />}
      title="Gestión de Contratos"
      description="Administra todos los contratos de tus clientes. Puedes crear, editar y visualizar contratos según tus permisos."
      listTabLabel="Listar Contratos"
      listTabIcon={<ListIcon />}
      createTabLabel="Crear Contrato"
      createTabIcon={<AddIcon />}
      TabListComponent={ContratosTabList}
      TabCreateComponent={ContratosTabCreate}
    />
  );
}
