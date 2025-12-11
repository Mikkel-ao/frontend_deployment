import React from "react";
import Header from './components/headers/Header.jsx';
import Footer from './components/footers/Footer.jsx';
import './App.css';
import { Outlet } from 'react-router-dom'; 

function App() {
  return (
    <>
      <Header
        headers={[
          { title: "Home", url: "/" },
          { title: "Trucks", url: "/trucks" },
          { title: "Drivers", url: "/drivers" },
          { title: "Register Driver", url: "/register" }
        ]}
      />
      <Outlet />  {/* Home or other page renders here */}
      <Footer />
    </>
  );
}

export default App;
