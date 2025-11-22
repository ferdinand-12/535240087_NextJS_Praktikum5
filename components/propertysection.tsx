import PropertyCard from "./propertycard";

export default function PropertySection() {
  const properties = [
    {
      image: "/images/rumah1.jpg",
      type: "sale" as const,
      price: "Rp 2,5 Miliar",
      title: "Rumah Minimalis Modern 2 Lantai",
      location: "BSD City, Tangerang Selatan",
      bedrooms: 4,
      bathrooms: 3,
      area: 180
    },
    {
      image: "/images/rumah2.jpg",
      type: "sale" as const,
      price: "Rp 1,8 Miliar",
      title: "Cluster Exclusive di Kawasan Elite",
      location: "Pondok Indah, Jakarta Selatan",
      bedrooms: 3,
      bathrooms: 2,
      area: 150
    },
    {
      image: "/images/rumah3.jpg",
      type: "rent" as const,
      price: "Rp 15 Juta/bulan",
      title: "Apartemen Fully Furnished",
      location: "Sudirman, Jakarta Pusat",
      bedrooms: 2,
      bathrooms: 1,
      area: 85
    },
    {
      image: "/images/about.jpg",
      type: "sale" as const,
      price: "Rp 3,2 Miliar",
      title: "Villa dengan View Pegunungan",
      location: "Puncak, Bogor",
      bedrooms: 5,
      bathrooms: 4,
      area: 300
    },
    {
      image: "/images/banner_02.JPG",
      type: "rent" as const,
      price: "Rp 8 Juta/bulan",
      title: "Rumah Asri di Perumahan",
      location: "Cibubur, Jakarta Timur",
      bedrooms: 3,
      bathrooms: 2,
      area: 120
    },
    {
      image: "/images/banner_03.JPG",
      type: "sale" as const,
      price: "Rp 950 Juta",
      title: "Tanah Strategis Pinggir Jalan",
      location: "Bekasi, Jawa Barat",
      bedrooms: 0,
      bathrooms: 0,
      area: 500
    }
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="section-title mb-2">Properti Terbaru</h2>
            <p className="section-subtitle mb-0">
              Temukan properti pilihan dengan harga terbaik
            </p>
          </div>
          <a href="#" className="btn btn-outline-danger rounded-pill px-4">
            Lihat Semua <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>

        <div className="row g-4">
          {properties.map((property, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}