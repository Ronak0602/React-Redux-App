import { BrowserRouter, Routes, Route,  } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;