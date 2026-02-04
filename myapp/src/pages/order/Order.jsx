import React, { useEffect, useState } from "react";
import scss from "./Order.module.scss";
import { useProduct } from "../../context/MainContext";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const { readOrders, orders, addToCheckout } = useProduct();
  const [counts, setCounts] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    readOrders();
  }, []);

  const increase = (key) => {
    setCounts((prev) => ({
      ...prev,
      [key]: (prev[key] || 1) + 1,
    }));
  };

  const decrease = (key) => {
    setCounts((prev) => ({
      ...prev,
      [key]: prev[key] > 1 ? prev[key] - 1 : 1,
    }));
  };

  const handleGoToCheckout = (order, index) => {
    const count = counts[index] || 1;
    addToCheckout({ ...order, count });
    navigate("/checkout");
  };

  return (
    <div className="container">
      <div className={scss.order}>
        <div className={scss.top}>
          <div className={scss.top_text}>
            <h2>PRODUCT</h2>
            <h2>QUANTITY</h2>
            <h2>PRICE</h2>
            <h2>ACTION</h2>
          </div>
        </div>

        {orders.map((order, index) => {
          const count = counts[index] || 1;
          return (
            <div key={index} className={scss.content}>
              <div className={scss.cont}>
                <div className={scss.product}>
                  <img src={order.item.img} alt={order.item.name} />
                  <p>{order.item.name}</p>
                </div>

                <div className={scss.shet}>
                  <button onClick={() => decrease(index)}>-</button>
                  <p>{count}</p>
                  <button onClick={() => increase(index)}>+</button>
                </div>

                <div className={scss.price}>
                  <p>{order.item.price * count} ден.</p>
                </div>

                <div className={scss.action}>
                  <button onClick={() => handleGoToCheckout(order, index)}>
                    Go to Checkout
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={scss.two_buttons}>
        <button className={scss.continue}>CONTINUE SHOPPING</button>
        <button onClick={() => navigate("/checkout")}>
          PROCEED TO CHECKOUT
        </button>
      </div>
    </div>
  );
};

export default Order;
