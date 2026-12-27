import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validatePatient, validateSession } from "./moduloValidacion.js";

describe("form validation", () => {
  it("rejects blank patient fields and accepts trimmed values", () => {
    assert.equal(validatePatient({ nombre: "  ", apellido: "", nroSocio: "" }).length, 4);
    assert.deepEqual(
      validatePatient({
        nombre: " Ana ",
        apellido: " Pérez ",
        nroSocio: " 123 ",
        plan: "particular",
      }),
      []
    );
  });

  it("prevents duplicate member numbers across plans", () => {
    const existingPatients = [
      { id: "p1", nroSocio: " 123 ", plan: { plan: "Plan A" } },
    ];

    assert.ok(
      validatePatient(
        {
          nombre: "Ana",
          apellido: "Pérez",
          nroSocio: "123",
          plan: { plan: "plan a" },
        },
        existingPatients
      ).some((error) => error.includes("número de socio"))
    );
    assert.ok(
      validatePatient(
        {
          nombre: "Ana",
          apellido: "Pérez",
          nroSocio: "123",
          plan: { plan: "Plan B" },
        },
        existingPatients
      ).some((error) => error.includes("número de socio"))
    );
    assert.deepEqual(
      validatePatient(
        {
          nombre: "Ana",
          apellido: "Pérez",
          nroSocio: "456",
          plan: { plan: "Plan B" },
        },
        existingPatients
      ),
      []
    );
  });

  it("allows a particular patient without a member number but requires one for plans", () => {
    assert.deepEqual(
      validatePatient({
        nombre: "Ana",
        apellido: "Pérez",
        nroSocio: "",
        plan: "particular",
      }),
      []
    );
    assert.ok(
      validatePatient({
        nombre: "Ana",
        apellido: "Pérez",
        nroSocio: "",
        plan: { plan: "Plan A" },
      }).some((error) => error.includes("número de socio"))
    );
  });

  it("rejects impossible dates, negative amounts, and missing payment dates", () => {
    assert.equal(
      validateSession({
        valorPago: -1,
        valorSesion: -500,
        diaSesion: "2026-02-30",
        fechaPago: "",
      }).length,
      3
    );
    assert.ok(
      validateSession({
        valorPago: 100,
        valorSesion: 500,
        diaSesion: "2026-02-28",
        fechaPago: "",
      }).includes("Indica una fecha de pago válida.")
    );
    assert.ok(
      validateSession({
        valorPago: "",
        valorSesion: 500,
        diaSesion: "2026-02-28",
        fechaPago: "",
      }).some((error) => error.startsWith("El pago"))
    );
    assert.deepEqual(
      validateSession({
        valorPago: 0,
        valorSesion: 500,
        diaSesion: "2026-02-28",
        fechaPago: "",
      }),
      []
    );
  });
});
