import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/home";
import Customer from "./pages/customer";
import Films from "./pages/films";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/customers" element={<Customer />} />
          <Route path="/films" element={<Films />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
