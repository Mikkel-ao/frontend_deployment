import React from "react";
import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.about}>
      <h2>About This Application</h2>
      <p>
        The Trucker Driver App helps administrators manage trucks, assign drivers,
        and streamline operational workflows. With a unified dashboard, you can
        register drivers, maintain vehicle inventories, and track essential
        company information.
      </p>

      <p>
        Designed for clarity and efficiency, the platform supports day-to-day
        logistics operations and provides an intuitive interface for all users.
      </p>
    </section>
  );
};

export default About;
