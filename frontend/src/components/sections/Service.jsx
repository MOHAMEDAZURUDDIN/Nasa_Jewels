import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { Colors } from "../../themes";
import {
  FaBattleNet,
  FaGem,
  FaRing,
  FaRibbon,
  FaStar,
} from "react-icons/fa";

const categories = [
  {
    title: "Necklaces",
    description: "Elegant necklaces to shine in every occasion.",
    icon: <FaBattleNet />,
  },
  {
    title: "Earrings",
    description: "Stunning earrings to accentuate your beauty.",
    icon: <FaGem />,
  },
  {
    title: "Bracelets",
    description: "Chic bracelets for a perfect feminine touch.",
    icon: <FaRibbon />,
  },
  {
    title: "Rings",
    description: "Sparkling rings for unforgettable moments.",
    icon: <FaRing />,
  },
  {
    title: "Scrunchies",
    description: "Playful and stylish scrunchies for daily glam.",
    icon: <FaStar />,
  },
];

const Service = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 12 },
        px: { xs: 2, md: 6 },
        position: "relative",
        overflow: "hidden",
        width: "100%",
        minHeight: "100vh",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
      }}
    >
      {/* Floating Gradient Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "200%",
          height: "200%",
          background: `conic-gradient(from 180deg, ${Colors.neonPink}, ${Colors.teal}, ${Colors.primary}, ${Colors.neonPink})`,
          filter: "blur(180px)",
          opacity: 0.25,
          animation: "rotate 12s linear infinite",
          "@keyframes rotate": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },
          zIndex: 0,
        }}
      />

      <Box sx={{ position: "relative", zIndex: 2 }}>
        {/* Title */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: "1.8rem", md: "2.8rem" },
              background: `linear-gradient(90deg, ${Colors.neonPink}, ${Colors.orangered})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 2,
              letterSpacing: "1px",
            }}
          >
            Our <span style={{ color: Colors.teal }}>Collections</span>
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 500,
              color: "#dcdcdc",
              fontSize: { xs: "0.85rem", md: "1.1rem" },
            }}
          >
            Explore our exclusive women’s accessories curated for elegance & style.
          </Typography>
        </Box>

        {/* Categories Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(5, 1fr)",
            },
            gap: { xs: 2, md: 5 },
            justifyItems: "center",
          }}
        >
          {categories.map((cat, index) => (
            <Paper
              key={index}
              sx={{
                p: { xs: 2, md: 4 },
                textAlign: "center",
                borderRadius: "20px",
                background: `linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,182,193,0.1) 100%)`,
                boxShadow: `0 8px 20px rgba(255, 182, 193, 0.3)`,
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: `0 12px 30px rgba(255, 105, 180, 0.5)`,
                },
              }}
            >
              <Box
                sx={{
                  width: { xs: 60, md: 80 },
                  height: { xs: 60, md: 80 },
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${Colors.neonPink}, ${Colors.orangered})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: Colors.white,
                  fontSize: { xs: 28, md: 36 },
                  mx: "auto",
                  mb: { xs: 2, md: 3 },
                  transition: "transform 0.4s ease",
                  "&:hover": { transform: "scale(1.15)" },
                }}
              >
                {cat.icon}
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  mb: 1,
                }}
              >
                {cat.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  color: "#dcdcdc",
                  fontSize: { xs: "0.8rem", md: "0.95rem" },
                }}
              >
                {cat.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Service;
