// src/pages/Home.jsx
import React from "react";
import About from "../components/About";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>

        <div className={styles.heroText}>
          <h1>Trucking Company Administration</h1>
          <p>
            Streamline your fleet management with an application built for
            logistics teams, dispatchers, and administrators.
          </p>
        </div>
      </section>

      <About />
    </div>
  );
};

export default Home;
