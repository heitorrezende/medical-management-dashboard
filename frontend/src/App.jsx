import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Patient from "./Patient";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patient/:id" element={<Patient />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
