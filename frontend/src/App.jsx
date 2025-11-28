import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import Places from "./Component/Places";
import Recenttrips from "./Component/Recenttrips";
import BookingForm from "./Component/Booking";
import Packages from "./Component/Packages";
import Footer from "./Component/Footer";
import About from "./Component/About";
import Gallery from "./Component/Gallery";
import Contact from "./Component/Contact";

import AOS from "aos";
import "aos/dist/aos.css";


function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <BrowserRouter>
    <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places" element={<Places />} />
          <Route path="/recent-trips" element={<Recenttrips />} />
          <Route path="/booking" element={<BookingForm />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact/>}/>
          
        </Routes>
        <Footer />
    </BrowserRouter>
  );
}

export default App;

