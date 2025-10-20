import React from "react";
import { Box, Button } from "@mui/material";
import { Colors } from "../../themes";
import { FaRing, FaGem, FaBroom, FaRegHeart } from "react-icons/fa";

const MenuOptions = [
  { item: "Earrings", icon: <FaGem size={24} color={Colors.info} /> },
  { item: "Necklaces", icon: <FaRegHeart size={24} color={Colors.neonPink} /> },
  {
    item: "Bracelets",
    icon: <FaRing size={24} color={Colors.midnightmonkey} />,
  },
  { item: "Scrunchies", icon: <FaBroom size={24} color={Colors.warning} /> },
];

const CustomCategoryList = ({ handleOpenModal }) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: { xs: "10px", sm: "20px" },
        padding: { xs: "8px 0", sm: "16px 0" },
        flexWrap: { xs: "nowrap", md: "wrap" },
        overflowX: { xs: "auto", md: "hidden" },
      }}
    >
      {MenuOptions.map((accessory, i) => (
        <Box key={i} sx={{ marginBottom: { xs: "8px", md: "16px" } }}>
          <Button
            variant="outlined"
            startIcon={accessory.icon}
            onClick={() => handleOpenModal(accessory.item)}
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: { xs: "0.85rem", sm: "0.95rem" },
              padding: { xs: "6px 12px", sm: "8px 16px" },
              background: Colors.dragonmonkey,
              color: Colors.shaft,
              borderColor: Colors.orangered,
              borderRadius: "12px",
              "&:hover": {
                background: Colors.white,
                color: Colors.inverse,
              },
            }}
          >
            {accessory.item}
          </Button>
        </Box>
      ))}
    </Box>
  );
};

export default CustomCategoryList;
