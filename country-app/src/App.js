import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import CountryDetails from "./pages/CountryDetails";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/country/:code"
          element={<CountryDetails />}
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;