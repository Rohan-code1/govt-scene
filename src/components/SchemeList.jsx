import React from "react";
import styles from "../styles/SchemeList.module.css";

export default function SchemeList({ schemes }) {
  if (!schemes.length) {
    return (
      <div className={styles.empty}>
        No schemes found for the selected filters.
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {schemes.map((s) => (
        <article key={s.id} className={styles.card}>
          <h3 className={styles.title}>{s.name}</h3>
          <p className={styles.meta}>
            <strong>State:</strong> {s.state} • <strong>Sector:</strong>{" "}
            {s.sector}
          </p>
          <p className={styles.desc}>{s.description}</p>
          <div className={styles.footer}>Eligibility: {s.eligibility}</div>
        </article>
      ))}
    </div>
  );
}
