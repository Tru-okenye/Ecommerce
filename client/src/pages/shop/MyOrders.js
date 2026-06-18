import { gql, useQuery } from "@apollo/client";

const GET_MY_ORDERS = gql`
  query {
    myOrders {
      id
      totalAmount
      status
      shippingAddress
      phoneNumber
      createdAt
    }
  }
`;

export default function MyOrders() {
  const { data, loading, error } = useQuery(GET_MY_ORDERS);

  if (loading) return <p>Loading orders...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {data.myOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        data.myOrders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <p>
              <strong>Order ID:</strong> {order.id}
            </p>

            <p>
              <strong>Total:</strong> KES {order.totalAmount}
            </p>

            <p>
              <strong>Status:</strong> {order.status}
            </p>

            <p>
              <strong>Phone:</strong> {order.phoneNumber}
            </p>

            <p>
              <strong>Address:</strong> {order.shippingAddress}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}