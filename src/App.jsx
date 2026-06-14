import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marguee";
import CategoryFilter from "./components/CategoryFilter";
import ProductsGrid from "./components/ProductsGrid";
import CartSidebar from "./components/CartSidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Product from "./pages/Product";
import Footer from "./components/Footer";
import UserDashboard from "./pages/UserDashboard";
import AccountDashboard from "./pages/AccountDashboard";
import ProductDetail from "./pages/ProductDetail";  
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Trending from "./pages/Trending";
import NewDrop from "./pages/NewDrop";
import Sale from "./pages/Sale";
import Checkout from "./pages/Checkout";

function App() {
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };
  return (
    <>
      <Navbar cartCount={cart.reduce((s, i) => s + i.qty, 0)} onCartClick={() => setCartOpen(true)} />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Marquee />
              <CategoryFilter current={category}  onChange={setCategory}/>
              <ProductsGrid category={category} onAddToCart={addToCart} />
            </>
        }/>
        <Route path="/trending" element={<Trending />} />
        <Route path="/new-drops" element={<NewDrop />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard/>
          </ProtectedRoute>
        }/>
        <Route path="/account" element={
          <ProtectedRoute>
            <AccountDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } />
        <Route path="/cart" element={<CartSidebar open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onRemove={(id) =>
          setCart(cart.filter((item) => item.id !== id))
        }/>
        } />
        <Route path="/checkout" element={
          <Checkout cart={cart} />
        } />
      </Routes>
      <CartSidebar open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onRemove={(id) =>
        setCart(cart.filter((item) => item.id !== id))
      }/>
      <Footer />
    </>
  );
}
export default App;
