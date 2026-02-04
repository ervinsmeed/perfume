import React from "react";
import scss from "./Footer.module.scss";
import insta from "../../assets/ph_instagram-logo.svg";
import facebook from "../../assets/Vector (2).svg";
const Footer = () => {
  return (
    <div id="footer">
      <div className="container">
        <div className={scss.footer}>
          <div className={scss.foot_left}>
            <h3>OFFERS AND TRENDS</h3>
            <h2>Newsletter Application</h2>
            <p>
              Enter your email address and let us notify you <br /> about news
              and discounts...
            </p>
            <div className={scss.sign_up}>
              <input type="text" name="" id="" />
              <button>SIGN UP</button>
            </div>
          </div>
          <div className={scss.foot_right}>
            <h3>STAY UP TO DATE</h3>
            <h2>Follow Us</h2>
            <p>
              Become part of our friends on social networks and find out first
              about the discounts and novelties that we announce...
            </p>
            <div className={scss.social}>
              <img src={insta} alt="" />
              <img src={facebook} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
