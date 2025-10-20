import React from "react";
import { useParams } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import { Colors } from "../themes/index.js";
import { Products } from "./data/index.js";

const ProductDetail = () => {
  const { id } = useParams();
  const product = Products.find((p) => p.id === id);

  if (!product) return <Typography>Product not found</Typography>;

  const {
    _id,
    name,
    description,
    price,
    seller,
    images,
    ratings,
    numOfReviews,
  } = product;

  const mainImage = images;

  // WhatsApp & Instagram links
  const whatsappMessage = `Hello! I'm interested in this product: ${name}`;
  const whatsappURL = `https://api.whatsapp.com/send?phone=918692875561&text=${encodeURIComponent(
    whatsappMessage
  )}`;
  const instagramURL =
    "https://www.instagram.com/nasajewel?igsh=MTFibHNicWw0cWxhcA==";

  return (
    <Box
      sx={{
        background: Colors.deepBlack,
        color: Colors.white,
        minHeight: "100vh",
        p: { xs: 2, md: 8 },
        marginTop: { xs: "60px", md: "80px" },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 2, md: 6 },
          alignItems: "flex-start",
          maxWidth: "900px",
          width: "100%",
          p: { xs: 2, md: 4 },
          borderRadius: "16px",
          background: Colors.darkGray,
          boxShadow: `0 0 20px ${Colors.neonGreen}4D`,
        }}
      >
        {/* Left: Single Image */}
        <Box sx={{ width: { xs: "100%", md: "350px" }, flexShrink: 0 }}>
          <Box
            component="img"
            src={mainImage}
            alt={name}
            sx={{
              width: "100%",
              height: { xs: "260px", md: "350px" },
              borderRadius: "12px",
              border: `2px solid ${Colors.neonGreen}33`,
              boxShadow: `0 0 15px ${Colors.warning}80`,
              mb: { xs: 1, md: 2 },
              objectFit: "contain",
            }}
          />
        </Box>

        {/* Right: Product Info */}
        <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
          <Typography
            sx={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: { xs: "0.75rem", md: "0.9rem" },
            }}
          >
            Product ID: {id}
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mt: 1,
              mb: 1.5,
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              fontSize: { xs: "1.2rem", md: "2rem" },
            }}
          >
            {name}
          </Typography>

          <Typography sx={{ mb: 1, fontSize: { xs: "0.8rem", md: "1rem" } }}>
            Seller: <b>{seller}</b>
          </Typography>

          <Typography sx={{ mb: 1, fontSize: { xs: "0.9rem", md: "1rem" } }}>
            Price: ₹{price}
          </Typography>

          <Typography sx={{ mb: 0.5, fontSize: { xs: "0.85rem", md: "1rem" } }}>
            Description:
          </Typography>

          <Typography
            sx={{
              color: Colors.neonGreen,
              fontSize: { xs: "0.8rem", md: "1rem" },
              mb: 1.5,
            }}
          >
            {description}
          </Typography>

          <Typography sx={{ mt: 1, fontSize: { xs: "0.8rem", md: "1rem" } }}>
            Ratings: {ratings} ({numOfReviews} reviews)
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 1, sm: 2 },
              mt: 3,
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Button
              component="a"
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                background: Colors.neonGreen,
                color: Colors.white,
                "&:hover": { background: Colors.teal },
                px: { xs: 2, md: 4 },
                py: { xs: 0.8, md: 1.5 },
                fontSize: { xs: "0.75rem", md: "1rem" },
              }}
            >
              WhatsApp
            </Button>

            <Button
              component="a"
              href={instagramURL}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                background: Colors.neonPink,
                color: Colors.white,
                "&:hover": { background: Colors.orangered },
                px: { xs: 2, md: 4 },
                py: { xs: 0.8, md: 1.5 },
                fontSize: { xs: "0.75rem", md: "1rem" },
              }}
            >
              Instagram
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductDetail;
