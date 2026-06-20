
import { Route, Routes } from 'react-router'
import './App.css'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar/Navbar'
import Register from './Components/Register/Register'
import Footer from './Components/Footer/Footer'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Cart from './Components/Cart/Cart'
import ProductDetails from './Components/ProductDetails/ProductDetails'
import Products from './Components/Products/Products'
import Categories from './Components/Categories/Categories'
import Brands from './Components/Brands/Brands'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <>
      <Routes>
        <Route path="" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="cart" element={<Cart />} />
          <Route
            path="productdetails/:id/:category"
            element={<ProductDetails />}
          />
          <Route path="products" element={<Products />} />
          <Route
            path="products/productdetails/:id/:category"
            element={<ProductDetails />}
          />
          <Route path='/categories/:category' element={<Categories />} />
          <Route path='brands' element={<Brands />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}

export default App
