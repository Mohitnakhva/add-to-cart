import React, { useState, useEffect } from 'react';
        // Make sure this file contains your styles including .product-container

const Home = () => {
  const [products, setProducts] = useState([]);
  const [card, setCard] = useState(JSON.parse(localStorage.getItem("cartdata")) || []);
  const [category, setCategory] = useState('all');

  // Handle add to cart
  function handleClick(item) {
    setCard([item, ...card]);
    alert("You added the product successfully");
  }

  // Store cart in localStorage
  useEffect(() => {
    localStorage.setItem("cartdata", JSON.stringify(card));
  }, [card]);

  // Fetch products
  useEffect(() => {
    let url = "https://fakestoreapi.com/products";
    if (category !== 'all') {
      url = `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((res) => {
        setProducts(res);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [category]);

  // Available categories
  const categories = [
    { label: "All", value: "all" },
    { label: "Men's Clothing", value: "men's clothing" },
    { label: "Women's Clothing", value: "women's clothing" },
  ];

  return (
    <>
      <div className="main justify-content-center p-5">
        <h1 className='hh1 text-white'>Products</h1>

        {/* Category Buttons */}
        <div className="category-filter text-center mb-4">
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`btn mx-2 ${category === cat.value ? 'btn-success' : 'btn-outline-light'}`}
              onClick={() => setCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product List with fixed minHeight */}
        <div className='row g-3 p-5 product-container'>
          {products && products.map((item) => {
            return (
              <div
                key={item.id}
                className="card m-4 col-3"
                style={{ border: "1px solid black", height: "380px", backgroundColor: "black" }}
              >
                <h2 style={{ fontFamily: "sans-serif", fontWeight: "bold", color: "whitesmoke" }}>
                  {item.title.slice(0, 10)}...
                </h2>
                <div>
                  <img
                    className="imgcart"
                    src={item.image}
                    alt={item.title}
                    height={"200px"}
                    style={{ display: "block" }}
                    width={"100%"}
                  />
                </div>
                <p style={{ fontFamily: "fantasy", fontWeight: "bold", fontSize: "24px" }}>
                  $ {item.price}
                </p>
                <a
                  href="#"
                  className="btn btn-primary"
                  style={{ width: "70%" }}
                  onClick={() => handleClick(item)}
                >
                  ADD TO CART <i className="fa-solid fa-cart-shopping"></i>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
