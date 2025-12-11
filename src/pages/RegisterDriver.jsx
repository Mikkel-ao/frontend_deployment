import React, { useState, useEffect } from "react";
import styles from "./RegisterDriver.module.css";

export default function RegisterDriver() {
  const [trucks, setTrucks] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    license: "",
    phone: "",
    email: "",
    assignedTruck: "",
  });

  // Fetch trucks for dropdown
  useEffect(() => {
    fetch("http://localhost:3000/trucks")
      .then((res) => res.json())
      .then((data) => setTrucks(data))
      .catch((err) => console.error("Error fetching trucks:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/drivers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        driverId: Date.now(),
        name: formData.name,
        license: formData.license,
        phone: formData.phone,
        email: formData.email,
        assignedTruck: formData.assignedTruck,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Driver registered successfully!");
        setFormData({
          name: "",
          license: "",
          phone: "",
          email: "",
          assignedTruck: "",
        });
      })
      .catch((err) => console.error("Error registering driver:", err));
  };

  return (
    <div className={styles.container}>
      <h1>Register New Driver</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>License Number:</label>
        <input
          type="text"
          name="license"
          value={formData.license}
          onChange={handleChange}
          required
        />

        <label>Phone Number:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Assigned Truck:</label>
        <select
          name="assignedTruck"
          value={formData.assignedTruck}
          onChange={handleChange}
        >
          <option value="">Select a Truck</option>
          {trucks.map((truck) => (
            <option key={truck.truckId} value={truck.truckId}>
              {truck.name}
            </option>
          ))}
        </select>

        <button type="submit">Register Driver</button>
      </form>
    </div>
  );
}
