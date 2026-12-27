export const getPatientById = (patients, patientId) =>
  patients.find((patient) => patient.id === patientId);

export const removePatientById = (patients, patientId) =>
  patients.filter((patient) => patient.id !== patientId);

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
