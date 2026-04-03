import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Tooltip
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useStore } from "../store/useStore";

export default function Header() {
  const { darkMode, toggleDark } = useStore();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(10px)",
        background: darkMode
          ? "rgba(18,18,18,0.8)"
          : "rgba(255,255,255,0.8)",
        borderBottom: "1px solid rgba(0,0,0,0.1)"
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 4 }
        }}
      >
        {/* LEFT SIDE */}
        <Box display="flex" alignItems="center" gap={1}>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{
              background: "linear-gradient(90deg, #6366F1, #A855F7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            💰 Finance Dashboard
          </Typography>
        </Box>

        {/* RIGHT SIDE */}
        <Box display="flex" alignItems="center" gap={2}>
          
          {/* DARK MODE */}
          <Tooltip title="Toggle Theme">
            <IconButton
              onClick={toggleDark}
              sx={{
                bgcolor: darkMode ? "#333" : "#f1f5f9",
                "&:hover": {
                  transform: "scale(1.1)"
                }
              }}
            >
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          {/* USER ICON */}
          <Tooltip title="Profile">
            <Avatar
              sx={{
                bgcolor: "#6366F1",
                width: 36,
                height: 36,
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.1)"
                }
              }}
            >
              <AccountCircleIcon />
            </Avatar>
          </Tooltip>

        </Box>
      </Toolbar>
    </AppBar>
  );
}