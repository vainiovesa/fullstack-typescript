import { SyntheticEvent, useState, useEffect } from "react";
import { TextField, Button, InputLabel, Select } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import type { SelectChangeEvent } from "@mui/material/Select";
import {
  EntryFormValues,
  type HealthCheckRating,
  type Diagnosis,
} from "../types";
import diagnoseServise from "../services/diagnoses";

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
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStartDate, setSickLevaeStartDate] = useState("");
  const [sickLeaveEndDate, setSickLevaeEndDate] = useState("");
  const [allDiagnosisCodes, setAllDiagnosisCodes] = useState<
    Diagnosis[] | null
  >(null);

  useEffect(() => {
    const fetchDiagnosisCodes = async () => {
      const diagnosisInfo = await diagnoseServise.getAll();
      setAllDiagnosisCodes(diagnosisInfo);
    };
    fetchDiagnosisCodes();
  }, []);

  if (!allDiagnosisCodes) {
    return <div>Loading...</div>;
  }

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();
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

  const handleDiagnosisCodesChange = (
    event: SelectChangeEvent<typeof diagnosisCodes>,
  ) => {
    const {
      target: { value },
    } = event;
    setDiagnosisCodes(typeof value === "string" ? value.split(",") : value);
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
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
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
        <InputLabel id="diagnosisCodes">Diagnosis codes</InputLabel>
        <Select
          labelId="diagnosisCodes"
          id="diagnosisCodes"
          multiple
          value={diagnosisCodes}
          input={<OutlinedInput label="Diagnosis codes" />}
          onChange={(event) => {
            console.log(event.target);
            handleDiagnosisCodesChange(event);
          }}
          style={{ maxWidth: "50%" }}
        >
          {allDiagnosisCodes.map((dg) => (
            <MenuItem key={dg.code} value={dg.code}>
              {dg.code} - {dg.name}
            </MenuItem>
          ))}
        </Select>{" "}
        <br />
        <label>
          Discharge{" "}
          <input
            type="date"
            onChange={({ target }) => setDischargeDate(target.value)}
          />
        </label>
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
          Sick leave start{" "}
          <input
            type="date"
            onChange={({ target }) => setSickLevaeStartDate(target.value)}
          />
        </label>{" "}
        <label>
          Sick leave end{" "}
          <input
            type="date"
            onChange={({ target }) => setSickLevaeEndDate(target.value)}
          />
        </label>
        <Button type="submit" variant="contained">
          Add New Entry
        </Button>
      </form>
    </div>
  );
};

export default AddEntryForm;
