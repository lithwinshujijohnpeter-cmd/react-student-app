import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Registration from "./Registration";
import Aadhar from "./Aadhar";
import Counter from "./Counter";

function App() {
  return (
    <BrowserRouter>
      <div style={{ textAlign: "center" }}>
        <h1>Student Application</h1>

        <Link to="/">Register</Link> |{" "}
        <Link to="/aadhar">Aadhaar</Link> |{" "}
        <Link to="/counter">Counter</Link>

        <Routes>
          <Route path="/" element={<Registration />} />
          <Route path="/aadhar" element={<Aadhar />} />
          <Route path="/counter" element={<Counter />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
