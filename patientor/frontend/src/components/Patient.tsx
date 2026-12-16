import { useParams } from "react-router-dom";
import { type Patient, type Diagnosis } from "../types";
import patientService from "../services/patients";
import diagnoseService from "../services/diagnoses";
import { useEffect, useState } from "react";

const PatientInfo = () => {
  const id = useParams().id;
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[] | null>(null);

  useEffect(() => {
    const fetchPatientList = async () => {
      if (id) {
        const patientInfo = await patientService.getOne(id);
        setPatient(patientInfo);
      }
    };
    void fetchPatientList();
  }, [id]);

  useEffect(() => {
    const fetchPatientList = async () => {
      const diagnosesInfo = await diagnoseService.getAll();
      setDiagnoses(diagnosesInfo);
    };
    void fetchPatientList();
  }, []);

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
          {entries.map(({ date, description, diagnosisCodes, id }) => {
            return (
              <div key={id}>
                {date} {description}
                {diagnosisCodes && (
                  <ul>
                    {diagnosisCodes.map((dc) => (
                      <li key={dc}>
                        {dc}{" "}
                        {(diagnoses &&
                          diagnoses.find((d) => d.code === dc)?.name) ??
                          "no match"}
                        {!diagnoses && "Loading..."}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PatientInfo;
