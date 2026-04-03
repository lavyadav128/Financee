import {
    AppBar, Toolbar, Typography, Select, MenuItem, IconButton
  } from "@mui/material";
  import DarkModeIcon from "@mui/icons-material/DarkMode";
  import LightModeIcon from "@mui/icons-material/LightMode";
  import { useStore } from "../store/useStore";
  
  export default function Header() {
    const { role, setRole, darkMode, toggleDark } = useStore();
  
    return (
      <AppBar position="static" sx={{ mb: 3 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Finance Dashboard</Typography>
  
          <div>
            <IconButton onClick={toggleDark} color="inherit">
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>
    );
  }