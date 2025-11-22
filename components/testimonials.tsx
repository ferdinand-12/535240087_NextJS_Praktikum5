export default function Testimonials() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Pembeli Rumah",
      image: "/images/about-icon1.png",
      rating: 5,
      text: "Proses pembelian rumah sangat mudah dan cepat. Tim PropertyKu sangat membantu dari awal hingga akhir transaksi."
    },
    {
      name: "Siti Rahayu",
      role: "Penyewa Apartemen",
      image: "/images/about-icon2.png",
      rating: 5,
      text: "Menemukan apartemen impian dalam waktu singkat. Sangat recommended untuk yang sedang mencari properti!"
    },
    {
      name: "Ahmad Hidayat",
      role: "Penjual Properti",
      image: "/images/about-icon3.png",
      rating: 5,
      text: "Properti saya terjual dalam 2 minggu dengan harga yang memuaskan. Terima kasih PropertyKu!"
    }
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Apa Kata Mereka</h2>
          <p className="section-subtitle">
            Testimoni dari pelanggan yang telah menggunakan layanan kami
          </p>
        </div>

        <div className="row g-4">
          {testimonials.map((item, index) => (
            <div key={index} className="col-md-4">
              <div className="bg-white rounded-4 p-4 h-100 shadow-sm">
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-circle me-3"
                    width={60}
                    height={60}
                    style={{ objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-0">{item.name}</h6>
                    <small className="text-muted">{item.role}</small>
                  </div>
                </div>
                <div className="mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <i key={i} className="bi bi-star-fill text-warning me-1"></i>
                  ))}
                </div>
                <p className="text-muted mb-0">&ldquo;{item.text}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}