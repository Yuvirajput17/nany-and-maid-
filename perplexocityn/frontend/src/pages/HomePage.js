import React from "react";
import professions from "../data/professions";

function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1>Trusted Maid and Nanny Services</h1>
        <p>Find verified household help and book instantly.</p>
      </section>

      <section className="services">
        {professions.map((item) => (
          <div className="service-card" key={item.id}>
            <div className="icon">{item.icon}</div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default HomePage;