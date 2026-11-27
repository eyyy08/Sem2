import { BrowserRouter, Routes, Route } from "react-router";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Comments from "./pages/Comments";
import "./App.css";

// BrowserRouter: It uses the HTML5 history API to keep your UI in sync with the URL.
// Routes: This is a component that allows us to define multiple routes.
// Route: This component is used to define a single route.

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />}>
            <Route path="comments" element={<Comments />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;