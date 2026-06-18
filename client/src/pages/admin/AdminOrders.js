import { gql, useMutation, useQuery } from "@apollo/client";

const GET_ORDERS = gql`
  query {
    orders {
      id
      totalAmount
      status
      shippingAddress
      phoneNumber
      createdAt

      customer {
        name
        email
      }
    }
  }
`;

const UPDATE_STATUS = gql`
  mutation UpdateOrderStatus(
    $orderId: ID!
    $status: String!
  ) {
    updateOrderStatus(
      orderId: $orderId
      status: $status
    ) {
      id
      status
    }
  }
`;

export default function AdminOrders() {
  const { data, loading, error, refetch } =
    useQuery(GET_ORDERS);

  const [updateStatus] =
    useMutation(UPDATE_STATUS);

  const handleStatusChange = async (
    orderId,
    status
  ) => {
    try {
      await updateStatus({
        variables: {
          orderId,
          status,
        },
      });

      refetch();

      alert("Status updated");
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <p>Loading orders...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manage Orders</h2>

      {data.orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <h3>
            Customer: {order.customer?.name}
          </h3>

          <p>Email: {order.customer?.email}</p>

          <p>Total: KES {order.totalAmount}</p>

          <p>Phone: {order.phoneNumber}</p>

          <p>
            Address: {order.shippingAddress}
          </p>

          <p>
            Current Status:
            <strong> {order.status}</strong>
          </p>

          <select
            value={order.status}
            onChange={(e) =>
              handleStatusChange(
                order.id,
                e.target.value
              )
            }
          >
            <option value="Pending">
              Pending
            </option>

            <option value="Processing">
              Processing
            </option>

            <option value="Shipped">
              Shipped
            </option>

            <option value="Delivered">
              Delivered
            </option>

            <option value="Cancelled">
              Cancelled
            </option>
          </select>
        </div>
      ))}
    </div>
  );
}