import React, { useEffect, useState } from "react";
import styles from "./Drivers.module.css";
import TruckCard from "../components/cards/DriverCard";

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/drivers")   // JSON Server endpoint
      .then((res) => res.json())
      .then((data) => {
        setDrivers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trucks:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className={styles.loading}>Loading drivers...</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Available drivers</h1>

      <div className={styles.list}>
        {drivers.map((driver) => (
          <TruckCard key={driver.driverId} driver={driver} />
        ))}
      </div>
    </div>
  );
};

export default Drivers;
