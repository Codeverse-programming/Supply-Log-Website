import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./Pages/Home/Home.jsx";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/Supply-Log-Website" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
