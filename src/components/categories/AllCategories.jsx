import React, { useState } from "react";
import { Button, Menu, MenuItem, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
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

export const AllCategories = ({ handleOpenModal }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleToggleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  return (
    <Box sx={{ mb: 2 }}>
      <Button
        aria-controls={isMenuOpen ? "menu" : undefined}
        aria-haspopup="true"
        onClick={handleToggleMenu}
        variant="contained"
        startIcon={<MenuIcon />}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{ background: Colors.dragonmonkey, color: Colors.shaft }}
      >
        All Categories
      </Button>
      <Menu anchorEl={anchorEl} open={isMenuOpen} onClose={handleClose}>
        {MenuOptions.map((option, index) => (
          <MenuItem
            key={index}
            onClick={() => {
              handleOpenModal(option.item);
              handleClose();
            }}
          >
            {option.icon} {option.item}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};
