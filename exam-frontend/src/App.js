import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Exam from './pages/Exam';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* This makes the login page the first thing people see */}
        <Route path="/" element={<Login />} />
        
        {/* This is your AI Secure Exam page */}
        <Route path="/exam" element={<Exam />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;