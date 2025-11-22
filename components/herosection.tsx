"use client";
import { useState } from "react";

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState("beli");

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1>Temukan Properti Impian Anda</h1>
          <p>
            Platform terpercaya untuk jual beli dan sewa properti di seluruh Indonesia
          </p>

          {/* Search Box */}
          <div className="search-box">
            {/* Tabs */}
            <ul className="nav search-tabs justify-content-center mb-4">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "beli" ? "active" : ""}`}
                  onClick={() => setActiveTab("beli")}
                >
                  <i className="bi bi-house-door me-2"></i>Beli
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "sewa" ? "active" : ""}`}
                  onClick={() => setActiveTab("sewa")}
                >
                  <i className="bi bi-key me-2"></i>Sewa
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "kpr" ? "active" : ""}`}
                  onClick={() => setActiveTab("kpr")}
                >
                  <i className="bi bi-bank me-2"></i>KPR
                </button>
              </li>
            </ul>

            {/* Search Form */}
            <div className="row g-3">
              <div className="col-md-3">
                <select className="form-select form-select-lg">
                  <option value="">Tipe Properti</option>
                  <option value="rumah">Rumah</option>
                  <option value="apartemen">Apartemen</option>
                  <option value="tanah">Tanah</option>
                  <option value="ruko">Ruko</option>
                  <option value="villa">Villa</option>
                </select>
              </div>
              <div className="col-md-3">
                <select className="form-select form-select-lg">
                  <option value="">Lokasi</option>
                  <option value="jakarta">Jakarta</option>
                  <option value="bandung">Bandung</option>
                  <option value="surabaya">Surabaya</option>
                  <option value="bali">Bali</option>
                  <option value="yogyakarta">Yogyakarta</option>
                </select>
              </div>
              <div className="col-md-3">
                <select className="form-select form-select-lg">
                  <option value="">Range Harga</option>
                  <option value="1">{"< Rp 500 Juta"}</option>
                  <option value="2">Rp 500 Juta - 1 Miliar</option>
                  <option value="3">Rp 1 - 2 Miliar</option>
                  <option value="4">Rp 2 - 5 Miliar</option>
                  <option value="5">{"> Rp 5 Miliar"}</option>
                </select>
              </div>
              <div className="col-md-3">
                <button className="btn btn-search w-100 btn-lg">
                  <i className="bi bi-search me-2"></i>Cari Properti
                </button>
              </div>
            </div>

            {/* Popular Searches */}
            <div className="mt-4 text-start">
              <span className="text-muted me-2">Populer:</span>
              <a href="#" className="badge bg-light text-dark me-2 text-decoration-none">
                Rumah Jakarta Selatan
              </a>
              <a href="#" className="badge bg-light text-dark me-2 text-decoration-none">
                Apartemen BSD
              </a>
              <a href="#" className="badge bg-light text-dark me-2 text-decoration-none">
                Rumah Bandung
              </a>
              <a href="#" className="badge bg-light text-dark text-decoration-none">
                Villa Bali
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="row mt-5 text-center">
            <div className="col-md-4">
              <h3 className="fw-bold">50,000+</h3>
              <p className="mb-0 opacity-75">Properti Tersedia</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold">10,000+</h3>
              <p className="mb-0 opacity-75">Agen Terpercaya</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold">25,000+</h3>
              <p className="mb-0 opacity-75">Transaksi Sukses</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}