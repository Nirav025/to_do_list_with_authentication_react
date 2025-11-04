import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Developed by <span className="dev-name">Nirav</span>
      </p>
    </footer>
  );
};

export default Footer;
