import React from "react";
import "./Hero.css";
import profilna from "../../images/profilna.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/public/Edi_Djelmo_CV.pdf"; // fajl mora biti u public folderu
    link.download = "Edi-Đelmo-CV.pdf";
    link.click();
  };

  return (
    <div id="home" className="hero">
      <img src={profilna} alt="Profilna slika" className="logo" />
      <h1>
        <span>Hello! My name is Edi Đelmo. Welcome to my portfolio!</span>
      </h1>
      <div className="hero-action">
        <button className="hero-resume" onClick={downloadCV}>
          My resume
        </button>
      </div>
    </div>
  );
};

export default Hero;
