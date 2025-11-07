import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashBoard from "./DashBoard";
import Sidebar from "./components/Sidebar";
import DetailView from "./components/DetailView";
import "./styles.css";

export default function App() {
    const [searchCity, setSearchCity] = useState("Grambling");
    const [city, setCity] = useState("Grambling");

  return (
    <Router>
      <div className="app">
        <Sidebar
          searchCity={searchCity}
          setSearchCity={setSearchCity}
          setCity={setCity}
        />

        <main className="main">
          <Routes>
            <Route path="/" element={<DashBoard city={city} />} />
            <Route path="/detail/:date" element={<DetailView city={city} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
