import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import ChooseRole from "./pages/ChooseRole";
import Home from "./pages/Home";
import Login from "./pages/login";
import WorkerReg from "./pages/WorkerReg";
import DoctorReg from "./pages/DoctorReg";
import GovernmentReg from "./pages/GovReg";
import WDashboard from "./pages/WDashboard";
import AdminDashboard from "./pages/ADashboard";
import GDashboard from "./pages/GDashboard";
import DocDash from "./pages/DocDash";
import Contact from "./pages/Contact"; 
import AboutUs from "./pages/AboutUs";
import Scheme from "./pages/Scheme";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div style={{ marginTop: "100px" }}></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/choose-role" element={<ChooseRole />} />
        <Route path="/worker-register" element={<WorkerReg />} />
        <Route path="/doctor-register" element={<DoctorReg />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/worker-dashboard" element={<WDashboard />} />
        <Route path="/government-dashboard" element={<GDashboard />} />
        <Route path="/govt-register" element={<GovernmentReg />} />
        <Route path="/doctor-dashboard" element={<DocDash />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/scheme" element={<Scheme />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;