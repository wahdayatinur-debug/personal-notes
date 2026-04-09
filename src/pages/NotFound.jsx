import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h1>404 - Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke Home</Link>
    </div>
  );
}

export default NotFound;