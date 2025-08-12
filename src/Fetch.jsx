import { useState, useEffect } from "react";

function Fetch() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortType, setSortType] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(true);

  const API = "https://fakestoreapi.com/products";

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(API);
      const result = await res.json();
      setData(result);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  const categoty = [...new Set(data.map((i) => i.category))];

  const searchingAndSorting = data
    .filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (item) => selectedCategory === "" || selectedCategory === item.category
    )
    .sort((a, b) => {
      if (sortType === "increment") {
        return a.price - b.price;
      } else if (sortType === "decrement") {
        return b.price - a.price;
      } else if (sortType === "Alphabetical") {
        return a.title.localeCompare(b.title);
      } else if (sortType === "Reverse alphabetical") {
        return b.title.localeCompare(a.title);
      } else {
        return 0;
      }
    });

  const addToCard = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Fetched Prodict</h1>
      <button onClick={fetchData}>Fetch Again</button>

      {/* Search option */}
      <input
        type="text"
        name=""
        id=""
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Drop down filter option */}
      <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
        <option value="">Filter</option>
        <option value="increment">Low to High</option>
        <option value="decrement">High to Low</option>
        <option value="Alphabetical">A to Z</option>
        <option value="Reverse alphabetical">Z to A</option>
      </select>

      {/* Drop down category option */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="">All Category</option>
        {categoty.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {/* Cart Section */}
      <button onClick={() => setShowCart(!showCart)}>
        {" "}
        <h2> Cart {cart.length} Items</h2>
      </button>

      {showCart ? (
        ""
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
              }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />
              <h3>{item.title}</h3>
              <p>${item.price}</p>
              <p>{item.category}</p>
              <h4>Quantity: {item.quantity}</h4>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}

      {/* Actual data  */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {isLoading ? (
          <h1>Loading....</h1>
        ) : (
          searchingAndSorting.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
              }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />
              <h3>{item.title}</h3>
              <p>${item.price}</p>
              <p>{item.category}</p>
              <button onClick={() => addToCard(item)}>Add to cart</button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Fetch;
