import React, { useMemo, useState } from "react";
import scss from "./Checkout.module.scss";
import { useProduct } from "../../context/MainContext";

const Checkout = () => {
  const [delivery, setDelivery] = useState("free");

  const shippingPrice = delivery === "home" ? 10 : 0;
  const { checkoutItems } = useProduct();

  const subtotal = useMemo(() => {
    return checkoutItems.reduce(
      (acc, el) => acc + el.item.price * (el.count || 1),
      0
    );
  }, [checkoutItems]);

  const total = subtotal + shippingPrice;

  return (
    <div className={scss.checkout}>
      <div className={scss.products}>
        {checkoutItems.map((item) => (
          <div key={item.item.id} className={scss.product}>
            <img src={item.item.img} alt={item.item.name} />
            <span>{item.item.name}</span>
            <b>{item.item.price * (item.count || 1)} ден.</b>
          </div>
        ))}
      </div>

      <div className={scss.payment}>
        <div className={scss.left}>
          <h2>PAYMENT DETAILS</h2>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="E-mail address" />
          <input type="text" placeholder="Card Number" />
          <input type="text" placeholder="MM / YY / CVC" />
        </div>

        <div className={scss.right}>
          <h3>Shipping Method</h3>

          <label>
            <input
              type="radio"
              checked={delivery === "free"}
              onChange={() => setDelivery("free")}
            />
            Pick up in Post Office <span>FREE</span>
          </label>

          <label>
            <input
              type="radio"
              checked={delivery === "home"}
              onChange={() => setDelivery("home")}
            />
            At Home Delivery <span>10$</span>
          </label>

          <div className={scss.summary}>
            <p>
              Subtotal <span>{subtotal} ден</span>
            </p>
            <p>
              Shipping <span>{shippingPrice} ден</span>
            </p>
            <hr />
            <p className={scss.total}>
              Total <span>{total} ден</span>
            </p>
          </div>

          <button className={scss.pay}>PAY NOW</button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
