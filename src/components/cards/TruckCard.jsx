import React from "react";
import styles from "./TruckCard.module.css";

const TruckCard = ({ truck }) => {
  if (!truck) return null;

  return (
    <div className={styles.card}>
      <h3>{truck.name}</h3>
      <p>Model: {truck.model}</p>
      <p>Weight: {truck.weight} kg</p>
      <p>Capacity: {truck.capacity} kg</p>
      <p>Length: {truck.length} m</p>
      <p>Max Speed: {truck.maxSpeed} km/h</p>
    </div>
  );
};

export default TruckCard;
