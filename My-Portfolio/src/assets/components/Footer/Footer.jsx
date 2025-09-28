import React from "react";
import "./Footer.css";
import imeIcon from "../../images/ime.png";
import emailIcon from "../../images/mail_icon.svg";
const Footer = () => {
  return (
    <div id="footer" className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={imeIcon} alt="Logo" />

          <p>Let’s connect! Reach out on LinkedIn or send me an email.</p>
        </div>

        <div className="footer-top-right">
          <div className="footer-email">
            <img src={emailIcon} alt="Email Icon" />
            <input type="email" placeholder="Enter Your Email" />
          </div>
          <div className="footer-subscribe">
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p>© 2025 Edi Đelmo. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
