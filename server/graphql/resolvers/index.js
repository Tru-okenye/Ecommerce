const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
const Product = require("../../models/Product");
const Category = require("../../models/Category");
const Order = require("../../models/Order");

const resolvers = {
      Query: {
        hello: () => "Server running",
          users: async (_, __, context) => {
          if (!context.user) {
            throw new Error("Not authenticated");
          }

      return await User.find();
    },

    products: async () => {
      return await Product.find()
        .populate("createdBy")
        .populate("category");
    },

    product: async (_, { id }) => {
      return await Product.findById(id)
        .populate("createdBy")
        .populate("category");
    },
    categories: async () => {
      return await Category.find();
    },

    category: async (_, { id }) => {
      return await Category.findById(id);
    },

    

    orders: async (_, __, context) => {
        if (!context.user) {
          throw new Error("Not authenticated");
        }

        const user = await User.findById(
          context.user.id
        );

        if (user.role !== "admin") {
          throw new Error("Not authorized");
        }

        return await Order.find()
          .populate("customer")
          .populate("items.product");
      },

      myOrders: async (_, __, context) => {
      if (!context.user) {
        throw new Error("Not authenticated");
      }

      return await Order.find({
        customer: context.user.id,
      })
        .populate("items.product")
        .populate("customer");
    },


  },

  Mutation: {

    register: async (_, args) => {
        const existingUser = await User.findOne({ email: args.email });

          if (existingUser) {
            throw new Error("User already exists");
          }

      const hashedPassword = await bcrypt.hash(args.password, 10);

      const user = await User.create({
        name: args.name,
        email: args.email,
        password: hashedPassword
      });

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
    },

    login: async (_, args) => {

      const user = await User.findOne({
        email: args.email
      });

      if (!user) {
        throw new Error("User not found");
      }

      const valid = await bcrypt.compare(
        args.password,
        user.password
      );

      if (!valid) {
        throw new Error("Invalid password");
      }

      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
    },

  addProduct: async (_, args, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const user = await User.findById(context.user.id);

    if (user.role !== "admin") {
      throw new Error("Not authorized");
    }

    const product = await Product.create({
      name: args.name,
      description: args.description,
      price: args.price,
      image: args.image,
      category: args.category, 
      stock: args.stock,
      createdBy: context.user.id
    });

    await product.populate("category");
await product.populate("createdBy");

return product;
},

updateProduct: async (_, args, context) => {
  if (!context.user) {
    throw new Error("Not authenticated");
  }

  const user = await User.findById(context.user.id);

  if (user.role !== "admin") {
    throw new Error("Not authorized");
  }

    const updatedProduct = await Product.findByIdAndUpdate(
      args.id,
      {
        name: args.name,
        description: args.description,
        price: args.price,
        image: args.image,
        category: args.category,
        stock: args.stock,
      },
      { new: true }
    )
      .populate("category")
      .populate("createdBy");

    return updatedProduct;
  },

  deleteProduct: async (_, { id }, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const user = await User.findById(context.user.id);

    if (user.role !== "admin") {
      throw new Error("Not authorized");
    }

    await Product.findByIdAndDelete(id);

    return "Product deleted successfully";
  },

  addCategory: async (_, { name }, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const user = await User.findById(context.user.id);

    if (user.role !== "admin") {
      throw new Error("Not authorized");
    }

    const existing = await Category.findOne({ name });

    if (existing) {
      throw new Error("Category already exists");
    }

    const category = await Category.create({ name });

    return category;
  },

    deleteCategory: async (_, { id }, context) => {
      if (!context.user) {
        throw new Error("Not authenticated");
      }

      const user = await User.findById(context.user.id);

      if (user.role !== "admin") {
        throw new Error("Not authorized");
      }

      await Category.findByIdAndDelete(id);

      return "Category deleted successfully";
    },
   createOrder: async (
    _,
    {
      shippingAddress,
      phoneNumber,
      totalAmount,
      items
    },
    context
  ) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

  const order = await Order.create({
    customer: context.user.id,
    items,
    totalAmount,
    shippingAddress,
    phoneNumber,
  });

  return await Order.findById(order._id)
    .populate("customer")
    .populate("items.product");
},

    updateOrderStatus: async (
        _,
        { orderId, status },
        context
      ) => {
        if (!context.user) {
          throw new Error("Not authenticated");
        }

        const user = await User.findById(
          context.user.id
        );

        if (user.role !== "admin") {
          throw new Error("Not authorized");
        }

      return await Order.findByIdAndUpdate(
        orderId,
        { status },
        { new: true }
      );
    },
  }
};

module.exports = resolvers;