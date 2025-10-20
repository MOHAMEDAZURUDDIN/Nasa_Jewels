import React, { useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { Colors } from "../../themes";
import { Products } from "../data/index.js";
import PopularSalesCard from "./PopularSalesCard.jsx";

const PopularSales = () => {
  const filteredProducts = useMemo(() => {
    const earrings = Products.filter((p) => p.category === "Earrings").slice(
      3,
      8
    );
    const necklaces = Products.filter((p) => p.category === "Necklaces").slice(
      3,
      8
    );
    const bracelets = Products.filter((p) => p.category === "Bracelets").slice(
      3,
      8
    );
    const Scrunchies = Products.filter(
      (p) => p.category === "Scrunchies"
    ).slice(3, 8);

    const mixed = [];
    const maxItems = Math.max(
      earrings.length,
      necklaces.length,
      bracelets.length,
      Scrunchies.length
    );

    for (let i = 0; i < maxItems; i++) {
      if (earrings[i]) mixed.push(earrings[i]);
      if (necklaces[i]) mixed.push(necklaces[i]);
      if (bracelets[i]) mixed.push(bracelets[i]);
      if (Scrunchies[i]) mixed.push(Scrunchies[i]);
    }

    return mixed;
  }, []);

  return (
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        py: { xs: 3, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: 3, md: 4 },
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
      }}
    >
      {/* ==== Floating Gradient Glow ==== */}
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

      {/* Product Grid Container */}
      <Box
        sx={{
          width: "100%",
          p: { xs: 2, md: 4 },
          borderRadius: "24px",
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(16px)",
          border: `1px solid ${Colors.neonPink}40`,
          boxShadow: `0 0 25px ${Colors.neonPink}30`,
          position: "relative",
          zIndex: 2,
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: `0 0 40px ${Colors.neonGreen}40`,
          },
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            fontFamily: "'Orbitron', sans-serif",
            fontSize: { xs: "1.3rem", sm: "1.8rem", md: "2rem" },
            fontWeight: 700,
            mb: 4,
            textTransform: "uppercase",
            letterSpacing: "2px",
            background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Popular <span style={{ color: Colors.teal }}>Accessories</span>
        </Typography>

        {/* Responsive Product Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)", // 2 columns on mobile
              sm: "repeat(auto-fit, minmax(220px, 1fr))", // small screens
              md: "repeat(auto-fit, minmax(260px, 1fr))", // desktop
            },
            gap: { xs: 2, sm: 3, md: 4 },
            justifyItems: "center",
          }}
        >
          {filteredProducts.map((product) => (
            <PopularSalesCard key={product.id} product={product} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default PopularSales;
