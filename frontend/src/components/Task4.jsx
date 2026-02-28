import React, { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const Task4 = () => {
  const [lifeSpan, setLifeSpan] = useState(0);
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchYoungerThan100 = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/v1/plants/getPlantUnderLifeSpan/${lifeSpan}`,
      );
      if (!res) {
        throw new Error("Nem sikerült a fetch");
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
      <h1>Get plants under lifeSpan</h1>
      <input
        type="number"
        name=""
        id=""
        value={lifeSpan}
        onChange={(e) => setLifeSpan(e.target.value)}
      />
      <button onClick={fetchYoungerThan100}>Search</button>
      <ul>
        {plants.map((p) => (
          <li key={p._id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Task4;
