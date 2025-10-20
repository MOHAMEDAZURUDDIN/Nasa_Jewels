import { Stack } from "@mui/material";
import { CategoryList } from "../components/categories/CategoryList";
import { TrendingProduct } from "./sections/TrendingProduct";

import Service from "./sections/Service";
import FeaturedCategories from "./sections/FeaturedCategories";
import PopularSales from "./sections/PopularSales";
import AboutUs from "./sections/AboutUs";
import FirstFlex from "./sections/FirstFlex";

export const Home = () => {
  return (
    <Stack>
      <FirstFlex />
      <CategoryList />
      <FeaturedCategories />
      <TrendingProduct />
      <div id="popular-sales">
        <PopularSales />
      </div>
      <div id="about-us">
        <AboutUs />
      </div>
      <div id="services">
        <Service />
      </div>
    </Stack>
  );
};
