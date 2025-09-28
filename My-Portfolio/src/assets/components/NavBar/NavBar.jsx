import React from "react";
import "./NavBar.css";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menuOpenIcon from "../../images/menu_open.svg";
import menuCloseIcon from "../../images/menu_close.svg";

import logo from "../../images/ime.png";
import underline from "../../images/underline.svg";
const NavBar = () => {
  const [menu, setMenu] = React.useState("home");
const menuRef = React.useRef();
const openMenu = () => {
  menuRef.current.style.right = "0";
}
const closeMenu = () => {
  menuRef.current.style.right = "-350px";
}
  return (
    <div className="navbar">
      <img src={logo} alt="Slika Imena" className="nav-logo" />
      <img src={menuOpenIcon} alt="" className="nav-mob-open" onClick={openMenu}/>
      <ul ref={menuRef} className="nav-menu">
        <img src={menuCloseIcon} alt="" className="nav-mob-close"  onClick={closeMenu}/>
        <li>
          <AnchorLink className="anchor-link" href="#home">
            <p onClick={() => setMenu("home")}>Home</p>
            {menu === "home" ? <img src={underline} alt="" /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#about">
            <p onClick={() => setMenu("about")}>About me</p>
            {menu === "about" ? <img src={underline} alt="" /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#softSkills">
            <p onClick={() => setMenu("softSkills")}>Soft Skills</p>
            {menu === "softSkills" ? <img src={underline} alt="" /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#success">
            <p onClick={() => setMenu("success")}>My Success </p>
            {menu === "success" ? <img src={underline} alt="" /> : <></>}
          </AnchorLink>
        </li>
          <li>
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            <p onClick={() => setMenu("contact")}>Contact </p>
            {menu === "contact" ? <img src={underline} alt="" /> : <></>}
          </AnchorLink>
        </li>
      </ul>

      <div className="nav-connect">
        <AnchorLink className="anchor-link" offset={50} href="#contact">
          Connect with me
        </AnchorLink>
      </div>
    </div>
  );
};

export default NavBar;
