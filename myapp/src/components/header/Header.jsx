import React from "react";
import scss from "./Header.module.scss";
import logo from "../../assets/enscent-logo__1_-removebg-preview 1.png";
import user from "../../assets/user.svg";
import heart from "../../assets/heart.svg";
import shop from "../../assets/shopping-cart.svg";
import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div id="header">
      <div className="container">
        <div className={scss.header}>
          <img className={scss.logo} src={logo} alt="" />
          <div className={scss.navlink}>
            <NavLink to="/" className={scss.nav}>
              <h5>HOME</h5>
            </NavLink>
            <NavLink to="/product" className={scss.nav}>
              <h5>PRODUCTS</h5>
            </NavLink>
            <NavLink to="/about" className={scss.nav}>
              <h5>ABOUT</h5>
            </NavLink>
            <NavLink to="/addProduct" className={scss.nav}>
              <h5>ADD</h5>
            </NavLink>
          </div>

          <div className={scss.nav_img}>
            <NavLink to="/login" className={scss.nav}>
              <img src={user} alt="" />{" "}
            </NavLink>
            <NavLink to="/favorites" className={scss.nav}>
              <img src={heart} alt="" />
            </NavLink>
            <NavLink to="/order" className={scss.nav}>
              <img src={shop} alt="" />
            </NavLink>
          </div>
        </div>
      </div>
      <div className={scss.line}></div>
    </div>
  );
};

export default Header;
