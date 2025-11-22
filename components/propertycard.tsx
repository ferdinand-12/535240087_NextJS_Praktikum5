import Image from "next/image";

interface PropertyCardProps {
  image: string;
  type: "sale" | "rent";
  price: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
}

export default function PropertyCard({
  image,
  type,
  price,
  title,
  location,
  bedrooms,
  bathrooms,
  area,
}: PropertyCardProps) {
  return (
    <div className="property-card">
      <div className="property-image">
        <img src={image} alt={title} />
        <span className={`property-badge ${type === "rent" ? "rent" : ""}`}>
          {type === "sale" ? "Dijual" : "Disewa"}
        </span>
      </div>
      <div className="property-content">
        <div className="property-price">{price}</div>
        <h5 className="property-title">{title}</h5>
        <p className="property-location">
          <i className="bi bi-geo-alt-fill"></i>
          {location}
        </p>
        <div className="property-features">
          <span>
            <i className="bi bi-door-open"></i>
            {bedrooms} KT
          </span>
          <span>
            <i className="bi bi-droplet"></i>
            {bathrooms} KM
          </span>
          <span>
            <i className="bi bi-arrows-angle-expand"></i>
            {area} m²
          </span>
        </div>
      </div>
    </div>
  );
}