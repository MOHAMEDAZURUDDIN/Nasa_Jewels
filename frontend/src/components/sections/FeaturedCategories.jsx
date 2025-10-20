import React, { useMemo, useCallback } from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Rating,
  Stack,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import { Products } from "../data/index.js";
import { Colors } from "../../themes";

const colorPalette = [
  Colors.neonGreen,
  Colors.neonPink,
  Colors.orangered,
  Colors.warning,
  Colors.primary,
  Colors.secondary,
  Colors.teal,
  Colors.seagreen,
  Colors.success,
  Colors.midnightmonkey,
  Colors.dragonmonkey,
  Colors.semiDark,
  Colors.danger,
];

const FeaturedCategories = () => {
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    const earrings = Products.filter((p) => p.category === "Earrings").slice(
      0,
      4
    );
    const necklaces = Products.filter((p) => p.category === "Necklaces").slice(
      0,
      4
    );
    const bracelets = Products.filter((p) => p.category === "Bracelets").slice(
      0,
      4
    );
    const scrunchies = Products.filter(
      (p) => p.category === "Scrunchies"
    ).slice(0, 4);

    const mixed = [];
    const maxItems = Math.max(
      earrings.length,
      necklaces.length,
      bracelets.length,
      scrunchies.length
    );

    for (let i = 0; i < maxItems; i++) {
      if (earrings[i]) mixed.push(earrings[i]);
      if (necklaces[i]) mixed.push(necklaces[i]);
      if (bracelets[i]) mixed.push(bracelets[i]);
      if (scrunchies[i]) mixed.push(scrunchies[i]);
    }

    return mixed;
  }, []);

  const handleClick = useCallback(
    (id) => navigate(`/products/${id}`),
    [navigate]
  );

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 4, md: 8 },
        px: { xs: 1.5, md: 2 },
        overflow: "hidden",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
      }}
    >
      {/* 🔮 Glow Layer */}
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
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
            mb: { xs: 2.5, md: 4 },
            textTransform: "uppercase",
            letterSpacing: "2px",
            background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: { xs: "1.4rem", md: "2rem" },
          }}
        >
          Featured <span style={{ color: Colors.teal }}>Accessories</span>
        </Typography>

        {/* 🎨 Main Wrapper */}
        <Box
          sx={{
            mx: "auto",
            background: "rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(16px)",
            borderRadius: { xs: 2, md: 4 },
            p: { xs: 2, md: 5 },
            boxShadow: `0 0 25px ${Colors.neonPink}30`,
            maxWidth: 1200,
            border: `1px solid ${Colors.neonPink}40`,
          }}
        >
          {/* 🧩 Product Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: { xs: 1.8, sm: 2.5, md: 4 },
              alignItems: "start",
            }}
          >
            {filteredProducts.map((product, index) => {
              const cardColor = colorPalette[index % colorPalette.length];
              const rating = product.ratings || 4.5;
              const reviewCount = product.numOfReviews || 0;

              return (
                <Box
                  key={product.id}
                  sx={{
                    position: "relative",
                    background: Colors.white,
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: `0 10px 30px ${cardColor}55`,
                    },
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    p: { xs: 1, md: 0 },
                  }}
                >
                  {/* Accent */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "40%",
                      background: cardColor,
                      clipPath:
                        "polygon(0 0, 78% 0, 100% 30%, 100% 100%, 0 100%)",
                      zIndex: 0,
                    }}
                  />

                  {/* Image */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 2,
                      pt: { xs: 1.5, md: 2.5 },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 75, sm: 90, md: 110 },
                        height: { xs: 75, sm: 90, md: 110 },
                        borderRadius: "50%",
                        background: Colors.black,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                      }}
                    >
                      <Box
                        component="img"
                        src={product.images}
                        alt={product.name}
                        sx={{
                          width: "110%",
                          height: "110%",
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Price Bubble */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: { xs: 8, md: 12 },
                      right: { xs: 8, md: 12 },
                      background: Colors.white,
                      color: cardColor,
                      borderRadius: "50%",
                      width: { xs: 42, md: 56 },
                      height: { xs: 42, md: 56 },
                      fontSize: { xs: "0.7rem", md: "0.85rem" },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      zIndex: 3,
                      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                    }}
                  >
                    ₹{product.price}
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      p: { xs: 1.5, md: 2.5 },
                      pt: { xs: 2, md: 3.5 },
                      mt: "auto",
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: Colors.dark,
                        fontWeight: 700,
                        fontFamily: "'Poppins', sans-serif",
                        textTransform: "uppercase",
                        mt: { xs: 2, md: 2.5 },
                        mb: 0.5,
                        fontSize: {
                          xs: "0.75rem",
                          sm: "0.85rem",
                          md: "0.95rem",
                        },
                      }}
                    >
                      {product.name}
                    </Typography>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.5}
                      sx={{ mb: 0.8 }}
                    >
                      <Rating
                        value={rating}
                        precision={0.1}
                        size="small"
                        readOnly
                        sx={{ color: cardColor }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: Colors.muted,
                          fontSize: { xs: "0.7rem", md: "0.8rem" },
                        }}
                      >
                        ({reviewCount})
                      </Typography>
                    </Stack>

                    {/* Footer */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mt: 0.8,
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: cardColor,
                          fontSize: { xs: "0.8rem", md: "1rem" },
                        }}
                      >
                        {product.seller}
                      </Typography>

                      <IconButton
                        onClick={() => handleClick(product.id)}
                        sx={{
                          background: cardColor,
                          color: Colors.white,
                          px: { xs: 1.2, md: 2 },
                          py: { xs: 0.3, md: 0.7 },
                          borderRadius: 2,
                          "&:hover": {
                            transform: "scale(1.05)",
                            background: Colors.dark,
                          },
                        }}
                        aria-label={`view ${product.name}`}
                      >
                        <VisibilityIcon
                          sx={{ fontSize: { xs: "1rem", md: "1.3rem" } }}
                        />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default FeaturedCategories;
