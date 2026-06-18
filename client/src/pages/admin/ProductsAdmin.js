import { gql, useQuery, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const GET_PRODUCTS = gql`
  query {
    products {
      id
      name
      image
      price
      stock

      category {
        name
      }
    }
  }
`;

const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;

export default function ProductsAdmin() {
  const navigate = useNavigate();

  const { data, loading, error, refetch } = useQuery(GET_PRODUCTS);
  const [deleteProduct] = useMutation(DELETE_PRODUCT);

  const handleDelete = async (id) => {
    await deleteProduct({ variables: { id } });
    refetch();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products Admin</h2>

      <button onClick={() => navigate("/admin/products/new")}>
        Add Product
      </button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.products.map((p) => (
            <tr key={p.id}>
                <td>
                <img
                  src={p.image}
                  alt={p.name}
                  width="80"
                  height="80"
                  style={{
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />
              </td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
              <td>{p.category?.name}</td>

              <td>
                <button onClick={() => navigate(`/admin/products/edit/${p.id}`)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}