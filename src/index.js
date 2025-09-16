import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Layout from './Layout';
import Popular from './Poular'; // Check: Should be 'Popular.js'
import Imdb from './Imdb';
import TopRated from './TopRated';
import ImdbPro from './ImdbPro';
import ImdbMenu from './ImdbMenu';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Imdb />} />                     {/* ✅ Default route */}
        <Route path="Popular" element={<Popular />} />
        <Route path="TopRated" element={<TopRated />} />
        <Route path="ImdbPro" element={<ImdbPro />} />
        <Route path="ImdbMenu" element={<ImdbMenu />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

reportWebVitals();
