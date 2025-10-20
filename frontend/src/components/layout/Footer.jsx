import React from "react";
import { Box, Typography, TextField, Button, IconButton } from "@mui/material";
import { Colors } from "../../themes";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";
import { nav_title } from "../../utils";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleNavClick = (path) => {
    if (path.startsWith("#")) {
      const sectionId = path.substring(1);
      if (location.pathname !== "/") {
        navigate(`/#${sectionId}`);
      } else {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(path);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 12 },
      }}
    >
      {/* Floating Gradient Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-25%",
          left: "-10%",
          width: "220%",
          height: "220%",
          background: `conic-gradient(from 180deg, ${Colors.neonPink}, ${Colors.teal}, ${Colors.neonGreen}, ${Colors.neonPink})`,
          filter: "blur(200px)",
          opacity: 0.15,
          animation: "rotate 15s linear infinite",
          "@keyframes rotate": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1400px",
          mx: "auto",
          px: { xs: 2, md: 6 },
        }}
      >
        {/* Top Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "center", md: "flex-start" },
            mb: 6,
            gap: { xs: 4, md: 0 },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          {/* Brand & Description */}
          <Box sx={{ flex: 1, maxWidth: 320 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Orbitron', sans-serif",
                letterSpacing: "2px",
                fontWeight: 800,
                mb: 2,
                fontSize: { xs: "1.5rem", md: "1.8rem" },
                background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Nasa Jewels
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                color: "#dcdcdc",
                lineHeight: 1.6,
                fontSize: { xs: "0.85rem", md: "1rem" },
              }}
            >
              Elegant accessories for the modern woman. Stay connected and shine
              in style with Nasa Jewels.
            </Typography>

            {/* Social Icons */}
            <Box sx={{ display: "flex", mt: 3, gap: { xs: 1, md: 2 }, justifyContent: { xs: "center", md: "flex-start" } }}>
              {[FaFacebookF, FaInstagram, FaTwitter, FaPinterestP].map((Icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    color: Colors.white,
                    background: "rgba(255,255,255,0.05)",
                    width: { xs: 36, md: 44 },
                    height: { xs: 36, md: 44 },
                    "&:hover": {
                      color: Colors.neonPink,
                      background: "rgba(255,182,193,0.2)",
                      transform: "scale(1.2)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  <Icon size={ { xs: 16, md: 20 } } />
                </IconButton>
              ))}
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: 1, mt: { xs: 4, md: 0 } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontFamily: "'Poppins', sans-serif",
                color: Colors.neonPink,
                fontSize: { xs: "1rem", md: "1.1rem" },
              }}
            >
              Quick Links
            </Typography>
            {nav_title.map((item, index) => (
              <Typography
                key={index}
                onClick={() => handleNavClick(item.path)}
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  color: "#dcdcdc",
                  mb: 1,
                  cursor: "pointer",
                  fontSize: { xs: "0.85rem", md: "0.95rem" },
                  "&:hover": { color: Colors.teal },
                  transition: "color 0.3s ease",
                }}
              >
                {item.display}
              </Typography>
            ))}
          </Box>

          {/* Newsletter Subscription */}
          <Box sx={{ flex: 1, mt: { xs: 4, md: 0 } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontFamily: "'Poppins', sans-serif",
                color: Colors.neonPink,
                fontSize: { xs: "1rem", md: "1.1rem" },
              }}
            >
              Subscribe
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                color: "#dcdcdc",
                mb: 2,
                fontSize: { xs: "0.85rem", md: "0.95rem" },
              }}
            >
              Get latest updates and offers.
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 1,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <TextField
                placeholder="Your email"
                variant="filled"
                size="small"
                sx={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "8px",
                  "& .MuiFilledInput-root": { background: "transparent" },
                  input: { color: Colors.white, fontSize: { xs: "0.85rem", md: "1rem" } },
                }}
              />
              <Button
                sx={{
                  background: `linear-gradient(135deg, ${Colors.neonPink}, ${Colors.teal})`,
                  color: Colors.white,
                  px: { xs: 2, md: 3 },
                  py: { xs: 1, md: 1.5 },
                  fontWeight: 600,
                  borderRadius: "8px",
                  fontSize: { xs: "0.85rem", md: "1rem" },
                  "&:hover": {
                    background: `linear-gradient(135deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Bottom Copyright */}
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            color: "#dcdcdc",
            textAlign: "center",
            borderTop: "1px solid rgba(255,182,193,0.2)",
            pt: 4,
            mt: 4,
            fontSize: { xs: "0.75rem", md: "0.9rem" },
          }}
        >
          © {new Date().getFullYear()} Nasa Jewels. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
