import { useState, useEffect } from "react";
import { type Entry } from "./types";
import entryService from "./services/entryService";

function App() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    entryService.getAll().then((initialEntries) => {
      setEntries(initialEntries);
    });
  }, []);

  return (
    <>
      <h2>Flight diaries</h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <b>{entry.date}</b> <br />
            weather {entry.weather} <br />
            visibility {entry.visibility}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
