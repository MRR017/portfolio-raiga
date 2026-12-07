import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Admin from './pages/Admin';
import WarungMakan from './pages/demos/WarungMakan';
import Cafe from './pages/demos/Cafe';
import Laundry from './pages/demos/Laundry';
import KlisHotel from './pages/demos/KlisHotel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/demo/warung-makan" element={<WarungMakan />} />
        <Route path="/demo/cafe" element={<Cafe />} />
        <Route path="/demo/laundry" element={<Laundry />} />
        <Route path="/demo/klis-hotel" element={<KlisHotel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
