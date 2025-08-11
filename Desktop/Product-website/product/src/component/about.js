import React from "react";

function About() {
  return (
    <div className="container my-5">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center text-primary">About Us</h2>
        <p className="fs-5">
          Welcome to <strong>My Product Store</strong>! We are dedicated to providing you with the best quality products at unbeatable prices. Our mission is to make shopping easy, enjoyable, and reliable for everyone.
        </p>
        <p className="fs-5">
          Founded in 2025, our store offers a wide range of products from electronics, fashion, home decor, sports gear, and much more. We carefully select each product to ensure it meets our high standards of quality and value.
        </p>
        <p className="fs-5">
          Customer satisfaction is our top priority. We continuously strive to improve our services and offer exciting deals and offers. Thank you for choosing My Product Store as your shopping destination.
        </p>
        <p className="fs-5">
          If you have any questions or feedback, feel free to visit our <a href="/contact" className="text-decoration-none text-info">Contact page</a>.
        </p>
      </div>
    </div>
  );
}

export default About;
