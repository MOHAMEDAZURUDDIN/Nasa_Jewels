import React, { useCallback } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Rating,
  IconButton,
  Stack,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Colors } from "../../themes";
import { useNavigate } from "react-router-dom";

// === Reversed Color Palette ===
const reversedColorPalette = [
  Colors.danger,
  Colors.semiDark,
  Colors.dragonmonkey,
  Colors.midnightmonkey,
  Colors.success,
  Colors.seagreen,
  Colors.teal,
  Colors.secondary,
  Colors.primary,
  Colors.warning,
  Colors.orangered,
  Colors.neonPink,
  Colors.neonGreen,
];

const PopularSalesCard = ({ product }) => {
  const navigate = useNavigate();
  const { id, name, ratings, numOfReviews, price, images, seller } = product;

  const colorIndex = name.length % reversedColorPalette.length;
  const headerColor = reversedColorPalette[colorIndex];

  const handleClick = useCallback(
    () => navigate(`/products/${id}`),
    [navigate, id]
  );

  return (
    <Card
      sx={{
        width: { xs: "100%", sm: 180, md: 250 }, // smaller on mobile
        borderRadius: "16px",
        overflow: "hidden",
        background: Colors.white,
        boxShadow: `0 3px 15px ${headerColor}30`,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `0 6px 20px ${headerColor}60`,
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          height: { xs: 50, sm: 60, md: 70 },
          background: `linear-gradient(135deg, ${headerColor}, ${Colors.black})`,
          borderBottomLeftRadius: "50%",
          borderBottomRightRadius: "50%",
          position: "relative",
        }}
      >
        <IconButton
          onClick={handleClick}
          aria-label={`view ${name}`}
          sx={{
            position: "absolute",
            top: { xs: 6, sm: 8, md: 10 },
            right: { xs: 6, sm: 8, md: 10 },
            backgroundColor: Colors.white,
            color: headerColor,
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
            p: { xs: 0.4, sm: 0.5, md: 0.7 },
            "&:hover": {
              backgroundColor: headerColor,
              color: Colors.white,
              transform: "scale(1.1)",
              boxShadow: `0 0 8px ${headerColor}`,
            },
          }}
        >
          <VisibilityIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Product Image */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mt: { xs: -5, sm: -6, md: -6 },
        }}
      >
        <Box
          component="img"
          src={images}
          alt={name}
          sx={{
            width: { xs: 70, sm: 90, md: 110 },
            height: { xs: 70, sm: 90, md: 110 },
            zIndex: 2,
            objectFit: "cover",
            background: Colors.black,
            borderRadius: "50%",
            border: `3px solid ${Colors.white}`,
            boxShadow: `0 4px 12px ${headerColor}50`,
          }}
        />
      </Box>

      {/* Content */}
      <CardContent sx={{ textAlign: "center", mt: 1, px: { xs: 1, sm: 2 } }}>
        <Typography
          variant="subtitle2"
          sx={{
            color: headerColor,
            fontWeight: "bold",
            textTransform: "uppercase",
            fontFamily: "'Orbitron', sans-serif",
            letterSpacing: "0.5px",
            fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.9rem" },
          }}
        >
          {name}
        </Typography>

        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: Colors.muted,
            fontStyle: "italic",
            mb: 0.5,
            fontSize: { xs: "0.55rem", sm: "0.65rem", md: "0.75rem" },
          }}
        >
          By {seller}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "0.75rem", sm: "0.85rem", md: "1rem" },
            background: `linear-gradient(90deg, ${headerColor}, ${Colors.teal})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 0.5,
          }}
        >
          ₹{price}
        </Typography>

        <Stack
          direction="row"
          spacing={0.5}
          justifyContent="center"
          alignItems="center"
          sx={{ my: 0.5 }}
        >
          <Rating
            value={ratings}
            precision={0.5}
            readOnly
            size="small"
            sx={{ fontSize: { xs: 14, sm: 16 } }}
          />
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize: { xs: "0.55rem", sm: "0.65rem" } }}
          >
            ({numOfReviews})
          </Typography>
        </Stack>

        {/* Color Dots */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 1,
            mb: { xs: 1, sm: 1.5 },
          }}
        >
          {reversedColorPalette.slice(0, 3).map((clr, i) => (
            <Box
              key={i}
              sx={{
                width: { xs: 10, sm: 12, md: 14 },
                height: { xs: 10, sm: 12, md: 14 },
                borderRadius: "50%",
                backgroundColor: clr,
                cursor: "pointer",
                border: `1px solid ${Colors.dove_gray}`,
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PopularSalesCard;
