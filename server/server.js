require("dotenv").config();

const express = require("express");//creates backend server
const cors = require("cors"); //allows frontend  to access backend

const { ApolloServer } = require("apollo-server-express");  //connects GraphQL with Express

const connectDB = require("./config/db"); //connects MongoDB
const auth = require("./middleware/auth"); // checks JWT token

const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./graphql/resolvers");
const uploadRoutes = require("./routes/upload");
const app = express();

app.use(cors());  //allows frontend apps to call the backend.
app.use("/api", uploadRoutes);

connectDB(); //app connected to mongoDB

async function startServer() {

  // GraphQL is configured
  //Context is data shared across ALL resolvers.
  const server = new ApolloServer({
    typeDefs,
    resolvers,
     context: ({ req }) => {
      //reads token sent from frontend, verifies token, returns user ID
    const user = auth(req);
    //attach user to context
    return { user };
  }
  });
//initializes GraphQL engine.
  await server.start();

// Attach GraphQL to Express
  server.applyMiddleware({ app });
// starts backend server.
  const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
}

startServer();