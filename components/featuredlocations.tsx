export default function FeaturedLocations() {
  const locations = [
    {
      name: "Jakarta",
      image: "/images/image-44.jpg",
      properties: 12500
    },
    {
      name: "Bandung",
      image: "/images/image-45.jpg",
      properties: 5800
    },
    {
      name: "Surabaya",
      image: "/images/image-46.jpg",
      properties: 4200
    },
    {
      name: "Bali",
      image: "/images/map.jpg",
      properties: 3100
    }
  ];

  return (
    <section className="py-5">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Lokasi Populer</h2>
          <p className="section-subtitle">
            Jelajahi properti di kota-kota favorit Indonesia
          </p>
        </div>

        <div className="row g-4">
          {locations.map((loc, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="position-relative rounded-4 overflow-hidden" style={{ height: '280px' }}>
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
                <div 
                  className="position-absolute bottom-0 start-0 end-0 p-4"
                  style={{ 
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))'
                  }}
                >
                  <h5 className="text-white fw-bold mb-1">{loc.name}</h5>
                  <p className="text-white-50 mb-0 small">
                    {loc.properties.toLocaleString()} properti
                  </p>
                </div>
                <a 
                  href="#" 
                  className="stretched-link"
                  aria-label={`Lihat properti di ${loc.name}`}
                ></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}