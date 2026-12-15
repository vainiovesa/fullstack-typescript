import { useParams } from "react-router-dom";
import { type Patient } from "../types";
import patientService from "../services/patients";
import { useEffect, useState } from "react";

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
          {entries.map(({ date, description, diagnosisCodes }) => {
            return (
              <div>
                {date} {description}
                {diagnosisCodes && (
                  <ul>
                    {diagnosisCodes.map((dc) => (
                      <li>{dc}</li>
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
