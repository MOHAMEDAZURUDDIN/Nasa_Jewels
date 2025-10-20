import React, { useCallback } from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Rating,
  Stack,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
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

const CategoryProductsModal = ({
  open,
  handleClose,
  products,
  categoryName,
}) => {
  const navigate = useNavigate();
  const handleClick = useCallback(
    (id) => navigate(`/products/${id}`),
    [navigate]
  );

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "95%", sm: "90%", md: "80%" },
          bgcolor: Colors.semiDark,
          color: Colors.white,
          borderRadius: 3,
          p: { xs: 2, sm: 3, md: 4 },
          maxHeight: "85vh",
          overflowY: "auto",
          boxShadow: `0 0 25px ${Colors.neonPink}55`,
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          mb={3}
          sx={{
            textAlign: "center",
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          {categoryName}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)", // 2 columns on mobile
              sm: "repeat(3, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {products.map((product, index) => {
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
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  transition: "transform 0.28s ease, box-shadow 0.28s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: `0 12px 30px ${cardColor}55`,
                  },
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  color: Colors.dark,
                }}
              >
                {/* Diagonal accent */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: { xs: "35%", sm: "40%", md: "44%" },
                    background: cardColor,
                    clipPath:
                      "polygon(0 0, 78% 0, 100% 30%, 100% 100%, 0 100%)",
                    zIndex: 0,
                  }}
                />

                {/* Circular image */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 2,
                    pt: { xs: 1.5, sm: 2, md: 2.5 },
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 70, sm: 90, md: 110 },
                      height: { xs: 70, sm: 90, md: 110 },
                      borderRadius: "50%",
                      background: Colors.black,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
                      overflow: "hidden",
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

                {/* Price bubble */}
                <Box
                  sx={{
                    position: "absolute",
                    top: { xs: 8, sm: 10, md: 12 },
                    right: { xs: 8, sm: 10, md: 12 },
                    background: Colors.white,
                    color: cardColor,
                    borderRadius: "50%",
                    width: { xs: 42, sm: 50, md: 56 },
                    height: { xs: 42, sm: 50, md: 56 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    zIndex: 3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.85rem" },
                  }}
                >
                  ₹{product.price}
                </Box>

                {/* Content */}
                <Box sx={{ p: { xs: 1.5, sm: 2, md: 2.5 }, pt: { xs: 2, sm: 2.5, md: 3.5 }, textAlign: "left", mt: "auto" }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 700,
                      textTransform: "uppercase",
                      mb: 0.5,
                      fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.95rem" },
                    }}
                  >
                    {product.name}
                  </Typography>

                  {/* Rating + Reviews */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                    sx={{ mb: 0.5 }}
                  >
                    <Rating
                      value={rating}
                      precision={0.1}
                      size="small"
                      readOnly
                      sx={{ fontSize: { xs: 14, sm: 16, md: 16 }, color: cardColor }}
                    />
                    <Typography
                      variant="caption"
                      sx={{ fontSize: { xs: "0.55rem", sm: "0.65rem", md: "0.8rem" } }}
                    >
                      ({reviewCount})
                    </Typography>
                  </Stack>

                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: "0.6rem", sm: "0.75rem", md: "0.85rem" },
                      mb: 0.5,
                      minHeight: { xs: 32, sm: 40, md: 44 },
                    }}
                  >
                    {product.description}
                  </Typography>

                  {/* Footer */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mt: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        color: cardColor,
                        fontSize: { xs: "0.75rem", sm: "0.85rem", md: "1rem" },
                      }}
                    >
                      {product.seller}
                    </Typography>
                    <IconButton
                      onClick={() => handleClick(product.id)}
                      sx={{
                        background: cardColor,
                        color: Colors.white,
                        px: { xs: 1.2, sm: 1.5, md: 2 },
                        py: { xs: 0.5, sm: 0.6, md: 0.7 },
                        borderRadius: 2,
                        "&:hover": {
                          transform: "scale(1.05)",
                          background: Colors.dark,
                        },
                      }}
                      aria-label={`view ${product.name}`}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Modal>
  );
};

export default CategoryProductsModal;
