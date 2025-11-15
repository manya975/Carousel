import { BrowserRouter, Route, Routes } from "react-router-dom";

import Carousel from "./components/Carousel.jsx";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "2px" }}>
        <Routes>
          <Route path="/" element={<Carousel />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
