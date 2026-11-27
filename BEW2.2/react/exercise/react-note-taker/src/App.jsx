import { BrowserRouter, Routes, Route } from "react-router";
import Navigation from "./Navigation";
import HomePage from "./HomePage";
import EditNote from "./EditNote";
import CategoriesPage from "./CategoriesPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/n/:id" element={<EditNote />} />
          <Route path="/categories" element={<CategoriesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;