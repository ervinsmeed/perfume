import React from "react";
import scss from "./Home.module.scss";

import robo from "../../assets/paco-rabanne-phantom-edt-1-removebg-preview 1.png";
import tom from "../../assets/375x500 7.png";
import dior from "../../assets/dior-sauvage-edt-1-removebg-preview 1.png";
import noir from "../../assets/tom-ford-noir-edp-1-removebg-preview 1.png";

import { useProduct } from "../../context/MainContext";
import Footer from "../../components/footer/Footer";

const images = [robo, tom, dior, noir];

const Home = () => {
  const { data } = useProduct();

  return (
    <div>
      <div id="new">
        <div className={scss.new}>
          <div className={scss.line}></div>
          <h2>NEW IN ENSCENT</h2>
          <div className={scss.line}></div>
        </div>
      </div>

      <div className="container">
        <div className={scss.home_cards}>
          {data.slice(0, 4).map((item, idx) => (
            <div key={item.id ?? idx} className={scss.perfume_card}>
              <img src={images[idx]} alt={item.name} />

              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
