import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { motion } from "framer-motion";
import { Colors } from "../../themes";
import aboutImg from "../../assets/images/about.jpg";

const AboutUs = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        background: `radial-gradient(circle at top, ${Colors.deepBlack} 0%, ${Colors.semiDark} 100%)`,
        color: Colors.white,
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 10 },
        display: "flex",
        alignItems: "center",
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

      {/* ==== Main Content Wrapper ==== */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" }, // stack text below image on mobile
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 4, md: 10 },
        }}
      >
        {/* ==== Left: Image ==== */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            flex: "1 1 50%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            component="img"
            src={aboutImg}
            alt="About Nasa Jewels"
            sx={{
              width: { xs: "80%", sm: "85%", md: "100%" },
              maxWidth: 480, // smaller on mobile
              borderRadius: "24px",
              boxShadow: `0 0 40px ${Colors.neonPink}40`,
              objectFit: "cover",
            }}
          />
        </motion.div>

        {/* ==== Right: Text ==== */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: "1 1 50%", textAlign: { xs: "center", md: "left" } }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Orbitron', sans-serif",
              textTransform: "uppercase",
              letterSpacing: "2px",
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.8rem" },
              background: `linear-gradient(90deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            About Nasa Jewels
          </Typography>

          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
              lineHeight: 1.7,
              fontFamily: "'Poppins', sans-serif",
              color: "#dcdcdc",
              mb: 3,
            }}
          >
            At <strong>Nasa Jewels</strong>, we believe every woman deserves to
            feel elegant, confident, and radiant — every single day. From
            timeless <em>gold hoops</em> to charming <em>beaded bracelets</em>,
            our collections are designed to add a touch of sparkle to every
            story you tell.
            <br />
            <br />
            Inspired by modern femininity, our accessories combine{" "}
            <strong>craftsmanship, comfort, and sophistication</strong> — making
            every piece more than just jewelry — it’s a statement of identity.
          </Typography>

          <Button
            variant="contained"
            sx={{
              background: `linear-gradient(135deg, ${Colors.neonPink}, ${Colors.teal})`,
              color: Colors.white,
              px: { xs: 3, md: 4 },
              py: { xs: 1, md: 1.5 },
              fontWeight: 600,
              borderRadius: "10px",
              textTransform: "capitalize",
              fontFamily: "'Poppins', sans-serif",
              boxShadow: `0 0 20px ${Colors.neonPink}60`,
              fontSize: { xs: "0.85rem", md: "1rem" },
              transition: "all 0.3s ease",
              "&:hover": {
                background: `linear-gradient(135deg, ${Colors.neonGreen}, ${Colors.neonPink})`,
                boxShadow: `0 0 25px ${Colors.neonGreen}`,
                transform: "scale(1.05)",
              },
            }}
          >
            Explore Our Collection
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AboutUs;
