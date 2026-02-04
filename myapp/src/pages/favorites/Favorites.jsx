import React, { useEffect } from "react";
import scss from "./Favorites.module.scss";
import { useProduct } from "../../context/MainContext";

const Favorites = () => {
  const { favorites, readFavorites, deleteFavorites, addOrders } = useProduct();

  useEffect(() => {
    readFavorites();
  }, []);

  if (!favorites || !favorites.length) {
    return <h2 className={scss.empty}>No favorites yet 💔</h2>;
  }

  const handleAddToCart = (fav) => {
    if (!fav.item) return;
    addOrders({ item: { ...fav.item } });
    deleteFavorites(fav.id);
  };

  return (
    <div className="container">
      <h2 className={scss.title}>My Favorites</h2>

      <div className={scss.grid}>
        {favorites.map((fav, index) => (
          <div key={index} className={scss.card}>
            <img src={fav.item?.img} alt={fav.item?.name || "product"} />
            <h4>{fav.item?.name || "Unnamed"}</h4>
            <p>{fav.item?.price || 0} ден.</p>

            <div className={scss.buttons}>
              <button
                className={scss.cart}
                onClick={() => handleAddToCart(fav)}
              >
                Add to cart
              </button>

              <button
                className={scss.remove}
                onClick={() => deleteFavorites(fav.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
