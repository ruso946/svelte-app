export const sumPatientPaymentsForMonth = (
  sessions,
  patientId,
  month,
  year
) => {
  if (!patientId) return 0;

  const selectedMonth = String(month).padStart(2, "0");
  const selectedYear = String(year);

  return sessions.reduce((total, session) => {
    if (
      session.pacienteID !== patientId ||
      typeof session.diaSesion !== "string" ||
      session.diaSesion.slice(0, 4) !== selectedYear ||
      session.diaSesion.slice(5, 7) !== selectedMonth
    ) {
      return total;
    }

    const payment = Number(session.valorPago ?? 0);
    return total + (Number.isFinite(payment) ? payment : 0);
  }, 0);
};

export const calculateGroupSubtotals = (records, key, value) => {
  const group = records.filter((record) => record[key] === value);
  return group.reduce(
    (totals, record) => ({
      count: totals.count + 1,
      payments: totals.payments + (Number(record.valorPago) || 0),
      sessionValues: totals.sessionValues + (Number(record.valorSesion) || 0),
    }),
    { count: 0, payments: 0, sessionValues: 0 }
  );
};
