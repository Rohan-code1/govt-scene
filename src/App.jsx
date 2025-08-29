import React, { useMemo, useState } from "react";
import SchemeList from "./components/SchemeList";
import SearchBar from "./components/SearchBar";
import schemesData from "./data/schemes";
import styles from "./styles/App.module.css";

export default function App() {
  const [stateFilter, setStateFilter] = useState("");
  const [sectorFilter, setSectorFilter] = useState("");

  const states = useMemo(
    () => Array.from(new Set(schemesData.map((x) => x.state))).sort(),
    []
  );
  const sectors = useMemo(
    () => Array.from(new Set(schemesData.map((x) => x.sector))).sort(),
    []
  );

  const filtered = useMemo(() => {
    return schemesData.filter((s) => {
      const byState = stateFilter ? s.state === stateFilter : true;
      const bySector = sectorFilter ? s.sector === sectorFilter : true;
      return byState && bySector;
    });
  }, [stateFilter, sectorFilter]);

  return (
    <div className={styles.appWrap}>
      <header className={styles.header}>
        <h1>Govt Scene — Government Schemes</h1>
        <p className={styles.subtitle}>
          Browse and search schemes by state and sector.
        </p>
      </header>

      <SearchBar
        states={states}
        sectors={sectors}
        stateFilter={stateFilter}
        sectorFilter={sectorFilter}
        onStateChange={setStateFilter}
        onSectorChange={setSectorFilter}
        onClear={() => {
          setStateFilter("");
          setSectorFilter("");
        }}
      />

      <main className={styles.main}>
        <SchemeList schemes={filtered} />
      </main>

      <footer className={styles.footer}>
        <small>Demo app — data is static for the example.</small>
      </footer>
    </div>
  );
}
