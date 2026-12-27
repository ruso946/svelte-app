import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildBackupCollections } from "./moduloBackup.js";

describe("backup preparation", () => {
  it("uses stable document IDs and returns a deterministic collection plan", () => {
    const source = {
      Pacientes: [{ id: "p1", nombre: "Ana" }],
      sesiones: [{ id: "s1", pacienteID: "p1", valorPago: 300 }],
    };

    assert.deepEqual(buildBackupCollections(source, "20261227053000"), [
      {
        name: "Pacientes_20261227053000_BU",
        documents: [{ id: "p1", data: { nombre: "Ana" } }],
      },
      {
        name: "sesiones_20261227053000_BU",
        documents: [{ id: "s1", data: { pacienteID: "p1", valorPago: 300 } }],
      },
    ]);
    assert.equal(source.Pacientes[0].id, "p1");
  });

  it("rejects records without IDs rather than producing an incomplete backup", () => {
    assert.throws(
      () => buildBackupCollections({ pacientes: [{ nombre: "Ana" }] }, "backup"),
      /no tiene un ID válido/
    );
  });
});
