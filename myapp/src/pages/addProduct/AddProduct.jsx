import React, { useState } from "react";
import scss from "./AddProduct.module.scss";
import upload from "../../assets/upload.svg";
import { useProduct } from "../../context/MainContext";
const AddProduct = () => {
  const { addProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [descrip, setDescrip] = useState("");
  const [brand, setBrand] = useState("");
  const [available, setAvailable] = useState("");
  const [img, setImg] = useState("");

  const handleClick = () => {
    const newProduct = {
      name: name,
      price: price,
      descrip: descrip,
      brand: brand,
      available: available,
      img: img,
      id: Date.now(),
    };
    addProduct(newProduct);
    setName("");
    setPrice("");
    setDescrip("");
    setBrand("");
    setAvailable("");
    setImg("");
  };

  return (
    <div>
      <div className="container">
        <div className={scss.add_cards}>
          <div className={scss.add_card}>
            <div className={scss.top}>
              <h2>PRODUCT INFORMATION</h2>
            </div>

            <div className={scss.content}>
              <div className={scss.text_cont}>
                <p>PRODUCT NAME:</p>
                <p>PRODTUCT PRICE:</p>
                <p>PRODUCT DESCRIPTION:</p>
                <p>PRODUCT BRAND:</p>
                <p>NO.OF BATCHES AVAILABLE:</p>
                <p>URL IMAGE:</p>
              </div>
              <div className={scss.cont_input}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <input
                  type="text"
                  value={descrip}
                  onChange={(e) => setDescrip(e.target.value)}
                />
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
                <input
                  type="text"
                  value={available}
                  onChange={(e) => setAvailable(e.target.value)}
                />
                <input
                  type="text"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
                />
              </div>
              <div className={scss.cont_upload}>
                <h3>UPLOAD PRODUCT IMAGE:</h3>
                <img src={upload} alt="" />
                <button
                  onClick={() => {
                    handleClick();
                  }}
                >
                  PREVIEW PRODUCT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
