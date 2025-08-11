import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-1">&copy; {new Date().getFullYear()} My Product Store. All rights reserved.</p>
        <div>
          <a href="#!" className="text-light me-3" aria-label="Facebook">
            <i className="bi bi-facebook"></i> Facebook
          </a>
          <a href="#!" className="text-light me-3" aria-label="Twitter">
            <i className="bi bi-twitter"></i> Twitter
          </a>
          <a href="#!" className="text-light" aria-label="Instagram">
            <i className="bi bi-instagram"></i> Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
