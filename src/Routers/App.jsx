import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Arena from "./Arena";
import Timer from './Timer';
import ProtectedRoute from './ProtectedRoute';
import './App.css'

function App() {
  return (
    <div>
      <div className="routers">
      <Router>
        <Routes>
          <Route path="/Home" element={<Home/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/Arena" element={<Arena/>}/>
          <Route path="/Timer" element={<Timer/>}/>
        </Routes>
      </Router>
      </div>
    </div>
  );
}

export default App;