import React, { useState } from "react";

// Test data - Do not modify
const items = [
  { id: 1, name: "T-shirt", price: 20, onSale: true },
  { id: 2, name: "Jeans", price: 50, onSale: false },
  { id: 3, name: "Socks", price: 5, onSale: true },
  { id: 4, name: "Hat", price: 15, onSale: false },
  { id: 5, name: "Shoes", price: 65, onSale: true },
];

function App() {
  const [showSaleOnly, setShowSaleOnly] = useState(false);

  const visibleItems = showSaleOnly
    ? items.filter((item) => item.onSale)
    : items;

  return (
    <div stye={{ padding: "10px" }}>
      <h1>Shopping Cart</h1>

      <button
        onClick={() => setShowSaleOnly(!showSaleOnly)}
        style={{
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "16px 28px",
          fontSize: "20px",
          cursor: "pointer",
          marginBottom: "16px",
        }}
      >
        {showSaleOnly ? "Show All Items" : "Show Sale Items Only"}
      </button>

      {visibleItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #555",
            borderRadius: "6px",
            padding: "24px 30px",
            marginBottom: "16px",
            fontSize: "22px",
          }}
        >
          <span>
            {item.name}
            {item.onSale && (
              <span
                style={{
                  background: 'red',
                  color: 'white',
                  borderRadius: '4px',
                  padding: '6px 14px',
                  marginLeft: '12px',
                  fontSize: '20px',
                }}
              >
                On Sale!
              </span>
            )}
            </span>
            <strong>${item.price}</strong>
        </div>
      ))}
    </div>
  );
}

export default App;
