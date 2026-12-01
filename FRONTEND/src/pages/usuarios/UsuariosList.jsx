import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PeopleIcon from "@mui/icons-material/People";
import TabbedEntityPage from "../../components/TabbedEntityPage";
import UsuariosTabList from "./UsuariosTabList";
import UsuariosTabCreate from "./UsuariosTabCreate";

export default function UsuariosList() {
  return (
    <TabbedEntityPage
      endpoint="/empresa-usuarios"
      deleteEndpoint="/usuarios"
      deleteSuccessMessage="Usuario eliminado"
      errorLogPrefix="Error al cargar usuarios:"
      icon={<PeopleIcon className="text-primary" sx={{ fontSize: 40 }} />}
      title="Gestión de Usuarios"
      description="Administra los usuarios del sistema. Puedes crear, editar y eliminar usuarios según tus permisos."
      listTabLabel="Listar Usuarios"
      listTabIcon={<PeopleIcon />}
      createTabLabel="Crear Usuario"
      createTabIcon={<PersonAddIcon />}
      restrictCreateToAdmin
      TabListComponent={UsuariosTabList}
      TabCreateComponent={UsuariosTabCreate}
    />
  );
}
