export default function ServiceSection() {
  const services = [
    {
      icon: "bi-house-check",
      title: "Jual Properti",
      description: "Jual properti Anda dengan cepat dan mudah. Dapatkan harga terbaik dengan bantuan agen profesional kami."
    },
    {
      icon: "bi-key-fill",
      title: "Sewa Properti",
      description: "Temukan properti sewa yang sesuai dengan kebutuhan dan budget Anda. Proses cepat dan aman."
    },
    {
      icon: "bi-bank2",
      title: "Simulasi KPR",
      description: "Hitung cicilan KPR dengan mudah. Bandingkan penawaran dari berbagai bank partner kami."
    },
    {
      icon: "bi-people-fill",
      title: "Agen Properti",
      description: "Bergabung menjadi agen properti dan dapatkan komisi menarik dari setiap transaksi."
    },
    {
      icon: "bi-building-check",
      title: "Verifikasi Properti",
      description: "Semua properti terverifikasi untuk memastikan keamanan dan kenyamanan transaksi Anda."
    },
    {
      icon: "bi-headset",
      title: "Konsultasi Gratis",
      description: "Konsultasikan kebutuhan properti Anda dengan tim ahli kami secara gratis."
    }
  ];

  return (
    <section id="services" className="py-5">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Layanan Kami</h2>
          <p className="section-subtitle">
            Berbagai layanan terbaik untuk memenuhi kebutuhan properti Anda
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <a href="#" className="btn btn-outline-danger rounded-pill mt-3">
                  Pelajari Lebih Lanjut
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}