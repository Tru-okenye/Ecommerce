import { gql, useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const GET_PRODUCTS = gql`
  query {
    products {
      id
      name
      price
      image
      stock
      category {
        name
      }
    }
  }
`;

export default function Products() {
  const { data, loading, error } = useQuery(GET_PRODUCTS);
  const navigate = useNavigate();

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error loading products</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {data.products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              width: "200px",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/product/${p.id}`)}
          >
            <img
              src={p.image}
              alt={p.name}
              width="100%"
              height="120px"
              style={{ objectFit: "cover" }}
            />

            <h4>{p.name}</h4>
            <p>KES {p.price}</p>
            <p>{p.category?.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}