import React, { useState } from "react";

const URL = import.meta.env.VITE_API_URL;

const Task3 = () => {
  const [search, setSearch] = useState("");
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${URL}/filterByRegion/${search}`);
      if (!res.ok) {
        throw new Error("Fetch failed");
      }
      const data = await res.json();
      setPlants(data.plants);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <div>
      <input type="text" onChange={(e) => setSearch(e.target.value)} />
      <button onClick={handleSearch}></button>
    </div>
  );
};

export default Task3;
