import {
  Toolbar,
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Create,
  Home,
  Logout,
  Settings,
} from "@mui/icons-material";

import Person from "@mui/icons-material/Person";
import { useNavigate } from "react-router";




type Props = {
  drawerWidth: number;
};

export default function MyDrawer({ drawerWidth }: Props) {

    const navigate = useNavigate(); 

    const handleNavigation = (url : string)=> {
        navigate(url ?? "/xxx")
    }

  return (
    <Drawer
      sx={{
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Toolbar />
      <Divider sx={{ borderBottomWidth: 5, opacity: 1, color: "primary" }} />

      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={()=>handleNavigation("/")}>
            <ListItemIcon>
              <Home />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton  onClick={()=>handleNavigation("/create")}>
            <ListItemIcon>
              <Create />
            </ListItemIcon>
            <ListItemText primary="Create" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton  onClick={()=>handleNavigation("/Profile")}>
            <ListItemIcon>
              <Person />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton  onClick={()=>handleNavigation("/Settings")}>
            <ListItemIcon>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton  onClick={()=>handleNavigation("/Logout")}>
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
