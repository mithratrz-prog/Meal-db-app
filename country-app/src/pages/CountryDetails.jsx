import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function CountryDetails() {
  const { code } = useParams();

  const [country, setCountry] = useState(null);
  const [allCountries, setAllCountries] = useState([]);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/alpha/${code}`
        );

        const countryData = Array.isArray(res.data)
          ? res.data[0]
          : res.data;

        setCountry(countryData);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchAllCountries = async () => {
      try {
        const res = await axios.get(
          "https://restcountries.com/v3.1/all"
        );
        setAllCountries(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCountry();
    fetchAllCountries();
  }, [code]);

  if (!country) {
    return (
      <div className="loader">
        Loading Country Details...
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-card">

        <Link to="/" className="back-btn">
          ← Back
        </Link>

        <img
          src={country.flags?.png}
          alt={country.name.common}
          className="flag-img"
        />

        <h1>{country.name.common}</h1>
        <h3>{country.name.official}</h3>

        {/* ❌ FAVORITE BUTTON REMOVED */}

        <div className="details-grid">

          <p><strong>Capital:</strong> {country.capital?.[0]}</p>

          <p><strong>Region:</strong> {country.region}</p>

          <p><strong>Sub Region:</strong> {country.subregion}</p>

          <p>
            <strong>Population:</strong>{" "}
            {country.population?.toLocaleString()}
          </p>

          <p>
            <strong>Area:</strong>{" "}
            {country.area?.toLocaleString()} km²
          </p>

          <p>
            <strong>Country Code:</strong>{" "}
            {country.cca3}
          </p>

          <p>
            <strong>Independent:</strong>{" "}
            {country.independent ? "Yes" : "No"}
          </p>

          <p>
            <strong>Driving Side:</strong>{" "}
            {country.car?.side}
          </p>

          <p>
            <strong>Start Of Week:</strong>{" "}
            {country.startOfWeek}
          </p>

          <p>
            <strong>Continents:</strong>{" "}
            {country.continents?.join(", ")}
          </p>

          <p>
            <strong>Time Zones:</strong>{" "}
            {country.timezones?.join(", ")}
          </p>

          <p>
            <strong>Languages:</strong>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>

          <p>
            <strong>Currencies:</strong>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((c) => `${c.name} (${c.symbol})`)
                  .join(", ")
              : "N/A"}
          </p>

        </div>

        {country.coatOfArms?.png && (
          <>
            <h2>🏛 Coat Of Arms</h2>
            <img
              src={country.coatOfArms.png}
              alt="Coat Of Arms"
              className="coat-img"
            />
          </>
        )}

        <div className="neighbors">
          <h2>🌎 Neighbor Countries</h2>

          <div className="neighbor-list">
            {country.borders?.length ? (
              country.borders.map((borderCode) => {
                const borderCountry = allCountries.find(
                  (c) => c.cca3 === borderCode
                );

                return borderCountry ? (
                  <Link
                    key={borderCode}
                    to={`/country/${borderCountry.cca3}`}
                    className="neighbor-btn"
                  >
                    {borderCountry.name.common}
                  </Link>
                ) : null;
              })
            ) : (
              <p>No Neighbor Countries</p>
            )}
          </div>
        </div>

        <div className="map-section">
          <h2>🗺 Interactive Map</h2>

          <iframe
            title="country-map"
            width="100%"
            height="400"
            src={`https://maps.google.com/maps?q=${country.latlng?.[0]},${country.latlng?.[1]}&z=4&output=embed`}
            style={{
              border: 0,
              borderRadius: "15px",
            }}
          />

          <br />
          <br />

          <a
            href={country.maps?.googleMaps}
            target="_blank"
            rel="noreferrer"
            className="map-btn"
          >
            Open In Google Maps
          </a>
        </div>

      </div>
    </div>
  );
}

export default CountryDetails;