import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminPanel from './components/AdminPanel';
import AdminNavbar from './components/AdminNavbar';
import AdminPanel2 from './components/AdminPanel2';

function App() {
  return (
    <Router> {/* ✅ Router wrapper added */}
      <div className="App">
        <Routes>
          <Route path="/" element={<><AdminNavbar /></>} />
          <Route path="/admin/products" element={<><AdminNavbar /><AdminPanel /></>} />
          <Route path="/admin/dashboard" element={<><AdminNavbar /><AdminPanel2 /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
