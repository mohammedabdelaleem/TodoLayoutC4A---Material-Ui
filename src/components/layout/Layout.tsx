import { Outlet } from "react-router";
import Appbar from "../../MUI-components/Appbar";
import MyDrawer from "../../MUI-components/MyDrawer";
import { Box } from "@mui/material";

import "../../style.css";
const drawerWidth = 240;

export default function Layout() {
  return (
    <div>
      <Appbar drawerWidth={drawerWidth} />

      <MyDrawer drawerWidth={drawerWidth} />

      <Box component='main'
       sx={{
            width: `calc(100% - ${drawerWidth}px)`,
            // height:'92vh',
            ml: `${drawerWidth}px`,
            mt:'10px',
            display:'flex',
            justifyContent:'center',
          }}
     >
        <Outlet />
      </Box>
    </div>
  );
}
