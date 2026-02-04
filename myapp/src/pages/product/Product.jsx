import React, { useEffect } from "react";
import scss from "./Product.module.scss";
import { useProduct } from "../../context/MainContext";

const Product = () => {
  const { data, readProduct, addOrders, addFavorites } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  if (!data.length) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div>
      <div id="line2" className={scss.line2}></div>

      <div className="productLeft">
        <div className={scss.left}>
          <div className={scss.category}>
            <h2>CATEGORY</h2>
            <ul>
              <li>MALE PERFUMES</li>
              <li>FEMALE PERFUMES</li>
              <li>UNISEX</li>
            </ul>
          </div>

          <div className={scss.price}>
            <h2>BRAND</h2>
            <ul>
              <li>DIOR</li>
              <li>VERSACE</li>
              <li>PRADA</li>
              <li>TOM FORD</li>
            </ul>
          </div>

          <div className={scss.type}>
            <h2>TYPE</h2>
            <ul>
              <li>ELIXIR</li>
              <li>COLOGNE</li>
              <li>PERFUME</li>
              <li>EAU DE TOILETTE</li>
            </ul>
          </div>
        </div>

        <div className={scss.right}>
          {data.map((item) => (
            <div key={item.id}>
              <div className={scss.products}>
                <div className={scss.product_card}>
                  <img src={item.img} alt={item.name} />
                  <h4>{item.name}</h4>
                  <p>{item.price} ден.</p>

                  <button onClick={() => addOrders({ item: { ...item } })}>
                    ADD TO BASKET
                  </button>

                  <button onClick={() => addFavorites({ item: { ...item } })}>
                    ADD TO FAVORITES
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
