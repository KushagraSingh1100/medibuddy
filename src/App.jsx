import { useState } from "react";
import SearchPage from "./components/SearchPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import InformationPage from "./components/InformationPage";

function App() {
  const [data, setData] = useState([]);

  const handleSearch = async (query) => {
    const response = await fetch(
      `https://api.fda.gov/drug/label.json?search=openfda.brand_name:${encodeURIComponent(query)}&limit=20`,
    );
    if (!response.ok) {
      setData([]);
      return;
    }
    const tempData = await response.json();
    setData(tempData.results ?? []);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<SearchPage data={data} handleSearch={handleSearch} />}
        />
        <Route
          path="/info/:application_number"
          element={<InformationPage data={data} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
