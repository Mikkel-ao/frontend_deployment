import React from "react";
import styles from "./DriverCard.module.css";

const DriverCard = ({ driver }) => {
  if (!driver) return null;

  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{driver.name}</h3>

      <div className={styles.details}>
        <p>License: {driver.license}</p>
        <p>Phone: {driver.phone}</p>
        <p>Email: {driver.email}</p>
      </div>
    </div>
  );
};

export default DriverCard;
