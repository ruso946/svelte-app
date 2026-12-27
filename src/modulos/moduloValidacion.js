export const isValidDateInput = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

export const validatePatient = (patient, existingPatients = []) => {
  const errors = [];
  if (!String(patient.nombre ?? "").trim()) {
    errors.push("El nombre es obligatorio.");
  }
  if (!String(patient.apellido ?? "").trim()) {
    errors.push("El apellido es obligatorio.");
  }
  if (
    patient.plan !== "particular" &&
    !String(patient.nroSocio ?? "").trim()
  ) {
    errors.push("El número de socio es obligatorio.");
  }

  const validPlan =
    patient.plan === "particular" ||
    (patient.plan &&
      typeof patient.plan === "object" &&
      typeof patient.plan.plan === "string" &&
      patient.plan.plan.trim());
  if (!validPlan) {
    errors.push("Selecciona un plan válido.");
  }

  const memberNumber = String(patient.nroSocio ?? "")
    .trim()
    .toLowerCase();
  if (
    patient.plan !== "particular" &&
    memberNumber &&
    existingPatients.some(
      (existingPatient) =>
        existingPatient.id !== patient.id &&
        String(existingPatient.nroSocio ?? "")
          .trim()
          .toLowerCase() === memberNumber
    )
  ) {
    errors.push("Ya existe un paciente con ese número de socio.");
  }

  return errors;
};

export const validateSession = (session) => {
  const errors = [];
  const paymentProvided =
    session.valorPago !== "" &&
    session.valorPago !== null &&
    session.valorPago !== undefined;
  const sessionValueProvided =
    session.valorSesion !== "" &&
    session.valorSesion !== null &&
    session.valorSesion !== undefined;
  const valorPago = Number(session.valorPago);
  const valorSesion = Number(session.valorSesion);

  if (!paymentProvided || !Number.isFinite(valorPago) || valorPago < 0) {
    errors.push("El pago debe ser un importe válido mayor o igual a cero.");
  }
  if (
    !sessionValueProvided ||
    !Number.isFinite(valorSesion) ||
    valorSesion < 0
  ) {
    errors.push("El valor de la sesión debe ser válido y no negativo.");
  }
  if (!isValidDateInput(session.diaSesion)) {
    errors.push("La fecha de sesión no es válida.");
  }
  if (valorPago > 0 && !session.fechaPago) {
    errors.push("Indica una fecha de pago válida.");
  } else if (session.fechaPago && !isValidDateInput(session.fechaPago)) {
    errors.push("La fecha de pago no es válida.");
  }

  return errors;
};
