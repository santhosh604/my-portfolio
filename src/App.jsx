import React from "react";
import Navbar from "./components/Navbar.jsx";
import AllPages from "./Pages/AllPages.jsx";

const App = () => {
  return (
    <div className="pt-25 relative min-h-screen bg-[#0B0F1A] overflow-hidden">

      <Navbar />
      <AllPages />
    </div>
  );
};

export default App;
