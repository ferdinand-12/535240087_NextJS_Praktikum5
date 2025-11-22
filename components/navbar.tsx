"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        <Link href="/" className="navbar-brand navbar-brand-custom">
          <i className="bi bi-house-heart-fill me-2"></i>
          PropertyKu
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link href="/" className="nav-link nav-link-custom">
                Beranda
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link nav-link-custom dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Dijual
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" href="#">Rumah</Link></li>
                <li><Link className="dropdown-item" href="#">Apartemen</Link></li>
                <li><Link className="dropdown-item" href="#">Tanah</Link></li>
                <li><Link className="dropdown-item" href="#">Ruko</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link nav-link-custom dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Disewa
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" href="#">Rumah</Link></li>
                <li><Link className="dropdown-item" href="#">Apartemen</Link></li>
                <li><Link className="dropdown-item" href="#">Kost</Link></li>
              </ul>
            </li>
            <li className="nav-item">
              <Link href="#services" className="nav-link nav-link-custom">
                Layanan
              </Link>
            </li>
            <li className="nav-item">
              <Link href="#contact" className="nav-link nav-link-custom">
                Kontak
              </Link>
            </li>
          </ul>

          <div className="d-flex gap-2">
            <button className="btn btn-outline-danger rounded-pill px-4">
              Masuk
            </button>
            <button className="btn btn-danger rounded-pill px-4">
              Daftar
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}