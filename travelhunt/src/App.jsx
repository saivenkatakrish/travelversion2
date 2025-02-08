import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import About from "./components/About";
import Explore from "./components/Explore";
import Home from "./components/Home";
import Contact from "./components/Contact";
import PlaceDetails from "./components/PlaceDetails";
import District from "./components/District"; // Import District component

import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Landing Page with About, Explore, and Contact */}
          <Route
            path="/"
            element={
              <>
                <div id="about">
                  <About />
                </div>
                <div id="explore">
                  <Explore />
                </div>
                <div id="contact">
                  <Contact />
                </div>
              </>
            }
          />

          {/* Home Page */}
          <Route path="/home" element={<Home />} />

          {/* District Page (Displays districts based on selected state) */}
          <Route path="/districts" element={<District />} />

          {/* Place Details Page */}
          <Route path="/place-details" element={<PlaceDetails />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
