import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./component/footer";
import About from "./component/about";
import Navbar from "./component/navbar";

const productsData = [
  { id: 1, title: "Classic Leather Bag", price: 2499, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80", desc: "Premium genuine leather messenger bag with spacious compartments and elegant design.", category: "Fashion" },
  { id: 2, title: "Wireless Headphones", price: 3999, img: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=800&q=80", desc: "Noise-cancelling over-ear headphones with crystal-clear audio and 20 hours of battery.", category: "Electronics" },
  { id: 3, title: "Minimalist Watch", price: 1799, img: "https://images.unsplash.com/photo-1511389026070-a14ae610a1be?auto=format&fit=crop&w=800&q=80", desc: "Slim analogue watch with leather strap, perfect for any occasion.", category: "Accessories" },
  { id: 4, title: "Modern Table Lamp", price: 2299, img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80", desc: "LED table lamp with adjustable brightness and modern style.", category: "Home Decor" },
  { id: 5, title: "Sports Shoes", price: 2999, img: "https://images.unsplash.com/photo-1606813902914-005ec8942377?auto=format&fit=crop&w=800&q=80", desc: "Comfortable running shoes with breathable fabric and cushioned soles.", category: "Sports" },
  { id: 6, title: "Gaming Keyboard", price: 3499, img: "https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=800&q=80", desc: "RGB mechanical gaming keyboard with customizable lighting and tactile feedback.", category: "Electronics" },
  { id: 7, title: "Smartphone", price: 25999, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", desc: "Latest generation smartphone with high-resolution camera and fast performance.", category: "Electronics" },
  { id: 8, title: "Office Chair", price: 7999, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80", desc: "Ergonomic office chair with lumbar support and adjustable height.", category: "Furniture" }
];


function Home() {
  console.log("Rendering Home page");
  return (
    <div className="container-fluid p-0" style={{ backgroundColor: '#007bff' }}>
      <div className="text-center">
        <h1 
          className="display-4 fw-bold text-white d-inline-block px-4 py-2 rounded" 
           >
          Welcome to My Product Store
        </h1>
        <p className="lead text-white">
          Find the best products with amazing deals and offers!
        </p>
      </div>
      <img
        src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1920&q=80"
        alt="Store banner"
        style={{ width: "100%", height: "70vh", objectFit: "cover" }}
        className="d-block"
      />
    </div>
  );
}



function Products({ addToCart }) {
  console.log("Rendering Products page with", productsData.length, "products");
  return (
    <div className="container my-5">
      <div className="row g-4">
        {productsData.map(product => {
          console.log("Rendering product card:", product.title);
          return (
            <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img src={product.img} alt={product.title} style={{height: '200px', objectFit: 'cover'}} className="card-img-top" />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="fw-bold text-primary">₹{product.price}</p>
                  <Link className="btn btn-outline-secondary mb-2" to={`/products/${product.id}`}>View Details</Link>
                  <button className="btn btn-outline-primary mt-auto" onClick={() => { console.log("Adding to cart:", product.title); addToCart(product); }}>Add to Cart</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  console.log("ProductDetail page loaded for ID:", id);
  const product = productsData.find(p => p.id === parseInt(id));
  if (!product) {
    console.warn("Product not found for ID:", id);
    return <p className="text-center mt-5">Product not found.</p>;
  }
  console.log("Displaying details for:", product.title);
  return (
    <div className="container my-5 bg-">
      <div className="row">
        <div className="col-md-6">
          <img src={product.img} alt={product.title} className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.desc}</p>
          <p className="fw-bold text-primary">₹{product.price}</p>
          <button className="btn btn-success" onClick={() => { console.log("Adding to cart from details:", product.title); addToCart(product); }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}



function Contact() {
  console.log("Rendering Contact page");

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Email is invalid";

    if (!formData.password) tempErrors.password = "Password is required";
    else if (formData.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    if (!isLogin) {
      if (!formData.name) tempErrors.name = "Name is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (isLogin) {
        console.log("Logging in with:", formData);
        alert(`Logged in as ${formData.email}`);
      } else {
        console.log("Registering with:", formData);
        alert(`Registered ${formData.name} with email ${formData.email}`);
      }
      setFormData({ email: "", password: "", name: "" });
      setErrors({});
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "450px" }}>
      <h2 className="mb-4">{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        {!isLogin && (
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.name}</div>
          </div>
        )}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.password}</div>
        </div>
        <button type="submit" className="btn btn-primary w-100">
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <hr />
      <p className="text-center">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          className="btn btn-link p-0"
          onClick={() => {
            setIsLogin(!isLogin);
            setErrors({});
            setFormData({ email: "", password: "", name: "" });
          }}
        >
          {isLogin ? "Register here" : "Login here"}
        </button>
      </p>
    </div>
  );
}



export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    console.log("Cart before adding:", cart);
    setCart([...cart, product]);
    console.log("Cart after adding:", [...cart, product]);
  };

  console.log("Rendering App with cart size:", cart.length);

  return (
    <Router>
      <Navbar cartCount={cart.length} />
    
      <Routes>
        <Route path="/" element={<Home />} />
       
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/products/:id" element={<ProductDetail addToCart={addToCart} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    <About/>
      <Footer/>
    </Router>
  
  );

  }


