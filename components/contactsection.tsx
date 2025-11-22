"use client";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="contact-section py-5">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <h2 className="fw-bold mb-4">Hubungi Kami</h2>
            <p className="lead mb-5">
              Punya pertanyaan atau butuh bantuan? Tim kami siap membantu Anda 24/7
            </p>

            <div className="contact-info mb-4">
              <div className="d-flex align-items-center mb-4">
                <i className="bi bi-geo-alt-fill"></i>
                <div>
                  <h6 className="mb-0">Alamat</h6>
                  <p className="mb-0 opacity-75">Jl. Sudirman No. 123, Jakarta Pusat</p>
                </div>
              </div>
              <div className="d-flex align-items-center mb-4">
                <i className="bi bi-telephone-fill"></i>
                <div>
                  <h6 className="mb-0">Telepon</h6>
                  <p className="mb-0 opacity-75">(021) 1234-5678</p>
                </div>
              </div>
              <div className="d-flex align-items-center mb-4">
                <i className="bi bi-envelope-fill"></i>
                <div>
                  <h6 className="mb-0">Email</h6>
                  <p className="mb-0 opacity-75">info@propertyku.com</p>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <i className="bi bi-clock-fill"></i>
                <div>
                  <h6 className="mb-0">Jam Operasional</h6>
                  <p className="mb-0 opacity-75">Senin - Sabtu, 08:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="bg-white rounded-4 p-4 p-lg-5">
              <h4 className="text-dark fw-bold mb-4">Kirim Pesan</h4>
              <div>
                <input
                  type="text"
                  name="name"
                  className="form-control form-control-custom"
                  placeholder="Nama Lengkap"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-custom"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  className="form-control form-control-custom"
                  placeholder="Nomor Telepon"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="message"
                  className="form-control form-control-custom"
                  rows={4}
                  placeholder="Pesan Anda"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button 
                  type="button"
                  onClick={handleSubmit}
                  className="btn btn-submit w-100"
                >
                  <i className="bi bi-send me-2"></i>Kirim Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}