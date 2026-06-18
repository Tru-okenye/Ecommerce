import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductsAdmin from "./pages/admin/ProductsAdmin";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import AddCategory from "./pages/admin/AddCategory";
import "./styles/auth.css";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/shop/Products";
import ProductDetails from "./pages/shop/ProductDetails";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import MyOrders from "./pages/shop/MyOrders";
import AdminOrders from "./pages/admin/AdminOrders";

function App() {
  return (
    <BrowserRouter>
          <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                 <Route
                path="/admin/add-category"
                element={
                  <ProtectedRoute>
                    <AddCategory />
                  </ProtectedRoute>
                }
                />

                <Route
                path="/admin/products"
                element={
                  <ProtectedRoute>
                    <ProductsAdmin />
                  </ProtectedRoute>
                }
                />


              <Route
                path="/admin/products/new"
                element={
                  <ProtectedRoute>
                    <AddProduct />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/products/edit/:id"
                element={
                  <ProtectedRoute>
                    <EditProduct />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <ProtectedRoute>
                    <AdminOrders />
                  </ProtectedRoute>
                }
              />
              {/* SHOP ROUTES */}
              <Route path="/" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route
                path="/checkout"
                element={
                    <Checkout />
                }
              />

                  <Route
              path="/my-orders"
              element={
                <ProtectedRoute>
                  <MyOrders />
                </ProtectedRoute>
              }
            />
            </Routes>
    </BrowserRouter>
  );
}

export default App;