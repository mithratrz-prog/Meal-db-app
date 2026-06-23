import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import StatsPanel from "../components/StatsPanel";

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,flags,cca2,cca3,population,region"
      );

      const data = await response.json();

      setCountries(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCountries = countries.filter((country) => {
    const text = search.toLowerCase();

    const matchesSearch =
      country.name?.common?.toLowerCase().includes(text) ||
      country.capital?.[0]?.toLowerCase().includes(text) ||
      country.cca2?.toLowerCase().includes(text) ||
      country.cca3?.toLowerCase().includes(text);

    const matchesRegion =
      region === "All" ||
      country.region === region;

    return matchesSearch && matchesRegion;
  });

  const sortedCountries = [...filteredCountries].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.common.localeCompare(
        b.name.common
      );
    }

    if (sortBy === "name-desc") {
      return b.name.common.localeCompare(
        a.name.common
      );
    }

    if (sortBy === "population-high") {
      return b.population - a.population;
    }

    if (sortBy === "population-low") {
      return a.population - b.population;
    }

    return 0;
  });

  return (
    <div className="home">

      <div className="hero">
        <h1>🌍 Explore The World</h1>

        <p>
          Search by Country Name,
          Capital or Country Code
        </p>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}
      >
        <select
          value={region}
          onChange={(e) =>
            setRegion(e.target.value)
          }
        >
          <option value="All">
            All Regions
          </option>

          <option value="Africa">
            Africa
          </option>

          <option value="Asia">
            Asia
          </option>

          <option value="Europe">
            Europe
          </option>

          <option value="Americas">
            Americas
          </option>

          <option value="Oceania">
            Oceania
          </option>
        </select>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
        >
          <option value="name">
            A → Z
          </option>

          <option value="name-desc">
            Z → A
          </option>

          <option value="population-high">
            Population High → Low
          </option>

          <option value="population-low">
            Population Low → High
          </option>
        </select>
      </div>

      <StatsPanel
        countries={sortedCountries}
      />

      {loading ? (
        <Loader />
      ) : (
        <div className="country-grid">
          {sortedCountries.length > 0 ? (
            sortedCountries.map((country) => (
              <CountryCard
                key={country.cca3}
                country={country}
              />
            ))
          ) : (
            <h2
              style={{
                color: "white",
                textAlign: "center",
                width: "100%",
              }}
            >
              No Countries Found
            </h2>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;