import React, { useEffect, useState } from "react";
import styles from "./Trucks.module.css";
import TruckCard from "../components/cards/TruckCard";

const Trucks = () => {
  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/trucks")   // JSON Server endpoint
      .then((res) => res.json())
      .then((data) => {
        setTrucks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trucks:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className={styles.loading}>Loading trucks...</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Available Trucks</h1>

      <div className={styles.list}>
        {trucks.map((truck) => (
          <TruckCard key={truck.truckId} truck={truck} />
        ))}
      </div>
    </div>
  );
};

export default Trucks;
