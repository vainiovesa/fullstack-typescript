import data from "../data/patients.ts";
import type {
  Patient,
  NonSensitivePatient,
  newPatient,
  NewEntry,
  Entry,
} from "./types.ts";
import { v4 as uuidv4 } from "uuid";

const patients: Patient[] = data;

const getPatients = (): Patient[] => {
  return patients;
};

const getNonSensitivePatientData = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const addPatient = (patient: newPatient): Patient => {
  const newPatient = {
    id: uuidv4(),
    ...patient,
  };

  patients.push(newPatient);
  return newPatient;
};

const addEntry = (patientId: string, entry: NewEntry): Entry => {
  const newEntry = {
    id: uuidv4(),
    ...entry,
  };

  patients.find((p) => p.id === patientId)?.entries.push(newEntry);

  return newEntry;
};

export default {
  getPatients,
  getNonSensitivePatientData,
  addPatient,
  addEntry,
};
