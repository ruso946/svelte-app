<script>
  import CRUDPacientes from "./CRUDPacientes.svelte";
  import CRUDSesiones from "./CRUDSesiones.svelte";
  import { onMount } from "svelte";
  import { db } from "./configFirebase/firebasePacientes";
  import {
    collection,
    onSnapshot,
    setDoc,
    doc,
    writeBatch,
    updateDoc,
    getDocsFromServer,
  } from "firebase/firestore";
  import Toastify from "toastify-js";
  import { buildBackupCollections } from "./modulos/moduloBackup";
  let sesiones = [];
  let pacientes = [];
  let planes = [];
  let optionsPlan = [];
  let planSeleccionado = "particular";
  let backupInProgress = false;
  let estadoCarga = { sesiones: false, pacientes: false, planes: false };
  let errorCarga = "";

  const reportSubscriptionError = (nombreColeccion) => (error) => {
    console.error(`Error al suscribirse a ${nombreColeccion}:`, error);
    errorCarga = `No se pudieron cargar los datos de ${nombreColeccion}. Recarga la página o inténtalo más tarde.`;
  };

  //este onMount hace una suscripcion a las db "Pacientes", "planes" y "sesiones"
  onMount(() => {
    const unsubscribeFunctions = [];
    const sesionesRef = collection(db, "sesiones");
    const pacientesRef = collection(db, "Pacientes");
    const planesRef = collection(db, "planes");

    //hacer una consulta de suscripcion por mes para sacar el total por mes
    //por paciente y por todas las sesiones del mes

    const unsubscribeSesiones = onSnapshot(sesionesRef, (snapshot) => {
      sesiones = snapshot.docs
        .map((doc) => ({ ...doc.data(), id: doc.id }))
        .sort((a, b) =>
          String(a.diaSesion ?? "").localeCompare(String(b.diaSesion ?? ""))
        );
      estadoCarga = { ...estadoCarga, sesiones: true };
    }, reportSubscriptionError("sesiones"));

    console.log("desde onMount CRUDSesiones", sesiones);
    unsubscribeFunctions.push(unsubscribeSesiones);

    const unsubscribePacientes = onSnapshot(pacientesRef, (snapshot) => {
      pacientes = snapshot.docs
        .map((doc) => ({ ...doc.data(), id: doc.id }))
        .sort((a, b) =>
          String(a.apellido ?? "").localeCompare(String(b.apellido ?? ""))
        );
      estadoCarga = { ...estadoCarga, pacientes: true };
    }, reportSubscriptionError("pacientes"));
    unsubscribeFunctions.push(unsubscribePacientes);

    const unsubscribePlanes = onSnapshot(planesRef, (snapshot) => {
      planes = snapshot.docs
        .map((doc) => ({ ...doc.data(), id: doc.id }))
        .sort((a, b) =>
          String(a.plan ?? "").localeCompare(String(b.plan ?? ""))
        );
      estadoCarga = { ...estadoCarga, planes: true };
    }, reportSubscriptionError("planes"));
    unsubscribeFunctions.push(unsubscribePlanes);

    return () => {
      unsubscribeFunctions.forEach((unsubscribe) => unsubscribe());
    };
  });

  $: {
    if (planes.length != 0) {
      // este bloque reactivo detecta cuando está cargado el array optionsPlan
      console.log(planes); // para agregarle el valor "particular" y ordenarlo alfabéticamente.
      optionsPlan = planes.map((plan) => plan.plan); // Después será pasado a CRUDPacientes y a SelectPlan sucesivamente como prop
      optionsPlan.push("particular");
      optionsPlan.sort();
      console.log(optionsPlan);
    } else {
      console.log("no hay planes");
    }
  }

  ////////////////////////////////////////////////////////////////////////
  /// Para hacer un backup de sesiones, Pacientes y planes en firestore///
  ////////////////////////////////////////////////////////////////////////

  const backupColeccionesFirestore = async () => {
    if (backupInProgress) return;
    backupInProgress = true;
    const backupStartedAt = new Date().toISOString();
    const backupId = backupStartedAt.replace(/\D/g, "");

    try {
      const [sesionesSnapshot, planesSnapshot, pacientesSnapshot] =
        await Promise.all([
          getDocsFromServer(collection(db, "sesiones")),
          getDocsFromServer(collection(db, "planes")),
          getDocsFromServer(collection(db, "Pacientes")),
        ]);
      const recordsFromSnapshot = (snapshot) =>
        snapshot.docs.map((document) => ({
          ...document.data(),
          id: document.id,
        }));
      const backupCollections = buildBackupCollections(
        {
          sesiones: recordsFromSnapshot(sesionesSnapshot),
          planes: recordsFromSnapshot(planesSnapshot),
          Pacientes: recordsFromSnapshot(pacientesSnapshot),
        },
        backupId
      );
      const writes = backupCollections.flatMap(({ name, documents }) =>
        documents.map(({ id, data }) => ({
          ref: doc(db, name, id),
          data,
        }))
      );
      const collectionCounts = Object.fromEntries(
        backupCollections.map(({ name, documents }) => [
          name,
          documents.length,
        ])
      );
      const manifestRef = doc(collection(db, "backups"), backupId);
      await setDoc(manifestRef, {
        backupId,
        createdAt: backupStartedAt,
        status: "in_progress",
        collections: collectionCounts,
      });

      for (let offset = 0; offset < writes.length; offset += 500) {
        const batch = writeBatch(db);
        writes
          .slice(offset, offset + 500)
          .forEach(({ ref, data }) => batch.set(ref, data));
        await batch.commit();
      }

      await updateDoc(manifestRef, {
        status: "complete",
        completedAt: new Date().toISOString(),
      });

      Toastify({
        text: "Backup completo de pacientes, sesiones y planes.",
        style: { background: "linear-gradient(to right, #00b09b, #96c93d)" },
      }).showToast();
    } catch (error) {
      console.error("Error al completar el backup de Firestore:", error);
      Toastify({
        text: "El backup no se completó. Revisa Firestore antes de reintentarlo.",
        style: { background: "red" },
      }).showToast();
    } finally {
      backupInProgress = false;
    }
  };
</script>

<body>
  {#if errorCarga}
    <p class="estado error" role="alert">{errorCarga}</p>
  {:else if !estadoCarga.sesiones || !estadoCarga.pacientes || !estadoCarga.planes}
    <p class="estado" aria-live="polite">Cargando datos de Firestore...</p>
  {:else}
    <button
      on:click={backupColeccionesFirestore}
      disabled={backupInProgress}
    >
      {backupInProgress ? "generando backup..." : "generar backup firestore"}
    </button>
    <div class="contenedor-pacientes">
      <h5>Listados de Pacientes</h5>
      <CRUDPacientes
        {sesiones}
        {pacientes}
        {planes}
        {optionsPlan}
        {planSeleccionado}
      />
    </div>

    <div class="contenedor-sesiones">
      <CRUDSesiones {sesiones} {pacientes} {planes} {planSeleccionado} />
    </div>
  {/if}
</body>

<style>
  body {
    max-width: 100vh;
    margin: auto;
  }

  .contenedor-pacientes,
  .contenedor-sesiones {
    display: flex;
    max-width: 100vh;
    flex-direction: column;
    border: 0.2em solid black;
    padding: 3px;
    background-color: rgb(58, 78, 78);
    margin-bottom: 3px;
    text-align: center;
  }

  h5{
    color: blanchedalmond;
  }

  .estado {
    color: blanchedalmond;
    padding: 1rem;
    text-align: center;
  }

  .estado.error {
    color: #ffb3b3;
  }
</style>
