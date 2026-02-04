import React from "react";
import scss from "./Login.module.scss";
const Login = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.login}>
          <div className={scss.top}>
            <h2>LOG IN AS A SELLER</h2>
          </div>
          <div className={scss.content}>
            <div className={scss.user_name}>
              <h4>USERNAME</h4>
              <input type="text" />
            </div>
            <div className={scss.password}>
              <h4>PASSWORD</h4>
              <input type="password" />
            </div>
            <button>LOG IN AS A SELLER</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
