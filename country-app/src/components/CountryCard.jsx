import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.cca3}`}
      className="country-link"
    >
      <div className="country-card">

        <img
          src={country.flags?.svg}
          alt={country.name.common}
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/400x250?text=No+Flag";
          }}
        />

        <div className="country-info">

          <h3>{country.name.common}</h3>

          <p>
            <strong>Capital:</strong>{" "}
            {country.capital?.[0] || "N/A"}
          </p>

          <p>
            <strong>Code:</strong>{" "}
            {country.cca3}
          </p>

        </div>

      </div>
    </Link>
  );
}

export default CountryCard;