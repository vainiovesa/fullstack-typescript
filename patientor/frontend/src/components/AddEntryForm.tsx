import { SyntheticEvent, useState } from "react";
import { TextField, Button, InputLabel, Select, MenuItem } from "@mui/material";
import { EntryFormValues, type HealthCheckRating } from "../types";

interface Props {
  onSubmit: (values: EntryFormValues) => void;
  notify: (message: string) => void;
}

const AddEntryForm = ({ onSubmit, notify }: Props) => {
  const [entryType, setEntryType] = useState<string>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRatingStr, setHealthCheckRating] = useState("0");
  const [diagnosisCodesStr, setDiagnosisCodes] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStartDate, setSickLevaeStartDate] = useState("");
  const [sickLeaveEndDate, setSickLevaeEndDate] = useState("");

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();
    const diagnosisCodes =
      diagnosisCodesStr !== "" ? diagnosisCodesStr.split(", ") : [];
    const healthCheckRating = Number(healthCheckRatingStr);

    const baseValues = {
      date,
      description,
      specialist,
      ...(diagnosisCodes.length > 0 && { diagnosisCodes }),
    };

    if (
      !["HealthCheck", "Hospital", "OccupationalHealthcare"].includes(entryType)
    ) {
      notify("Invalid entry type");
      setEntryType("HealthCheck");
      return;
    }

    if (entryType === "HealthCheck") {
      if (![0, 1, 2, 3].includes(healthCheckRating)) {
        notify("Invalid healthCheckRating");
        return;
      }
      onSubmit({
        ...baseValues,
        type: entryType,
        healthCheckRating: healthCheckRating as HealthCheckRating,
      });
    }
    if (entryType === "Hospital") {
      onSubmit({
        ...baseValues,
        type: entryType,
        discharge: { date: dischargeDate, criteria: dischargeCriteria },
      });
    }
    if (entryType === "OccupationalHealthcare") {
      onSubmit({
        ...baseValues,
        type: entryType,
        employerName,
        ...(sickLeaveStartDate &&
          sickLeaveEndDate && {
            sickLeave: {
              startDate: sickLeaveStartDate,
              endDate: sickLeaveEndDate,
            },
          }),
      });
    }
  };

  return (
    <div>
      <h3>Add HealthCheck Entry</h3>
      <form onSubmit={addEntry}>
        <InputLabel sx={{ marginTop: 2.5 }}>Entry type</InputLabel>
        <Select
          label="Entry type"
          fullWidth
          value={entryType}
          onChange={({ target }) => setEntryType(target.value)}
        >
          <MenuItem key={"HealthCheck"} value={"HealthCheck"}>
            HealthCheck
          </MenuItem>
          <MenuItem key={"Hospital"} value={"Hospital"}>
            Hospital
          </MenuItem>
          <MenuItem
            key={"OccupationalHealthcare"}
            value={"OccupationalHealthcare"}
          >
            OccupationalHealthcare
          </MenuItem>
        </Select>
        <label>
          Date{" "}
          <input type="date" onChange={({ target }) => setDate(target.value)} />
        </label>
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
        <InputLabel>Health check rating</InputLabel>
        <Select
          label="HealthCheckRating"
          fullWidth
          value={healthCheckRatingStr}
          onChange={({ target }) => setHealthCheckRating(target.value)}
        >
          <MenuItem key={"0"} value={"0"}>
            0 - Healthy
          </MenuItem>
          <MenuItem key={"1"} value={"1"}>
            1 - Low Risk
          </MenuItem>
          <MenuItem key={"2"} value={"2"}>
            2 - High Risk
          </MenuItem>
          <MenuItem key={"3"} value={"3"}>
            3 - Critical Risk
          </MenuItem>
        </Select>
        <TextField
          label="Diagnosis codes, comma separated"
          fullWidth
          value={diagnosisCodesStr}
          onChange={({ target }) => setDiagnosisCodes(target.value)}
        />
        <TextField
          label="Discharge date"
          fullWidth
          value={dischargeDate}
          onChange={({ target }) => setDischargeDate(target.value)}
        />
        <TextField
          label="Discharge criteria"
          fullWidth
          value={dischargeCriteria}
          onChange={({ target }) => setDischargeCriteria(target.value)}
        />
        <TextField
          label="employer name"
          fullWidth
          value={employerName}
          onChange={({ target }) => setEmployerName(target.value)}
        />
        <label>
          Sick leave start date{" "}
          <input
            type="date"
            onChange={({ target }) => setSickLevaeStartDate(target.value)}
          />
        </label>{" "}
        <label>
          Sick leave end date{" "}
          <input
            type="date"
            onChange={({ target }) => setSickLevaeEndDate(target.value)}
          />
        </label>
        <Button type="submit" variant="contained">
          Add entry
        </Button>
      </form>
    </div>
  );
};

export default AddEntryForm;
