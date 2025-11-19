import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavbarComp from "./components/NavbarComp";
import Home from "./pages/Home";
import Admin from "./pages/Admin";

const App = () => (
  <BrowserRouter>
    <NavbarComp />
    <div className="container my-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
