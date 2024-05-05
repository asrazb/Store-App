import { Navigate, Route, Routes } from "react-router-dom"
import ProductsPage from "./pages/ProductsPage"
import DetailsPage from "./pages/DetailsPage"
import CheckoutPage from "./pages/CheckoutPage"
import PageNotFound from "./pages/PageNotFound"

function App() {

  return (

    <Routes>
      {/*  path="/" = index */}
      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductsPage />} />
      {/* Dynamic Route */}
      <Route path="/products/:id" element={<DetailsPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      {/* /* = anything but the above routes */}
      <Route path="/*" element={<PageNotFound />} />
    </Routes>

  )
}

export default App