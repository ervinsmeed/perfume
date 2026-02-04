import React, { createContext, useContext, useState } from "react";
import axios from "axios";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const API = "https://api-crud.elcho.dev/api/v1/ef52b-09ce4-90209/parfum";
  const ORDER_API = "https://api-crud.elcho.dev/api/v1/237e8-3f51b-fc213/order";
  const FAVORITES_API =
    "https://api-crud.elcho.dev/api/v1/7306b-f2508-78a60/favorite";

  const [data, setData] = useState([]);
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [checkoutItems, setCheckoutItems] = useState([]);

  const addToCheckout = (item) => {
    setCheckoutItems((prev) => {
      const existing = prev.find((el) => el.item.id === item.item.id);
      if (existing) {
        return prev.map((el) =>
          el.item.id === item.item.id
            ? { ...el, count: (el.count || 1) + (item.count || 1) }
            : el
        );
      } else {
        return [...prev, { ...item, count: item.count || 1 }];
      }
    });
  };

  async function addProduct(newProduct) {
    await axios.post(API, newProduct);
    readProduct();
  }
  async function readProduct() {
    let { data } = await axios.get(API);
    setData(data.data);
  }
  async function deleteProduct(id) {
    await axios.delete(`${API}/${id}`);
    readProduct();
  }
  //! ORDER
  async function addOrders(newOrders) {
    await axios.post(ORDER_API, newOrders);
    readOrders();
  }

  async function readOrders() {
    let { data } = await axios.get(ORDER_API);
    setOrders(data.data);
  }
  async function deleteOrders(id) {
    await axios.delete(`${ORDER_API}/${id}`);
    readOrders();
  }
  //! FAVORITES
  async function addFavorites(newFavorites) {
    await axios.post(FAVORITES_API, newFavorites);
    readFavorites();
  }
  async function readFavorites() {
    let { data } = await axios.get(FAVORITES_API);
    setFavorites(data.data);
  }
  async function deleteFavorites(id) {
    await axios.delete(`${FAVORITES_API}/${id}`);
    readFavorites();
  }

  // PRODUCTS
  // const readProduct = useCallback(async () => {
  //   const { data } = await axios.get(API);
  //   setData(data.data);
  // }, []);

  // const addProduct = async (newProduct) => {
  //   await axios.post(API, newProduct);
  //   readProduct();
  // };

  // const deleteProduct = async (id) => {
  //   await axios.delete(`${API}/${id}`);
  //   readProduct();
  // };

  // // ORDERS
  // const readOrders = useCallback(async () => {
  //   const { data } = await axios.get(ORDER_API);
  //   setOrders(data.data);
  // }, []);

  // const addOrders = async (newOrders) => {
  //   await axios.post(ORDER_API, newOrders);
  //   readOrders();
  // };

  // const deleteOrders = async (id) => {
  //   await axios.delete(`${ORDER_API}/${id}`);
  //   readOrders();
  // };

  // // FAVORITES
  // const readFavorites = useCallback(async () => {
  //   const { data } = await axios.get(FAVORITES_API);
  //   setFavorites(data.data);
  // }, []);

  // const addFavorites = async (newFavorites) => {
  //   await axios.post(FAVORITES_API, newFavorites);
  //   readFavorites();
  // };

  // const deleteFavorites = async (id) => {
  //   await axios.delete(`${FAVORITES_API}/${id}`);
  //   readFavorites();
  // };

  // const values = {
  //   data,
  //   orders,
  //   favorites,

  //   readProduct,
  //   addProduct,
  //   deleteProduct,

  //   readOrders,
  //   addOrders,
  //   deleteOrders,

  //   readFavorites,
  //   addFavorites,
  //   deleteFavorites,
  // };

  const values = {
    addProduct,
    data,
    readProduct,
    deleteProduct,
    deleteOrders,
    orders,
    readOrders,
    addOrders,
    addFavorites,
    readFavorites,
    deleteFavorites,
    favorites,
    addToCheckout,
    checkoutItems,
  };
  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
