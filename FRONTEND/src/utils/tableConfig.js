import { MRT_Localization_ES } from "material-react-table/locales/es";

const TABLE_FONT_FAMILY = '"Poppins", "Arial", sans-serif';

/**
 * Configuración compartida para tablas MaterialReactTable del sistema.
 */
export const COMMON_TABLE_PROPS = {
  enableColumnResizing: false,
  enablePagination: true,
  enableBottomToolbar: true,
  enableTopToolbar: false,
  enableDensityToggle: false,
  enableFullScreenToggle: false,
  enableGlobalFilter: false,
  enableColumnFilters: false,
  enableHiding: false,
  layoutMode: "grid",
  initialState: {
    pagination: {
      pageSize: 10,
      pageIndex: 0,
    },
    density: "comfortable",
  },
  localization: MRT_Localization_ES,
  muiTablePaperProps: {
    sx: {
      width: "100%",
      maxWidth: "100%",
      boxShadow: "none",
      overflow: "hidden",
      fontFamily: TABLE_FONT_FAMILY,
      backgroundColor: "#ffffff",
    },
  },
  muiTableProps: {
    sx: {
      width: "100%",
      minWidth: "100%",
      tableLayout: "auto",
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableContainerProps: {
    sx: {
      maxHeight: "600px",
      width: "100%",
      overflowX: "auto",
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableHeadCellProps: {
    sx: {
      backgroundColor: "#CBE3E4",
      fontWeight: 600,
      fontSize: "1rem",
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableHeadProps: {
    sx: {
      width: "100%",
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableBodyCellProps: {
    sx: {
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableBodyProps: {
    sx: {
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
  muiTableBodyRowProps: {
    sx: {
      "&:nth-of-type(even)": {
        backgroundColor: "rgba(0, 0, 0, 0.02)",
      },
      "&:hover": {
        backgroundColor: "rgba(27, 117, 118, 0.08)",
      },
      transition: "background-color 0.2s ease",
      fontFamily: TABLE_FONT_FAMILY,
    },
  },
};
