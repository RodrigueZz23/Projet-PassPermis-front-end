import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Examen_ecrit from './Pages/Examen_ecrit'; // nom cohérent
import Examen_conduite from './Pages/examen_conduite'; // même casse et cohérence

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Examen_ecrit />} />
        <Route path="/examen_conduite" element={<Examen_conduite />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
