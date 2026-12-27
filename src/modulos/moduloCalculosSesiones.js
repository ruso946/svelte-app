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

export const calculatePatientDebt = (sessions, patientId) => {
  const totals = {
    totalSessionValue: 0,
    totalPayments: 0,
    invalidSessionCount: 0,
  };
  if (!patientId) {
    return { ...totals, debt: 0 };
  }

  sessions.forEach((session) => {
    if (session.pacienteID !== patientId) {
      return;
    }

    const sessionValue = parseNonNegativeAmount(session.valorSesion);
    const payment = parseNonNegativeAmount(session.valorPago);
    if (sessionValue === undefined || payment === undefined) {
      totals.invalidSessionCount += 1;
      return;
    }

    totals.totalSessionValue += sessionValue;
    totals.totalPayments += payment;
  });

  return {
    ...totals,
    debt:
      totals.invalidSessionCount > 0
        ? null
        : Math.max(totals.totalSessionValue - totals.totalPayments, 0),
  };
};

const parseNonNegativeAmount = (value) => {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return undefined;
  }

  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : undefined;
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
