import { useState, useEffect } from "react";
import { gql, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const CREATE_ORDER = gql`
  mutation CreateOrder(
    $shippingAddress: String!
    $phoneNumber: String!
    $totalAmount: Float!
    $items: [OrderItemInput!]!
  ) {
    createOrder(
      shippingAddress: $shippingAddress
      phoneNumber: $phoneNumber
      totalAmount: $totalAmount
      items: $items
    ) {
      id
      status
      totalAmount
    }
  }
`;

export default function Checkout() {
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(storedCart);
  }, []);

  const grandTotal = cart.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  const [createOrder, { loading, error }] =
    useMutation(CREATE_ORDER);

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      const items = cart.map((item) => ({
        product: item.id,
        quantity: item.quantity,
        price: item.price,
      }));

      await createOrder({
        variables: {
          shippingAddress,
          phoneNumber,
          totalAmount: grandTotal,
          items,
        },
      });

      localStorage.removeItem("cart");

      alert("Order placed successfully!");

      navigate("/my-orders");
    } catch (err) {
  console.log("FULL ERROR:", err);

  if (err.graphQLErrors) {
    console.log(err.graphQLErrors);
  }

  alert(err.message);
}
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h2>Checkout</h2>

      <h3>Order Summary</h3>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #ddd",
                marginBottom: "10px",
                paddingBottom: "10px",
              }}
            >
              <h4>{item.name}</h4>

              <p>Price: KES {item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <p>
                <strong>
                  Total: KES {item.totalPrice}
                </strong>
              </p>
            </div>
          ))}

          <h3>
            Grand Total: KES {grandTotal}
          </h3>
        </>
      )}

      <form
        onSubmit={handleCheckout}
        style={{
          marginTop: "20px",
        }}
      >
        <div
          style={{
            marginBottom: "15px",
          }}
        >
          <label>Shipping Address</label>

          <br />

          <textarea
            rows="4"
            value={shippingAddress}
            onChange={(e) =>
              setShippingAddress(e.target.value)
            }
            required
            style={{
              width: "100%",
            }}
          />
        </div>

        <div
          style={{
            marginBottom: "15px",
          }}
        >
          <label>Phone Number</label>

          <br />

          <input
            type="text"
            value={phoneNumber}
            onChange={(e) =>
              setPhoneNumber(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 20px",
            cursor: "pointer",
          }}
        >
          {loading
            ? "Processing..."
            : "Place Order"}
        </button>

        {error && (
          <p
            style={{
              color: "red",
              marginTop: "10px",
            }}
          >
            {error.message}
          </p>
        )}
      </form>
    </div>
  );
}