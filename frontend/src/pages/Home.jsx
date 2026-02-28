import React from "react";
import { useState } from "react";
import Task2 from "../components/Task2";
import Task4 from "../components/Task4";
import Task5 from "../components/Task5";
import Task6 from "../components/Task6";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const [lifeSpan, setLifeSpan] = useState(0);
  const [loading, setLoading] = useState(false);
  const [plants, setPlants] = useState([]);

  const onSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/v1/plants/searchByLifeSpan/${lifeSpan}`,
      );
      if (!res.ok) {
        throw new Error("Plant search failded");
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
      <h1>Search by life span</h1>
      <input
        type="number"
        value={lifeSpan}
        onChange={(e) => setLifeSpan(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
      <ul>
        {plants.map((p) => (
          <li key={p._id}>{p.name}</li>
        ))}
      </ul>
      <Task2 />
      <Task4 />
      <Task5 />
      <Task6 />
    </div>
  );
};

export default Home;
