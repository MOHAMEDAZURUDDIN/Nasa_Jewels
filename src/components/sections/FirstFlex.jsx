import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, Typography, Button, Card, CardMedia } from "@mui/material";
import { Colors } from "../../themes";
import CategoryProductsModal from "../categories/CategoryProductsModal";
import { Products } from "../data/index.js";

import EarringsBanner from "../../assets/images/banner/eyerRings.png";
import NecklaceBanner from "../../assets/images/banner/nechlers.png";
import BraceletBanner from "../../assets/images/banner/braclet.png";
import ScrunchiesBanner from "../../assets/images/banner/scruncheis.png";
import RingsBanner from "../../assets/images/banner/rings.png";

import Ad1 from "../../assets/video/offer1.mp4";
import Ad2 from "../../assets/video/offer2.mp4";
import Ad3 from "../../assets/video/offer3.mp4";

const banners = [
  { src: EarringsBanner, title: "Luxury Earrings", subtitle: "Designed to Dazzle", category: "Earrings" },
  { src: NecklaceBanner, title: "Chic Necklaces", subtitle: "Timeless Beauty", category: "Necklaces" },
  { src: BraceletBanner, title: "Elegant Bracelets", subtitle: "Grace on Your Wrist", category: "Bracelets" },
  { src: ScrunchiesBanner, title: "Trendy Scrunchies", subtitle: "Playful and Bold", category: "Scrunchies" },
  { src: RingsBanner, title: "Glamour Rings", subtitle: "Own the Spotlight", category: "Rings" },
];

const adVideos = [Ad1, Ad2, Ad3];

const sliderSettings = {
  infinite: true,
  autoplay: true,
  autoplaySpeed: 4000,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  dots: true,
  fade: true,
  pauseOnHover: false,
};

const FirstFlex = React.memo(() => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenCategory = (category) => {
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCategory(null);
    setModalOpen(false);
  };

  const filteredProducts = selectedCategory
    ? Products.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: { xs: "column", md: "row" }, // vertical on mobile, horizontal on md+
        justifyContent: "center",
        alignItems: { xs: "center", md: "flex-start" },
        width: "100%",
        maxWidth: "1600px",
        mx: "auto",
        p: { xs: 2, sm: 3, md: 4, lg: 6 },
        mt: { xs: "60px", md: "80px" },
        overflow: "hidden",
        color: Colors.white,
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
      }}
    >
      {/* Background Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-25%",
          left: "-20%",
          width: "200%",
          height: "200%",
          background: `conic-gradient(from 180deg, ${Colors.teal}, ${Colors.orangered}, ${Colors.neonPink}, ${Colors.teal})`,
          filter: "blur(220px)",
          opacity: 0.15,
          animation: "rotate 20s linear infinite",
          "@keyframes rotate": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },
          zIndex: 0,
        }}
      />

      {/* Advertisement Videos (Left on md+, below on smaller) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "column" },
          gap: { xs: 1.5, sm: 2, md: 3 },
          width: { xs: "100%", md: "25%" },
          alignItems: "center",
          mb: { xs: 3, md: 0 },
        }}
      >
        {adVideos.map((video, i) => (
          <Card
            key={i}
            sx={{
              width: { xs: "90%", sm: "80%", md: "100%" },
              height: { xs: "120px", sm: "140px", md: "150px" },
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 0 15px rgba(255,255,255,0.1)",
              transition: "transform 0.4s ease, box-shadow 0.4s ease",
              "&:hover": {
                transform: "scale(1.03)",
                boxShadow: `0 0 25px ${Colors.neonPink}50`,
              },
            }}
          >
            <CardMedia
              component="video"
              src={video}
              autoPlay
              loop
              muted
              playsInline
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Card>
        ))}
      </Box>

      {/* Main Banner Slider */}
      <Box
        sx={{
          flex: 1,
          width: "100%",
          borderRadius: "20px",
          position: "relative",
          overflow: "hidden",
          background: "rgba(255, 255, 255, 0.04)",
          border: `1px solid rgba(255,255,255,0.08)`,
          boxShadow: `0 0 25px rgba(255,255,255,0.05)`,
          ml: { xs: 0, md: 3 }, // margin-left for md+ when videos on left
          "& .slick-dots": { bottom: { xs: "8px", sm: "12px" } },
          "& .slick-dots li button:before": {
            fontSize: { xs: "6px", sm: "8px" },
            color: Colors.neonPink,
            opacity: 0.7,
          },
          "& .slick-dots li.slick-active button:before": {
            color: Colors.neonGreen,
            opacity: 1,
          },
          zIndex: 2,
        }}
      >
        <Slider {...sliderSettings}>
          {banners.map((item, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                height: { xs: "180px", sm: "240px", md: "380px", lg: "460px" },
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={item.src}
                alt={item.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 1.2s ease",
                  "&:hover": { transform: "scale(1.08)" },
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "60%",
                  background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                }}
              />

              {/* Banner Text + Button */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  textAlign: "center",
                  color: Colors.white,
                  p: { xs: 1.5, sm: 2, md: 3 },
                  zIndex: 3,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    fontSize: { xs: "1rem", sm: "1.5rem", md: "2.4rem", lg: "2.8rem" },
                    background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.teal})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 0.5,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: { xs: "0.75rem", sm: "0.9rem", md: "1.3rem" },
                    color: "#f2f2f2",
                    mb: 1.5,
                  }}
                >
                  {item.subtitle}
                </Typography>

                <Button
                  onClick={() => handleOpenCategory(item.category)}
                  sx={{
                    px: { xs: 2.5, sm: 3.5 },
                    py: { xs: 0.6, sm: 0.8 },
                    borderRadius: "40px",
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    background: `linear-gradient(135deg, ${Colors.teal}, ${Colors.neonGreen})`,
                    color: Colors.white,
                    boxShadow: `0 0 15px ${Colors.neonGreen}40`,
                    fontSize: { xs: "0.7rem", sm: "0.85rem", md: "1rem" },
                    transition: "all 0.4s ease",
                    "&:hover": {
                      background: `linear-gradient(135deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
                      boxShadow: `0 0 20px ${Colors.neonPink}60`,
                      transform: "translateY(-2px) scale(1.05)",
                    },
                  }}
                >
                  Explore Now
                </Button>
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>

      {/* Category Modal */}
      {selectedCategory && (
        <CategoryProductsModal
          open={modalOpen}
          handleClose={handleCloseModal}
          products={filteredProducts}
          categoryName={selectedCategory}
        />
      )}
    </Box>
  );
});

export default FirstFlex;
