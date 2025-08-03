import './App.css';
import 'boxicons/css/boxicons.min.css';
import React, { useEffect, useState } from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Teachers from './components/Teachers';
import Students from './components/Students';
import Leads from './components/Leads';
import Lead from './components/Lead';

function App() {
  return (
    <div className="App">

      {/* <Students /> */}
      {/* <Teachers /> */}

      <Router>
        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/profile" element={<Leads />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/lead" element={<Lead />} />
          




          

        </Routes>
      </Router>
    </div>


  );
}

export default App;
