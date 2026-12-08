import React, { useState } from "react";
import "./SearchPage.css";
import { Navigate } from "react-router-dom";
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
        />
        <button onClick={() => handleSearch(search)}>Search</button>
      </div>
      <div className="cards">
        {data && data.length === 0 ? (
          <>
            <p>No Results Found</p>
          </>
        ) : (
          <>
            <div className="card-grid">
              {data?.map((medicine) => (
                <a
                  href={`/info/${medicine.openfda.application_number}`}
                  className="medicine-card"
                >
                  <p>{medicine.openfda.brand_name}</p>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
