import React, { useState } from "react";
import "./SearchPage.css";
import { Link } from "react-router-dom";

const SearchPage = ({ data, handleSearch }) => {
  const [search, setSearch] = useState("");

  return (
    <div className="home">
      <div>
        <h1>Medicine Directory</h1>
        <p>
          Search the FDA database for drug labels, indications, and active
          ingredients.
        </p>
        <input
          className="search-bar"
          type="text"
          placeholder="Search for a medicine"
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch(search);
          }}
        />
        <button className="search-btn" onClick={() => handleSearch(search)}>
          Search
        </button>
      </div>
      <div className="cards">
        {data && data.length === 0 ? (
          <p>No Results Found</p>
        ) : (
          <div className="card-grid">
            {data
              ?.filter((m) => m.openfda?.application_number?.[0])
              .map((medicine) => (
                <div key={medicine.id} className="medicine-card">
                  <div>
                    <h2>{medicine.openfda.brand_name?.[0]}</h2>
                    <p className="generic">
                      Generic: {medicine.openfda.generic_name?.[0]}
                    </p>
                  </div>
                  <span className="manufacturer">
                    {medicine.openfda.manufacturer_name?.[0]}
                  </span>

                  <h4>
                    Available Formulations (
                    {medicine.openfda.spl_id?.length ?? 1})
                  </h4>
                  <p className="purpose">{medicine.purpose?.[0]}</p>

                  <Link
                    className="details-link"
                    to={`/info/${encodeURIComponent(medicine.openfda.application_number[0])}`}
                  >
                    View full details
                  </Link>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
