import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <div className="container-fluid">
        <div className="navbar-nav me-auto">
          <span className="nav-link active">Operation</span>
          <span className="nav-link">Master</span>
          <span className="nav-link">MIS</span>
          <span className="nav-link">Reports</span>
          <span className="nav-link">Quiz</span>
          <span className="nav-link">SMS</span>
          <span className="nav-link">System Tools</span>
          <span className="nav-link">Controls</span>
        </div>
        <div className="d-flex align-items-center text-white">
          <span className="me-3">Earning Date: 31.05.2024</span>
          <span className="me-3 border-start ps-3">Organization Information</span>
          <span className="me-2">👤</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;