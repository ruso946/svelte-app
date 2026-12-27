import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calculatePatientDebt,
  calculateGroupSubtotals,
  sumPatientPaymentsForMonth,
} from "./moduloCalculosSesiones.js";

describe("session calculations", () => {
  it("sums patient payments for only the selected month and year", () => {
    const sessions = [
      {
        pacienteID: "p1",
        diaSesion: "2026-04-02",
        valorPago: 300,
        valorSesion: 900,
      },
      {
        pacienteID: "p1",
        diaSesion: "2025-04-02",
        valorPago: 700,
        valorSesion: 900,
      },
      {
        pacienteID: "p2",
        diaSesion: "2026-04-02",
        valorPago: 1000,
        valorSesion: 1000,
      },
    ];

    assert.equal(sumPatientPaymentsForMonth(sessions, "p1", 4, 2026), 300);
  });

  it("calculates subtotals from real rows without a sentinel record", () => {
    const records = [
      { plan: "Plan A", valorPago: 200, valorSesion: 500 },
      { plan: "Plan B", valorPago: 800, valorSesion: 1000 },
      { plan: "Plan A", valorPago: 100, valorSesion: 500 },
    ];

    assert.deepEqual(calculateGroupSubtotals(records, "plan", "Plan A"), {
      count: 2,
      payments: 300,
      sessionValues: 1000,
    });
  });

  it("calculates all-time debt for only the selected patient", () => {
    const sessions = [
      { pacienteID: "p1", valorSesion: 60000, valorPago: 25000 },
      { pacienteID: "p2", valorSesion: 100000, valorPago: 0 },
      { pacienteID: "p1", valorSesion: 40000, valorPago: 30000 },
    ];

    assert.deepEqual(calculatePatientDebt(sessions, "p1"), {
      totalSessionValue: 100000,
      totalPayments: 55000,
      invalidSessionCount: 0,
      debt: 45000,
    });
  });

  it("reports no debt when payments cover or exceed session values", () => {
    assert.equal(
      calculatePatientDebt(
        [{ pacienteID: "p1", valorSesion: 50000, valorPago: 60000 }],
        "p1"
      ).debt,
      0
    );
  });

  it("does not present a partial debt when a session has invalid amounts", () => {
    assert.equal(
      calculatePatientDebt(
        [{ pacienteID: "p1", valorSesion: 50000, valorPago: "" }],
        "p1"
      ).debt,
      null
    );
  });
});
