export default function WorkSection() {
  const steps = [
    {
      number: 1,
      title: "Cari Properti",
      description: "Gunakan fitur pencarian untuk menemukan properti yang sesuai dengan kriteria Anda"
    },
    {
      number: 2,
      title: "Hubungi Agen",
      description: "Hubungi agen properti untuk mendapatkan informasi lebih detail dan jadwalkan kunjungan"
    },
    {
      number: 3,
      title: "Survey Lokasi",
      description: "Kunjungi lokasi properti untuk melihat langsung kondisi dan lingkungan sekitar"
    },
    {
      number: 4,
      title: "Proses Transaksi",
      description: "Selesaikan transaksi dengan aman dan mudah melalui platform kami"
    }
  ];

  return (
    <section className="work-section py-5">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Cara Kerja</h2>
          <p className="section-subtitle">
            4 langkah mudah untuk mendapatkan properti impian Anda
          </p>
        </div>

        <div className="row">
          {steps.map((step, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="work-step">
                <div className="step-number">{step.number}</div>
                <h5 className="fw-bold mb-3">{step.title}</h5>
                <p className="text-muted">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="d-none d-lg-block position-absolute" style={{ right: 0, top: '50%' }}>
                  <i className="bi bi-arrow-right text-danger fs-4"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}