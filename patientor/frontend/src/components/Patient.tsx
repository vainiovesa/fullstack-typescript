import { useParams } from "react-router-dom";
import { type Patient, type Entry } from "../types";
import patientService from "../services/patients";
import { useEffect, useState } from "react";
import { HealtCheck, OccupationalHealthcare, Hospital } from "./Entries";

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

  useEffect(() => {
    const fetchPatientList = async () => {
      if (id) {
        const patientInfo = await patientService.getOne(id);
        setPatient(patientInfo);
      }
    };
    void fetchPatientList();
  }, [id]);

  if (!patient) {
    return <div>Loading...</div>;
  }

  const { name, ssn, occupation, dateOfBirth, gender, entries } = patient;

  return (
    <div>
      <h2>{name}</h2>
      ssn: {ssn} <br />
      occupation: {occupation} <br />
      date of birth: {dateOfBirth} <br />
      gender: {gender}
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
