
import './App.css';
import Navbar from './component/Navbar/Navbar';
import { Routes, Route } from 'react-router-dom';
import ShopCategory from './page/ShopCategory';
import Product from './page/Product';
import Cart from './page/Cart';
import LoginSignup from './page/LoginSignup';
import Shop from './page/Shop'
import Hero from './component/Hero/Hero'
import Popular from './component/Popular/Popular';
import Offers from './component/Offers/Offers';
import NewCollections from './component/NewCollections/NewCollections';
import NewsLetter from './component/NewsLetter/NewsLetter';
function App() {


  return (
    <>

      <Navbar />
      <Routes>
        <Route path='/' element={<Shop />} />
        <Route path='/Mens' element={<ShopCategory category="Mens" />} />
        <Route path='/Womens' element={<ShopCategory category="Women" />} />
        <Route path='/Kids' element={<ShopCategory category="Kid" />} />
        <Route path="/product" element={<Product />}>
          <Route path=':productId' element={<Product />} />
        </Route>
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<LoginSignup />} />
      </Routes>
      <Hero />
      <Popular/>
      <Offers/>
      <NewCollections/>
      <NewsLetter/>
    </>


  )
}

export default App
