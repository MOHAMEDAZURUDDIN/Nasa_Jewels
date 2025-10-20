import React, { useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Autoplay,
  Pagination,
  Navigation,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Visibility } from "@mui/icons-material";
import { Products } from "../data";
import { Colors } from "../../themes";
import { Box, IconButton, Typography } from "@mui/material";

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

export const TrendingProduct = () => {
  const navigate = useNavigate();
  const swipeRef = useRef(null);

  const filteredProducts = useMemo(() => {
    const earrings = Products.filter((p) => p.category === "Earrings").slice(0, 8);
    const necklaces = Products.filter((p) => p.category === "Necklaces").slice(0, 8);
    const bracelets = Products.filter((p) => p.category === "Bracelets").slice(0, 8);
    const scrunchies = Products.filter((p) => p.category === "Scrunchies").slice(0, 8);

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
        width: "100%",
        py: { xs: 4, md: 6 },
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 🔮 Animated Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "200%",
          height: "200%",
          background: `conic-gradient(from 180deg, ${Colors.neonPink}, ${Colors.teal}, ${Colors.primary}, ${Colors.neonPink})`,
          filter: "blur(150px)",
          opacity: 0.25,
          animation: "rotate 10s linear infinite",
          "@keyframes rotate": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },
          zIndex: 0,
        }}
      />

      {/* 🔸 Title */}
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          mb: { xs: 3, md: 5 },
          fontWeight: 800,
          fontFamily: "'Orbitron', sans-serif",
          textTransform: "uppercase",
          letterSpacing: "3px",
          background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          position: "relative",
          zIndex: 2,
          fontSize: { xs: "1.3rem", sm: "1.8rem", md: "2rem" },
        }}
      >
        Trending <span style={{ color: Colors.teal }}>Products</span>
      </Typography>

      {/* 🌀 Swiper Section */}
      <Swiper
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView="auto"
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 25,
          stretch: 0,
          depth: 180,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}
        navigation={false}
        loop
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="modernSwiper"
        onSwiper={(swiper) => (swipeRef.current = swiper)}
        style={{ paddingBottom: "70px" }}
      >
        {filteredProducts.map((product, index) => {
          const color1 = colorPalette[index % colorPalette.length];
          const color2 = colorPalette[(index + 3) % colorPalette.length];

          return (
            <SwiperSlide
              key={product.id}
              onMouseEnter={() => swipeRef.current?.autoplay.stop()}
              onMouseLeave={() => swipeRef.current?.autoplay.start()}
              style={{
                background: `linear-gradient(135deg, ${color1}, ${color2})`,
                borderRadius: "18px",
                boxShadow: `0 0 25px ${color1}66`,
                backdropFilter: "blur(10px)",
                width: "260px",
                height: "300px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.5s ease",
              }}
            >
              {/* 💰 Price + Eye Button */}
              <Box
                sx={{
                  position: "absolute",
                  top: 8,
                  left: 10,
                  right: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  zIndex: 2,
                }}
              >
                <Typography
                  sx={{
                    background: `linear-gradient(90deg, ${Colors.white}, ${Colors.shaft})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontWeight: 700,
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: { xs: "0.9rem", sm: "1rem" },
                  }}
                >
                  ₹{product.price}
                </Typography>

                <IconButton
                  onClick={() => handleClick(product.id)}
                  sx={{
                    background: `linear-gradient(135deg, ${Colors.neonGreen}, ${Colors.teal})`,
                    color: Colors.white,
                    "&:hover": {
                      background: `linear-gradient(135deg, ${Colors.neonPink}, ${Colors.orangered})`,
                      transform: "scale(1.1)",
                      boxShadow: `0 0 20px ${Colors.neonPink}`,
                    },
                    p: { xs: 0.7, sm: 1 },
                  }}
                >
                  <Visibility fontSize="small" />
                </IconButton>
              </Box>

              {/* 🖼 Product Image */}
              <Box
                component="img"
                src={product.images}
                alt={product.name}
                sx={{
                  width: { xs: "80%", sm: "85%" },
                  height: { xs: "180px", sm: "210px" },
                  objectFit: "cover",
                  background: Colors.black,
                  borderRadius: "15px",
                  mt: 5,
                  mb: 2,
                  transition: "all 0.4s ease",
                  "&:hover": { transform: "scale(1.05) rotate(2deg)" },
                }}
              />

              {/* 🏷 Product Name */}
              <Typography
                variant="h6"
                sx={{
                  color: Colors.white,
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  textAlign: "center",
                  fontSize: { xs: "0.8rem", sm: "0.95rem" },
                  mb: 1,
                }}
              >
                {product.name}
              </Typography>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </Box>
  );
};
