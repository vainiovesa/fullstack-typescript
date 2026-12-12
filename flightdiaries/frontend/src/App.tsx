import { useState, useEffect } from "react";
import { type Entry } from "./types";
import entryService from "./services/entryService";
import axios from "axios";

function App() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [newEntryComment, setNewEntryComment] = useState("");
  const [newEntryDate, setNewEntryDate] = useState("");
  const [newEntryWeather, setNewEntryWeather] = useState("");
  const [newEntryVisibility, setNewEntryVisibility] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    entryService.getAll().then((initialEntries) => {
      setEntries(initialEntries);
    });
  }, []);

  const notify = (message: string) => {
    setErrorMessage(message);
    setTimeout(() => {
      setErrorMessage("");
    }, 10000);
  };

  const entryCreation = (event: React.SyntheticEvent) => {
    event.preventDefault();
    const entryToAdd = {
      weather: newEntryWeather,
      date: newEntryDate,
      visibility: newEntryVisibility,
      comment: newEntryComment,
    };
    entryService
      .create(entryToAdd)
      .then((returnedEntry) => {
        setEntries(entries.concat(returnedEntry));
        setNewEntryComment("");
        setNewEntryDate("");
        setNewEntryWeather("");
        setNewEntryVisibility("");
      })
      .catch((error) => {
        if (axios.isAxiosError(error)) {
          if (error.response) {
            const problems = error.response.data.error
              .map((err: { path: string; message: string }) => {
                return "Invalid " + err.path + ", " + err.message;
              })
              .join(", ");
            notify(problems);
          }
        } else {
          console.log(error);
        }
      });
  };

  return (
    <>
      <h2>Flight diaries</h2>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      <form onSubmit={entryCreation}>
        <label>
          date
          <input
            value={newEntryDate}
            onChange={(event) => setNewEntryDate(event.target.value)}
          />
        </label>
        <br />
        <label>
          weather
          <input
            value={newEntryWeather}
            onChange={(event) => setNewEntryWeather(event.target.value)}
          />
        </label>
        <br />
        <label>
          visibility
          <input
            value={newEntryVisibility}
            onChange={(event) => setNewEntryVisibility(event.target.value)}
          />
        </label>
        <br />
        <label>
          comment
          <input
            value={newEntryComment}
            onChange={(event) => setNewEntryComment(event.target.value)}
          />
        </label>
        <button type="submit">add</button>
      </form>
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
