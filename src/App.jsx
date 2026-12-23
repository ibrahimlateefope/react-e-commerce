import React, { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Home from "./pages/home/Home";
import Orders from "./pages/orders/Orders";
import Checkout from "./pages/checkout/Checkout";
import Tracking from "./pages/tracking/Tracking";
import { Route, Routes } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/tracking/:orderId/:productId" element={<Tracking />} />
    </Routes>
  );
}

export default App;
