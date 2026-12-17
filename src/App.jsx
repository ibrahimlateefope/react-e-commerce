import React, { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";
import Tracking from "./pages/Tracking";
import { Route, Routes } from "react-router";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/tracking" element={<Tracking />} />
    </Routes>
  );
}

export default App;
