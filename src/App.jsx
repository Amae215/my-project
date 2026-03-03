import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import PriceChecker from "./PriceChecker";

function App() {
return (
<BrowserRouter>
<nav style={{ margin: "20px 0" }}>
<Link to="/" style={{ marginRight: "10px" }}>Home</Link>
<Link to="/price-checker">Price Checker</Link>
</nav>
<Routes>
<Route path="/" element={<HomePage />} />
<Route path="/price-checker" element={<PriceChecker />} />
</Routes>
</BrowserRouter>
);
}

export default App;