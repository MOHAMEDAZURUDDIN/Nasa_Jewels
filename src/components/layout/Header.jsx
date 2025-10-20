import React, { useCallback, useEffect, useState } from "react";
import { Box, Button, Typography, useTheme } from "@mui/material";
import HeroLogo from "../../assets/images/heroLogo.png";
import { Colors } from "../../themes/index.js";
import { nav_title } from "../../utils/index.jsx";
import { CustomDrawer } from "../../utils/CustomDrawer.jsx";
import { useLocation, useNavigate } from "react-router-dom";

export const Header = () => {
  const [anchorE1, setAnchorE1] = useState(null);
  const [navState, setNavState] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const handleNavClick = (path) => {
    if (path.startsWith("#")) {
      const sectionId = path.substring(1);
      if (location.pathname !== "/") {
        navigate(`/#${sectionId}`);
      } else {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      navigate(path);
    }
  };

  const onNavScroll = useCallback(() => {
    setNavState(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onNavScroll);
    return () => {
      window.removeEventListener("scroll", onNavScroll);
    };
  }, [onNavScroll]);

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1100,
        transition: "all 0.4s ease-in-out",
        boxShadow: navState
          ? "0 4px 20px rgba(0,255,200,0.25)"
          : "0 2px 10px rgba(255,255,255,0.05)",
        background: navState
          ? `linear-gradient(135deg, ${Colors.primary}, ${Colors.semiDark})`
          : `radial-gradient(circle at top, ${Colors.shaft} 0%, ${Colors.semiDark} 100%)`,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `conic-gradient(from 180deg, ${Colors.neonPink}, ${Colors.teal}, ${Colors.neonGreen}, ${Colors.neonPink})`,
          filter: "blur(140px)",
          opacity: navState ? 0.25 : 0.4,
          animation: "rotate 18s linear infinite",
          zIndex: 0,
        },
        "@keyframes rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: "1400px",
          mx: "auto",
          px: { xs: 2, sm: 3 },
          py: 1,
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* ===== Logo (Left) ===== */}
        <Button
          sx={{
            p: 0,
            minWidth: "auto",
            "&:hover": { background: "transparent" },
          }}
          onClick={() => navigate(-1)}
        >
          <Box
            component="img"
            src={HeroLogo}
            alt="hero logo"
            sx={{
              cursor: "pointer",
              width: { xs: "40px", md: "56px" },
              height: "auto",
              transition: "transform 0.4s ease-in-out",
              "&:hover": {
                transform: "scale(1.15) rotate(-45deg)",
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${Colors.neonPink}, ${Colors.teal})`,
              },
            }}
          />
        </Button>

        {/* ===== Nav Items and Drawer (Right) ===== */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2, md: 3 },
            justifyContent: "flex-end",
          }}
        >
          {/* Desktop Nav Links */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: { xs: 1, sm: 2, md: 3 },
              flexWrap: "wrap",
            }}
          >
            {nav_title.map((item, index) => (
              <Typography
                key={index}
                onClick={() => handleNavClick(item.path)}
                sx={{
                  fontSize: { xs: "12px", sm: "14px" },
                  fontWeight: "bold",
                  fontFamily: "'Orbitron', sans-serif",
                  cursor: "pointer",
                  color: navState ? Colors.white : Colors.lightGray,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  transition: "all 0.3s ease",
                  position: "relative",
                  "&:hover": {
                    color: Colors.neonGreen,
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: "-4px",
                    left: 0,
                    width: "0%",
                    height: "2px",
                    background: `linear-gradient(90deg, ${Colors.neonPink}, ${Colors.neonGreen})`,
                    transition: "width 0.3s ease",
                  },
                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item.display}
              </Typography>
            ))}
          </Box>

          {/* Mobile Drawer */}
          <CustomDrawer />
        </Box>
      </Box>
    </Box>
  );
};
