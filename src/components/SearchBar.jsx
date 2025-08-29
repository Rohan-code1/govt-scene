import React from "react";
import styles from "../styles/SearchBar.module.css";

export default function SearchBar({
  states,
  sectors,
  stateFilter,
  sectorFilter,
  onStateChange,
  onSectorChange,
  onClear,
}) {
  return (
    <div className={styles.searchWrap}>
      <div className={styles.control}>
        <label>State</label>
        <select
          value={stateFilter}
          onChange={(e) => onStateChange(e.target.value)}
        >
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.control}>
        <label>Sector</label>
        <select
          value={sectorFilter}
          onChange={(e) => onSectorChange(e.target.value)}
        >
          <option value="">All sectors</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.actions}>
        <button onClick={onClear} className={styles.clearBtn}>
          Clear
        </button>
      </div>
    </div>
  );
}
