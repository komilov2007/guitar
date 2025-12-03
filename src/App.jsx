import React, { memo } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Services from './pages/Services';
import About from './pages/About';
import Delivery from './pages/Delivery';
import Reviews from './pages/Reviews';
import Katalog from './pages/Katalog';

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Katalog />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/reviews" element={<Reviews />} />
      </Route>
    </Routes>
  );
};

export default memo(App);
