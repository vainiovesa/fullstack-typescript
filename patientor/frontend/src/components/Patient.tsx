import { useParams } from "react-router-dom";
import { type Patient, type Entry, type EntryFormValues } from "../types";
import patientService from "../services/patients";
import { useEffect, useState } from "react";
import { HealtCheck, OccupationalHealthcare, Hospital } from "./Entries";
import AddEntryForm from "./AddEntryForm";
import axios from "axios";

const errorStyle = {
  margin: "0.5em 0",
  padding: "0.5em",
  color: "white",
  background: "red",
};

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
};

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "HealthCheck":
      return <HealtCheck {...entry} />;
    case "OccupationalHealthcare":
      return <OccupationalHealthcare {...entry} />;
    case "Hospital":
      return <Hospital {...entry} />;
    default:
      return assertNever(entry);
  }
};

const PatientInfo = () => {
  const id = useParams().id;
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatientList = async () => {
      if (id) {
        const patientInfo = await patientService.getOne(id);
        setPatient(patientInfo);
      }
    };
    void fetchPatientList();
  }, [id]);

  if (!patient || !id) {
    return <div>Loading...</div>;
  }

  const notify = (message: string) => {
    setError(message);
    setTimeout(() => {
      setError(null);
    }, 8000);
  };

  const submitNewEntry = async (values: EntryFormValues) => {
    try {
      const returned = await patientService.addEntry(id, values);
      setPatient({ ...patient, entries: [...patient.entries, returned] });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const notification = err.response?.data.error
          .map(
            (e: { path: string; message: string }) => `${e.path}: ${e.message}`,
          )
          .join(", ");
        notify(notification);
      }
    }
  };

  const { name, ssn, occupation, dateOfBirth, gender, entries } = patient;

  return (
    <div>
      <h2>{name}</h2>
      ssn: {ssn} <br />
      occupation: {occupation} <br />
      date of birth: {dateOfBirth} <br />
      gender: {gender}
      {error && <div style={errorStyle}>{error}</div>}
      <AddEntryForm onSubmit={submitNewEntry} notify={notify} />
      {entries.length !== 0 && (
        <div>
          <h3>Entries</h3>
          {entries.map((e) => (
            <EntryDetails key={e.id} entry={e} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientInfo;
