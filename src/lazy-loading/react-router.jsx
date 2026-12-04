
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./home"));
const Contact = lazy(() => import("./contact"));

function Router() {
  return (
    <BrowserRouter>
      <h2>Routing Page</h2>

      <Link to="/">Home</Link>
      {" "}
      <Link to="/contact">Contact</Link>

      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default Router;
