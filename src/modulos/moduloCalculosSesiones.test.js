import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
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
});
