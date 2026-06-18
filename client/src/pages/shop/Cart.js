import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
export default function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Save cart to localStorage helper
  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Increase quantity
  const increaseQty = (id) => {
    const updated = cart.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + 1;
        return {
          ...item,
          quantity: newQty,
          totalPrice: newQty * item.price,
        };
      }
      return item;
    });

    updateCart(updated);
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    const updated = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity - 1;

          if (newQty < 1) return null;

          return {
            ...item,
            quantity: newQty,
            totalPrice: newQty * item.price,
          };
        }
        return item;
      })
      .filter(Boolean);

    updateCart(updated);
  };

  // Remove item
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    updateCart(updated);
  };

  // Grand total
  const grandTotal = cart.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                marginBottom: "15px",
                borderBottom: "1px solid #ccc",
                paddingBottom: "10px",
              }}
            >
              <img src={item.image} width="80" alt={item.name} />

              <div style={{ flex: 1 }}>
                <h4>{item.name}</h4>
                <p>Price: KES {item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p><b>Total: KES {item.totalPrice}</b></p>
              </div>

              <div>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}

          {/* GRAND TOTAL */}
          <h3>Grand Total: KES {grandTotal}</h3>

          {/* <button
            style={{
              marginTop: "10px",
              padding: "10px 15px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Checkout
          </button> */}

              <Link to="/checkout">
      <button>Proceed To Checkout</button>
    </Link>
        </>
      )}
    </div>
  );
}