import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getPatientById,
  getSessionsForPatientAndMonth,
  removePatientById,
} from "./moduloSeleccion.js";

describe("patient and session selection", () => {
  it("finds a patient by ID rather than relying on a filtered-list index", () => {
    const patients = [
      { id: "p1", apellido: "Alvarez" },
      { id: "p2", apellido: "Brito" },
    ];

    assert.deepEqual(getPatientById(patients, "p2"), patients[1]);
  });

  it("removes only the patient with the confirmed ID", () => {
    const patients = [{ id: "p1" }, { id: "p2" }, { id: "p3" }];

    assert.deepEqual(removePatientById(patients, "p2"), [
      { id: "p1" },
      { id: "p3" },
    ]);
  });

  it("filters sessions by their patient ID and selected month", () => {
    const sessions = [
      { id: "s1", pacienteID: "p1", diaSesion: "2026-04-02" },
      { id: "s2", pacienteID: "p2", diaSesion: "2026-04-02" },
      { id: "s3", pacienteID: "p1", diaSesion: "2026-05-02" },
      { id: "s4", pacienteID: "other", metadata: "p1", diaSesion: "2026-04-09" },
    ];

    assert.deepEqual(
      getSessionsForPatientAndMonth(sessions, "p1", 4).map(
        (session) => session.id
      ),
      ["s1"]
    );
    assert.deepEqual(getSessionsForPatientAndMonth(sessions, "", 4), []);
  });
});
