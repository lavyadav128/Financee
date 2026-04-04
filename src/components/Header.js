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
        backdropFilter: "blur(12px)",
        background: darkMode
          ? "rgba(18,18,18,0.75)"
          : "rgba(255,255,255,0.75)",
        borderBottom: "1px solid rgba(0,0,0,0.08)"
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 6 },
          py: 1
        }}
      >
        {/* 🔹 LEFT SIDE (Brand) */}
        <Box display="flex" alignItems="center" gap={1.5}>

          {/* LOGO DOT */}
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#14B8A6"
            }}
          />

          {/* BRAND NAME */}
          <Typography
            variant="h6"
            fontWeight="600"
            sx={{
              color: darkMode ? "#fff" : "#111",
              letterSpacing: "0.5px"
            }}
          >
            Finance
            <span style={{ color: "#14B8A6", marginLeft: 4 }}>
              Dashboard
            </span>
          </Typography>

        </Box>

        {/* 🔹 RIGHT SIDE */}
        <Box display="flex" alignItems="center" gap={2}>

          {/* 🌙 DARK MODE */}
          <Tooltip title="Toggle Theme">
            <IconButton
              onClick={toggleDark}
              sx={{
                bgcolor: darkMode ? "#2a2a2a" : "#f1f5f9",
                borderRadius: "10px",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.08)",
                  bgcolor: darkMode ? "#333" : "#e2e8f0"
                }
              }}
            >
              {darkMode ? (
                <LightModeIcon sx={{ color: "#facc15" }} />
              ) : (
                <DarkModeIcon sx={{ color: "#334155" }} />
              )}
            </IconButton>
          </Tooltip>

          {/* 👤 USER PROFILE */}
          <Tooltip title="Profile">
            <Avatar
              sx={{
                bgcolor: "#14B8A6",
                width: 36,
                height: 36,
                cursor: "pointer",
                fontSize: 18,
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.1)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
                }
              }}
            >
              <AccountCircleIcon fontSize="small" />
            </Avatar>
          </Tooltip>

        </Box>
      </Toolbar>
    </AppBar>
  );
}