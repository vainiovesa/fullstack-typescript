import {
  type Diagnosis,
  type HealthCheckEntry,
  type OccupationalHealthcareEntry,
  type HospitalEntry,
} from "../types";
import { useEffect, useState } from "react";
import diagnoseService from "../services/diagnoses";

const style = {
  padding: "1em 0.5em",
  marginTop: "0.5em",
  background: "lightgray",
};

export const HealtCheck = ({
  description,
  date,
  specialist,
  healthCheckRating,
  diagnosisCodes,
}: HealthCheckEntry) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[] | null>(null);

  useEffect(() => {
    const fetchPatientList = async () => {
      const diagnosesInfo = await diagnoseService.getAll();
      setDiagnoses(diagnosesInfo);
    };
    void fetchPatientList();
  }, []);

  return (
    <div style={style}>
      <b>{date}</b> <br />
      {description} <br />
      healthcheck rating {healthCheckRating} <br />
      diagnose by {specialist}
      {diagnosisCodes && (
        <ul>
          {diagnosisCodes.map((dc: string) => (
            <li key={dc}>
              {dc} {diagnoses && diagnoses.find((d) => d.code === dc)?.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const OccupationalHealthcare = ({
  description,
  date,
  specialist,
  diagnosisCodes,
  employerName,
  sickLeave,
}: OccupationalHealthcareEntry) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[] | null>(null);

  useEffect(() => {
    const fetchPatientList = async () => {
      const diagnosesInfo = await diagnoseService.getAll();
      setDiagnoses(diagnosesInfo);
    };
    void fetchPatientList();
  }, []);

  return (
    <div style={style}>
      <b>{date}</b> <br />
      {description} <br />
      employer {employerName} <br />
      diagnose by {specialist}
      {diagnosisCodes && (
        <ul>
          {diagnosisCodes.map((dc: string) => (
            <li key={dc}>
              {dc} {diagnoses && diagnoses.find((d) => d.code === dc)?.name}
            </li>
          ))}
        </ul>
      )}
      {sickLeave && (
        <div>
          Sick leave: {sickLeave.startDate} - {sickLeave.endDate}
        </div>
      )}
    </div>
  );
};

export const Hospital = ({
  description,
  date,
  specialist,
  diagnosisCodes,
  discharge,
}: HospitalEntry) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[] | null>(null);

  useEffect(() => {
    const fetchPatientList = async () => {
      const diagnosesInfo = await diagnoseService.getAll();
      setDiagnoses(diagnosesInfo);
    };
    void fetchPatientList();
  }, []);

  return (
    <div style={style}>
      <b>{date}</b> <br />
      {description} <br />
      discharge <b>{discharge.date}</b> {discharge.criteria} <br />
      diagnose by {specialist}
      {diagnosisCodes && (
        <ul>
          {diagnosisCodes.map((dc: string) => (
            <li key={dc}>
              {dc} {diagnoses && diagnoses.find((d) => d.code === dc)?.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
