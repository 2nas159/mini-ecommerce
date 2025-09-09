import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/Login/page"
import Register from "./pages/Register/page"
import Home from "./pages/Home/page"
import Navbar from "./components/Navbar"
import Products from "./pages/Products/page"
import Men from "./pages/Products/Men/page"
import Women from "./pages/Products/Women/page"
import Kids from "./pages/Products/Kids/page"
import MenTShirts from "./pages/Products/Men/TShirts/page"
import MenShirts from "./pages/Products/Men/Shirts/page"
import MenJeans from "./pages/Products/Men/Jeans/page"
import MenShoes from "./pages/Products/Men/Shoes/page"
import WomenDresses from "./pages/Products/Women/Dresses/page"
import WomenTops from "./pages/Products/Women/Tops/page"
import WomenSkirts from "./pages/Products/Women/Skirts/page"
import WomenShoes from "./pages/Products/Women/Shoes/page"
import KidsTShirts from "./pages/Products/Kids/TShirts/page"
import KidsDresses from "./pages/Products/Kids/Dresses/page"
import KidsJeans from "./pages/Products/Kids/Jeans/page"
import KidsShoes from "./pages/Products/Kids/Shoes/page"
import ProductDetail from "./pages/ProductDetail/page"
import Cart from "./pages/Cart/page"
import Admin from "./pages/Admin/page"
import { AuthProvider } from "./contexts/AuthContext"
import { RequireGuest, RequireAuth } from "./components/ProtectedRoute"
import Footer from "./components/Footer"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={
            <RequireGuest>
              <Login />
            </RequireGuest>
          } />
          <Route path="/register" element={
            <RequireGuest>
              <Register />
            </RequireGuest>
          } />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          
          {/* Men Routes */}
          <Route path="/products/men" element={<Men />} />
          <Route path="/products/men/t-shirts" element={<MenTShirts />} />
          <Route path="/products/men/shirts" element={<MenShirts />} />
          <Route path="/products/men/jeans" element={<MenJeans />} />
          <Route path="/products/men/shoes" element={<MenShoes />} />
          
          {/* Women Routes */}
          <Route path="/products/women" element={<Women />} />
          <Route path="/products/women/dresses" element={<WomenDresses />} />
          <Route path="/products/women/tops" element={<WomenTops />} />
          <Route path="/products/women/skirts" element={<WomenSkirts />} />
          <Route path="/products/women/shoes" element={<WomenShoes />} />
          
          {/* Kids Routes */}
          <Route path="/products/kids" element={<Kids />} />
          <Route path="/products/kids/t-shirts" element={<KidsTShirts />} />
          <Route path="/products/kids/dresses" element={<KidsDresses />} />
          <Route path="/products/kids/jeans" element={<KidsJeans />} />
          <Route path="/products/kids/shoes" element={<KidsShoes />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/admin" element={
            <RequireAuth>
              <Admin />
            </RequireAuth>
          } />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
