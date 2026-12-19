import './App.css'
import ProductList from './components/productList'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CartPage from './pages/Cart'
const Qdata = new QueryClient()



import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {


  return (
    <>


      <QueryClientProvider client={Qdata}>

        <BrowserRouter>

          <Routes>

            <Route path="/" element={<ProductList />} />
            <Route path="/CartPage" element={<CartPage />} />

          </Routes>

        </BrowserRouter>

      </QueryClientProvider>



    </>
  )
}

export default App
