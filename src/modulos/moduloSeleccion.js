import { isValidDateInput } from "./moduloValidacion.js";

export const getPatientById = (patients, patientId) =>
  patients.find((patient) => patient.id === patientId);

export const removePatientById = (patients, patientId) =>
  patients.filter((patient) => patient.id !== patientId);

export const getLatestSessionValueForPatient = (
  sessions,
  patientId,
  fallback = 60000
) => {
  if (!patientId) {
    return fallback;
  }

  const latestSession = sessions.reduce((latest, session) => {
    const value = session.valorSesion;
    const numericValue = Number(value);
    if (
      session.pacienteID !== patientId ||
      !isValidDateInput(session.diaSesion) ||
      (typeof value !== "number" && typeof value !== "string") ||
      String(value).trim() === "" ||
      !Number.isFinite(numericValue) ||
      numericValue < 0
    ) {
      return latest;
    }

    if (!latest || session.diaSesion > latest.diaSesion) {
      return session;
    }

    return latest;
  }, undefined);

  return latestSession ? Number(latestSession.valorSesion) : fallback;
};

export const getSessionsForPatientAndMonth = (
  sessions,
  patientId,
  month
) => {
  if (!patientId) {
    return [];
  }

  return sessions.filter(
    (session) =>
      session.pacienteID === patientId &&
      typeof session.diaSesion === "string" &&
      Number(session.diaSesion.slice(5, 7)) === Number(month)
  );
};
