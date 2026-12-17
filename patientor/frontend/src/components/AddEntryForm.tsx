import { SyntheticEvent, useState } from "react";
import { TextField, Button } from "@mui/material";
import { EntryFormValues, type HealthCheckRating } from "../types";

interface Props {
  onSubmit: (values: EntryFormValues) => void;
}

const AddEntryForm = ({ onSubmit }: Props) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRatingStr, setHealthCheckRating] = useState("0");
  const [diagnosisCodesStr, setDiagnosisCodes] = useState("");

  const type = "HealthCheck";

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();
    const diagnosisCodes = diagnosisCodesStr.split(", ");
    const healthCheckRating = Number(healthCheckRatingStr);

    if (![0, 1, 2, 3].includes(healthCheckRating)) {
      setHealthCheckRating("0");
      return;
    }

    onSubmit({
      date,
      description,
      specialist,
      healthCheckRating: healthCheckRating as HealthCheckRating,
      diagnosisCodes,
      type,
    });
  };

  return (
    <div>
      <h3>Add HealthCheck Entry</h3>
      <form onSubmit={addEntry}>
        <TextField
          label="Date"
          fullWidth
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
        <TextField
          label="Specialist"
          fullWidth
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
        />
        <TextField
          label="Health check rating"
          fullWidth
          value={healthCheckRatingStr}
          onChange={({ target }) => setHealthCheckRating(target.value)}
        />
        <TextField
          label="Diagnosis codes, comma separated"
          fullWidth
          value={diagnosisCodesStr}
          onChange={({ target }) => setDiagnosisCodes(target.value)}
        />
        <Button type="submit" variant="contained">
          Add entry
        </Button>
      </form>
    </div>
  );
};

export default AddEntryForm;
