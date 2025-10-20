import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Stack } from "@mui/material";
import { Header } from "./components/layout/Header";
import { Home } from "./components/Home";

import  Footer  from "./components/layout/Footer";
import { Suspense } from "react";
import { Loader } from "./components/layout/Loader";
import ProductDetail from "./components/ProductDetail";


const App = () => {
  return (
    <Router>
      <Stack>
        <Header />
        <Stack>
          <Suspense fallback={<Loader />} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetail/>} />
          </Routes>
        </Stack>
        <Footer />
      </Stack>
    </Router>
  );
};

export default App;
