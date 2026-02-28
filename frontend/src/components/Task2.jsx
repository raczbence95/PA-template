import React from "react";
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const Task2 = () => {
  const [selectedLight, setSelectedLight] = useState("Full Sun");
  const [loading, setLoading] = useState(false);
  const [plants, setPlants] = useState([]);

  const filterByLight = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        `${API_URL}/api/v1/plants/filterByLight/${selectedLight}`,
      );
      if (!res.ok) {
        throw new Error("Fetch failed");
      }

      const data = await res.json();
      console.log(data);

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
      <h1>Filter by light</h1>
      <select
        name="Light options"
        value={selectedLight}
        onChange={(e) => setSelectedLight(e.target.value)}
      >
        <option value="Full Sun">Full Sun</option>
        <option value="Partial Shade">Partial Shade</option>
        <option value="Shade">Shade</option>
        <option value="Sun to Shade">Sun to Shade</option>
        <option value="Partial Shade to Shade">Partial Shade to Shade</option>
        <option value="Partial Shade to Full Sun">
          Partial Shade to Full Sun
        </option>
      </select>
      <button onClick={filterByLight}>Search</button>
      <ul>
        {plants.map((p) => (
          <li key={p._id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Task2;
