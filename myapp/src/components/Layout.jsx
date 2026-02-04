import React from "react";
import Header from "./header/Header";
import MainRoutes from "../routes/MainRoutes";
import Footer from "./footer/Footer";
import Product from "../pages/product/Product";
const Layout = () => {
  return (
    <div>
      <Header />
      <MainRoutes />
    </div>
  );
};

export default Layout;
