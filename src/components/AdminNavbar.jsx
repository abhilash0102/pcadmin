import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBars,
  FaTimes,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaTachometerAlt,
  FaUserShield,
  FaClipboardList
} from 'react-icons/fa';
import './AdminNavbar.css'; // ✅ Import the custom CSS

const AdminNavbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <button onClick={toggleMobileMenu} className="menu-toggle">
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <Link to="/admin" className="admin-logo">
          Admin Panel
        </Link>

        <Link to="/admin/dashboard" className="nav-link">
          <FaTachometerAlt /> Dashboard
        </Link>
        <Link to="/admin/users" className="nav-link">
          <FaUserShield /> Users
        </Link>
        <Link to="/admin/products" className="nav-link">
          <FaClipboardList /> Products
        </Link>
        <Link to="/admin/orders" className="nav-link">
          <FaClipboardList /> Orders
        </Link>
        <Link to="/admin/settings" className="nav-link">
          <FaCog /> Settings
        </Link>
        <Link to="/logout" className="nav-link logout">
          <FaSignOutAlt /> Logout
        </Link>
      </div>

      <div className="admin-navbar-right">
        <Link to="/admin/profile" className="profile-icon">
          <FaUser size={20} />
        </Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
