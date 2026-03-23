import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ToggleBox from "./components/ToggleBox/ToggleBox";
import AsyncCounter from "./components/AsyncCounter";
import DeleteModal from "./components/Modal/DeleteModal";

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 flex gap-4 bg-gray-800 text-white">
        <Link to="/">Toggle</Link>
        <Link to="/counter">Counter</Link>
        <Link to="/modal">Delete Modal</Link>
      </nav>

      <Routes>
        {/* Lab 1 */}
        <Route path="/" element={<ToggleBox />} />

        {/* Lab 3 */}
        <Route path="/counter" element={<AsyncCounter />} />

        {/* Lab 2 */}
        <Route path="/modal" element={<DeleteModal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
