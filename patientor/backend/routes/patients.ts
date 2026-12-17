import express, { type Request, type Response } from "express";
import { z } from "zod";
import patientService from "../services/patientService.ts";
import {
  errorMiddleware,
  newPatientParser,
  newEntryParser,
} from "../middleware.ts";
import { type NewEntry, type newPatient } from "../services/types.ts";

const router = express.Router();

router.get("/", (_req, res) => {
  const data = patientService.getNonSensitivePatientData();
  res.send(data);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const data = patientService.getPatients();
  const patient = data.find((p) => p.id === id);
  res.send(patient);
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, newPatient>, res: Response) => {
    try {
      const addedPatient = patientService.addPatient(req.body);
      res.json(addedPatient);
    } catch (error: unknown) {
      if (error instanceof z.ZodError) {
        res.status(400).send({ error: error.issues });
      } else {
        res.status(400).send({ error: "unknown error" });
      }
    }
  },
);

router.post(
  "/:id/entries",
  newEntryParser,
  (req: Request<{ id: string }, unknown, NewEntry>, res: Response) => {
    const id = req.params.id;
    try {
      const addedEntry = patientService.addEntry(id, req.body);
      res.json(addedEntry);
    } catch (error: unknown) {
      if (error instanceof z.ZodError) {
        res.status(400).send({ error: error.issues });
      } else {
        res.status(400).send({ error: "unknown error" });
      }
    }
  },
);

router.use(errorMiddleware);

export default router;
