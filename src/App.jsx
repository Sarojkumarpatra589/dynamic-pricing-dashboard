import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


function App() {
  const products = [
    { id: 1, name: "Basic Plan", price: 1000, discount: 0, premium: false },
    { id: 2, name: "Pro Plan", price: 2000, discount: 20, premium: true },
    { id: 3, name: "Enterprise Plan", price: 5000, discount: 30, premium: true },
    { id: 4, name: "Custome Plan", price: 50000, discount: 10, premium: false },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-primary text-center mb-4">
        💰 Dynamic Pricing Dashboard
      </h2>

      {products.map((product) => {
        // Inline calculation
        const discountedPrice =
          product.price - (product.price * product.discount) / 100;

        return (
          <div
            key={product.id}
            className={`card p-3 shadow-sm mb-3 
              ${product.premium ? "border-warning" : ""}
              ${product.discount > 0 ? "border-success" : ""}`}
          >
            <h5 className="fw-bold">
              {product.name}

              {/* Conditional badges */}
              {product.discount > 0 && (
                <span className="badge bg-success ms-2">On Sale</span>
              )}

              {product.premium && (
                <span className="badge bg-warning text-dark ms-2">
                  Premium
                </span>
              )}
            </h5>

            {/* Price section */}
            <p className="fs-5 mb-1">
              ₹{discountedPrice}

              {product.discount > 0 && (
                <span className="text-muted text-decoration-line-through ms-2">
                  ₹{product.price}
                </span>
              )}
            </p>

            <p className="mb-0">
              Discount: <strong>{product.discount}%</strong>
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default App;

