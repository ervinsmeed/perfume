import React from "react";
import Home from "../pages/home/Home";
import Product from "../pages/product/Product";
import About from "../pages/about/About";
import AddProduct from "../pages/addProduct/AddProduct";
import Login from "../pages/login/Login";
import Order from "../pages/order/Order";
import { Route, Routes } from "react-router-dom";
import Favorites from "../pages/favorites/Favorites";
import Checkout from "../pages/checkout/Checkout";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/product",
      element: <Product />,
    },
    {
      link: "/about",
      element: <About />,
    },
    {
      link: "/addProduct",
      element: <AddProduct />,
    },
    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/order",
      element: <Order />,
    },
    {
      link: "/favorites",
      element: <Favorites />,
    },
    {
      link: "/checkout",
      element: <Checkout />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};
export default MainRoutes;
