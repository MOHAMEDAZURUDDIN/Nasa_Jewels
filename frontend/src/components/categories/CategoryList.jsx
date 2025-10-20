import React, { useState } from "react";
import { Box, useTheme, Typography, Container } from "@mui/material";
import { Colors } from "../../themes";
import CustomCategoryList from "./CustomCategoryList";
import CategoryProductsModal from "./CategoryProductsModal";
import { Products } from "../data/index.js";
import { AllCategories } from "../categories/AllCategories";

export const CategoryList = () => {
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (category) => {
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCategory(null);
  };

  const filteredProducts = selectedCategory
    ? Products.filter((product) => product.category === selectedCategory)
    : [];

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 5, md: 8 },
        px: { xs: 1.5, md: 3 },
        overflow: "hidden",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
      }}
    >
      {/* 🔮 Animated Glow Layer */}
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

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        {/* 🌟 Section Title */}
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
            mb: { xs: 3, md: 4 },
            textTransform: "uppercase",
            letterSpacing: "2px",
            background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: { xs: "1.4rem", md: "2rem" },
          }}
        >
          Explore <span style={{ color: Colors.teal }}>Categories</span>
        </Typography>

        {/* 🧩 Wrapper */}
        <Box
          sx={{
            mx: "auto",
            background: "rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(16px)",
            borderRadius: { xs: 2, md: 4 },
            p: { xs: 2, md: 4 },
            boxShadow: `0 0 25px ${Colors.neonPink}30`,
            maxWidth: 1100,
            border: `1px solid ${Colors.neonPink}40`,
          }}
        >
          {/* 🔽 All Categories Dropdown */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              mb: { xs: 3, md: 4 },
            }}
          >
            <AllCategories handleOpenModal={handleOpenModal} />
          </Box>

          {/* 🎡 Horizontal Scrollable Category Buttons */}
          <Box
            sx={{
              display: "flex",
              gap: { xs: 2, sm: 3 },
              overflowX: "auto",
              py: 1.5,
              px: { xs: 1, md: 0 },
              justifyContent: { xs: "flex-start", md: "center" },
              flexWrap: { md: "wrap" },
              "&::-webkit-scrollbar": { height: "6px" },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: Colors.orangered,
                borderRadius: "6px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: `${Colors.shaft}50`,
              },
            }}
          >
            <CustomCategoryList handleOpenModal={handleOpenModal} />
          </Box>
        </Box>

        {/* 🪄 Category Modal */}
        {selectedCategory && (
          <CategoryProductsModal
            open={modalOpen}
            handleClose={handleCloseModal}
            products={filteredProducts}
            categoryName={selectedCategory}
          />
        )}
      </Container>
    </Box>
  );
};
