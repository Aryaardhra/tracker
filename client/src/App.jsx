import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { useState } from "react";

const App = () => {
  const [showNavbar, setShowNavbar] = useState(location.pathname !== "/");
  return (
    <>
      <Navbar visible={showNavbar} />
      <div className="min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default App;
