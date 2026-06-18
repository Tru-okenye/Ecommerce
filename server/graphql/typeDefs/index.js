const { gql } = require("apollo-server-express");
//everything inside the backticks is a graphql syntax not JavaScript
//authpayload is returned when someone logins in or registers
//type → used for OUTPUT
//input → used for INPUT
//query-read data
//mutation- change data
const typeDefs = gql`

  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }
  type Category {
  id: ID!
  name: String!
  createdAt: String
  updatedAt: String
}
  type Product {
    id: ID!
    name: String!
    description: String!
    price: Float!
    image: String!
    category: Category!
    stock: Int!
    createdBy: User
    createdAt: String
    updatedAt: String
  }

  input OrderItemInput {
  product: ID!
  quantity: Int!
  price: Float!
}

type OrderItem {
  product: Product
  quantity: Int
  price: Float
}


type Order {
  id: ID!
  customer: User
  items: [OrderItem]
  totalAmount: Float
  shippingAddress: String
  phoneNumber: String
  status: String
  createdAt: String
}

    type Query {
    hello: String
    users: [User]
    products: [Product]
    product(id: ID!): Product
    categories: [Category]
    category(id: ID!): Category
    orders: [Order]
    myOrders: [Order]
  }

  type Mutation {
    register(
      name: String!,
      email: String!,
      password: String!
    ): AuthPayload

    login(
      email: String!,
      password: String!
    ): AuthPayload

      addProduct(
      name: String!,
      description: String!,
      price: Float!,
      image: String!,
      category: ID!,
      stock: Int!
    ): Product

      updateProduct(
      id: ID!
      name: String
      description: String
      price: Float
      image: String
      category: ID
      stock: Int
    ): Product

    deleteProduct(id: ID!): String

    addCategory(name: String!): Category
    deleteCategory(id: ID!): String

    
    createOrder(
      shippingAddress: String!
      phoneNumber: String!
      totalAmount: Float!
      items: [OrderItemInput!]!
    ): Order

    updateOrderStatus(
      orderId: ID!
      status: String!
    ): Order
  }
`;

module.exports = typeDefs;