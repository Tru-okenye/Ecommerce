import { gql, useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { useState } from "react";

const GET_PRODUCT = gql`
  query ($id: ID!) {
    product(id: $id) {
      id
      name
      description
      price
      image
      stock
      category {
        name
      }
    }
  }
`;

export default function ProductDetails() {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_PRODUCT, {
    variables: { id },
  });

  const [quantity, setQuantity] = useState(1);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading product</p>;

  const p = data.product;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex((item) => item.id === p.id);

    if (existingIndex !== -1) {
      // update quantity if product already exists
      cart[existingIndex].quantity += quantity;

      cart[existingIndex].totalPrice =
        cart[existingIndex].quantity * cart[existingIndex].price;
    } else {
      cart.push({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        quantity: quantity,
        totalPrice: p.price * quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{p.name}</h2>

      <img src={p.image} width="300" alt={p.name} />

      <p>{p.description}</p>
      <p>Price: KES {p.price}</p>
      <p>Stock: {p.stock}</p>
      <p>Category: {p.category?.name}</p>

      {/* Quantity Selector */}
      <div style={{ marginTop: "10px" }}>
        <label>Quantity: </label>

        <input
          type="number"
          min="1"
          max={p.stock}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>

      {/* Add to Cart */}
      <button onClick={addToCart} style={{ marginTop: "10px" }}>
        Add to Cart
      </button>
    </div>
  );
}