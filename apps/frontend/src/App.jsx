import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collections from './pages/Collections' 
import Navbar from './components/Navbar'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App