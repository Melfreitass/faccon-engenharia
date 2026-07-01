import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home.jsx";
import Obras from "../pages/Obras/Obras.jsx";
import Obra from "../pages/Obra/Obra.jsx";

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/obras" element={<Obras />} />
      <Route path="/obras/:slug" element={<Obra />} />
    </Routes>
  );
}

export default Router;