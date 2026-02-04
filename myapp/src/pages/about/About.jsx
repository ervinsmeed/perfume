import React from "react";
import scss from "./About.module.scss";
const About = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.about_cards}>
          <div className={scss.about_card}>
            <h1>About us</h1>
            <p>
              Welcome to our company! We are dedicated to providing high-quality
              services and products to meet our clients' needs.
            </p>
            <p>
              Our team consists of experienced professionals who share a common
              goal: to offer innovative solutions and ensure exceptional
              service.
            </p>
          </div>
          <div className={scss.about_card}>
            <h2>Our Mission</h2>
            <div className={scss.line}></div>
            <p>
              We believe in building long-term relationships with our clients by
              delivering reliable and effective solutions. Our mission is to be
              a leader in our industry and to inspire others to grow.
            </p>
          </div>
          <div className={scss.about_card}>
            <h2>Our Values</h2>
            <div className={scss.line}></div>

            <span>
              Quality: <p>We strive for excellence in everything we do.</p>
            </span>
            <span>
              Innovation:{" "}
              <p>We value creative ideas and technological advancements.</p>
            </span>
            <span>
              Trust: <p>We base our work on honesty and transparency.</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
