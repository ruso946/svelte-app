<script>
  import SelectPlan from "./assets/SelectPlan.svelte";
  import { db } from "./configFirebase/firebasePacientes";
  import {
    onSnapshot,
    collection,
    addDoc,
    doc,
    updateDoc,
    getDocs,
    query,
    where,
    writeBatch,
  } from "firebase/firestore";
  import Toastify from "toastify-js";
  import Swal from "sweetalert2";
  import "sweetalert2/src/sweetalert2.scss";
  import {
    pacienteSeleccionado,
    apellidoSeleccionado,
    idPacienteSeleccionado,
    nombreSeleccionado,
  } from "./store";
  import SelectorPacientes from "./assets/SelectorPacientes.svelte";
  import { getPatientById, removePatientById } from "./modulos/moduloSeleccion";
  import { validatePatient } from "./modulos/moduloValidacion";

  export let pacientes = []; //array que viene del unsub de Padre.svelte que trae toda la db pacientes
  export let sesiones;
  export let planes;
  export let planSeleccionado;
  export let optionsPlan;

  let indicePlan; //prop a pasar a SelectPlan para actualizar la vista al cambiar de paciente en el SelectorPacientes

  let planSelect = "particular";

  let selectedPatientId;

  let SelectPlanVisible = false; //prop o estado de SelectPlan. Se va a usar para controlar el cambio de paciente sicnronizado con la vista del SelectPlan

  let prefix = "";
  let nombre = "";
  let apellido = "";
  let nroSocio = "";

  let pacientesFiltrada = [];
  let textoLabelPlan = "particular";

  $: {
    pacientesFiltrada = pacientes.filter((person) => {
      const name = `${person.apellido ?? ""}, ${person.nombre ?? ""}`;
      return name.toLowerCase().startsWith(prefix.toLowerCase());
    });
  }

  $: if (
    pacientesFiltrada.length > 0 &&
    !getPatientById(pacientesFiltrada, selectedPatientId)
  ) {
    selectedPatientId = pacientesFiltrada[0].id;
  }
  $: if (pacientesFiltrada.length === 0) selectedPatientId = undefined;

  $: selected = getPatientById(pacientesFiltrada, selectedPatientId);

  //el siguiente bloque reactivo if, aporta al store los valores necesarios
  //del paciente seleccionado en el Select de este componente:
  //el objeto pacienteSeleccionado, el apellido, la id
  $: {
    if (selected) {
      $pacienteSeleccionado = selected;
      $apellidoSeleccionado = selected.apellido ?? "";
      $nombreSeleccionado = selected.nombre ?? "";
      $idPacienteSeleccionado = selected.id;
    } else {
      $pacienteSeleccionado = undefined;
      $apellidoSeleccionado = "";
      $nombreSeleccionado = "";
      $idPacienteSeleccionado = "";
    }
  }

  $: reset_inputs(selected); // esta funcion hace que los campos del formulario se sincronicen con la seleccion del select pacientes

  const reset_inputs = (person) => {
    nombre = person?.nombre ?? "";
    apellido = person?.apellido ?? "";
    nroSocio = person?.nroSocio ?? "";
    planSeleccionado = person?.plan ?? "particular";
    const esParticular = !person || person.plan === "particular";
    SelectPlanVisible = !esParticular;
    textoLabelPlan = esParticular ? "particular" : "plan";
  };

  const patientFormData = () => ({
    nombre: String(nombre ?? "").trim(),
    apellido: String(apellido ?? "").trim(),
    nroSocio: String(nroSocio ?? "").trim(),
    plan: planSeleccionado,
  });

  const showValidationErrors = (errors) => {
    Toastify({
      text: errors.join(" "),
      duration: 5000,
      style: { background: "red" },
    }).showToast();
  };

  const agregarPaciente = async () => {
    const patientData = patientFormData();
    const errors = validatePatient(patientData, pacientes);
    if (errors.length > 0) {
      showValidationErrors(errors);
      return undefined;
    }

    try {
      const created = await addDoc(collection(db, "Pacientes"), {
        ...patientData,
        createdAt: new Date().toLocaleDateString(),
      });
      Toastify({
        text: "Nuevo paciente agregado",
      }).showToast();
      return created.id;
    } catch (error) {
      console.error(error);
      Toastify({
        text: "No se pudo agregar el paciente.",
        style: { background: "red" },
      }).showToast();
      return undefined;
    }
  };

  const create = async () => {
    const patientId = await agregarPaciente();
    if (patientId) {
      selectedPatientId = patientId;
    }
  };

  const actualizarPaciente = async (selected) => {
    try {
      await updateDoc(doc(db, "Pacientes", selected.id), selected);
      Toastify({
        text: `paciente ${selected.apellido}, ${selected.nombre} actualizado`,
        style: {
          background: "linear-gradient(to right, #00b09b, #96c93d)",
        },
      }).showToast();
      return true;
    } catch (error) {
      console.error(error);
      Toastify({
        text: "No se pudo actualizar el paciente.",
        style: { background: "red" },
      }).showToast();
      return false;
    }
  };

  /*esta funcion responde al boton de update del crud.
   Primero copia en el array selected los valores de los inputs del formulario.
   Despues llama a la funcion actualizarPaciente con el argumento del array selected
   para que copie esos datos en la base de datos de firestore
  */
  const update = async () => {
    if (!selected?.id) return;

    const updatedPatient = {
      ...selected,
      ...patientFormData(),
    };
    const errors = validatePatient(updatedPatient, pacientes);
    if (errors.length > 0) {
      showValidationErrors(errors);
      return;
    }

    if (!(await actualizarPaciente(updatedPatient))) return;
    pacientes = pacientes.map((patient) =>
      patient.id === updatedPatient.id ? updatedPatient : patient
    );
  };

  const borrarConfirmado = async (patient) => {
    const q = query(
      collection(db, "sesiones"),
      where("pacienteID", "==", patient.id)
    );

    const sessions = await getDocs(q);
    let offset = 0;
    while (sessions.docs.length - offset > 499) {
      const batch = writeBatch(db);
      sessions.docs
        .slice(offset, offset + 499)
        .forEach((sessionDoc) => batch.delete(sessionDoc.ref));
      await batch.commit();
      offset += 499;
    }

    const finalBatch = writeBatch(db);
    sessions.docs
      .slice(offset)
      .forEach((sessionDoc) => finalBatch.delete(sessionDoc.ref));
    finalBatch.delete(doc(db, "Pacientes", patient.id));
    await finalBatch.commit();
  };

  const remove = async () => {
    if (!selected?.id) return;

    const patientToDelete = selected;
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will also delete the patient's sessions.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await borrarConfirmado(patientToDelete);
      pacientes = removePatientById(pacientes, patientToDelete.id);
      selectedPatientId = undefined;
      Toastify({
        text: "Paciente y sesiones eliminados",
        style: { background: "red" },
      }).showToast();
    } catch (error) {
      console.error(error);
      await Swal.fire(
        "No se pudo eliminar",
        "No se pudo completar el borrado. Verifica los datos en Firestore.",
        "error"
      );
    }
  };
  const previaActualizaPaciente = async (planSeleccionado) => {
    if (!selected?.id) return;

    const updatedPatient = {
      ...selected,
      plan: planSeleccionado,
      ...patientFormData(),
    };
    const errors = validatePatient(updatedPatient, pacientes);
    if (errors.length > 0) {
      showValidationErrors(errors);
      return;
    }

    if (!(await actualizarPaciente(updatedPatient))) return;
    pacientes = pacientes.map((patient) =>
      patient.id === updatedPatient.id ? updatedPatient : patient
    );
  };
  const cambioPlan = async (event) => {
    if (!selected) return;
    planSeleccionado = event.detail;
    if (selected.plan?.plan !== planSeleccionado.plan) {
      await previaActualizaPaciente(planSeleccionado);
    }
  };

  const modificaLabelPlan = (esParticular) => {
    //si el argumento es true, lo pinta como particular
    if (esParticular) {
      textoLabelPlan = "particular";
      SelectPlanVisible = false;
    } else {
      textoLabelPlan = "plan";
      SelectPlanVisible = true;
    }
  };

  const handleSelectorPacientes = (event) => {
    const planSelect = event.detail[1];
    selectedPatientId = event.detail[2];
    const planSelectNombrePlan =
      typeof planSelect === "string" ? "particular" : planSelect.plan;

    planSeleccionado =
      planSelectNombrePlan === "particular"
        ? "particular"
        : getPatientById(pacientesFiltrada, selectedPatientId)?.plan;
    if (planSeleccionado != "particular") {
      indicePlan = planes.findIndex(
        (plan) => plan["plan"] === planSelectNombrePlan
      );
    }
    const esParticular = planSelectNombrePlan === "particular";

    modificaLabelPlan(esParticular);
  };

  const clickCheckPlan = async (event) => {
    // funcion que trae el evento del checkbox del componente
    const noEsParticular = event.detail.valor.SelectPlanVisible; // SelectPlan para controlar en este componente lo que
    if (!noEsParticular) {
      planSeleccionado = "particular";
    } else if (noEsParticular && planSeleccionado == "particular") {
      if (planes.length === 0) {
        showValidationErrors(["No hay planes disponibles para seleccionar."]);
        modificaLabelPlan(false);
        return;
      }
      planSeleccionado = planes[0] ?? "particular";
    }
    await previaActualizaPaciente(planSeleccionado);
    modificaLabelPlan(!noEsParticular);
  };

  function copyToClipboard(e) {
    /* Obtener el campo de entrada */
    const input = document.getElementById("inputNroSocio");

    console.log(`input ${input}`);

    /* Seleccionar el texto del campo de entrada */
    input.select();
    input.setSelectionRange(0, 99999); /* Para dispositivos móviles */

    /* Copiar el texto seleccionado al portapapeles */
    document.execCommand("copy");

    /* Alerta o retroalimentación para el usuario */
    //alert("Texto copiado al portapapeles: " + input.value);
  }
</script>

<body>
  <div id="botones">
    <div class="buttons">
      <button
        on:click={create}
        disabled={!String(nombre ?? "").trim() ||
          !String(apellido ?? "").trim() ||
          !planSeleccionado ||
          (planSeleccionado !== "particular" &&
            !String(nroSocio ?? "").trim())}
        >create</button
      >
      <button
        on:click={update}
        disabled={!String(nombre ?? "").trim() ||
          !String(apellido ?? "").trim() ||
          !planSeleccionado ||
        (planSeleccionado !== "particular" &&
          !String(nroSocio ?? "").trim()) ||
          !selected}>update</button
      >
      <button on:click={remove} disabled={!selected}>delete</button>
    </div>
  </div>

  <div id="filter">
    <label for="filterPrefix">filtrar por apellido</label><input
      name="filterPrefix"
      id="filterPrefix"
      placeholder="filter prefix"
      bind:value={prefix}
    />
    <!--este prefix es la base para filtrar el array pacientes-->
  </div>

  <div id="selectPacientes">
    <!--  el SelectorPacientes trae un evento personalizado que actualiza el indice de la listaFiltrada de pacientes-->
    <SelectorPacientes
      on:cambioSelectPaciente={handleSelectorPacientes}
      bind:selectedPatientId
      {pacientesFiltrada}
      {planSelect}
    />
  </div>

  <div id="formInputsI">
    <label for="nombre">nombre</label><input
      name="nombre"
      id="nombre"
      bind:value={nombre}
      placeholder="nombre"
    />
    <label for="apellido">apellido</label><input
      name="apellido"
      id="apellido"
      bind:value={apellido}
      placeholder="apellido"
    />
  </div>

  <div id="formInputsD">
    <label for="inputNroSocio">nº socio</label>
    <div class="formRow">
      <input
        id="inputNroSocio"
        name="nroSocio"
        bind:value={nroSocio}
        placeholder="nro de Socio"
        disabled={planSeleccionado === "particular"}
      />
      <button
        on:click={copyToClipboard}
        disabled={planSeleccionado === "particular"}>✎</button
      >
    </div>
    <label id="labelPlan" for="plan">{textoLabelPlan}</label>
    <SelectPlan
      on:cambioPlan={cambioPlan}
      on:clickCheckPlan={clickCheckPlan}
      {planes}
      {planSeleccionado}
      {SelectPlanVisible}
      {indicePlan}
    />
  </div>
</body>

<style>
  * {
    font-family: inherit;
    font-size: inherit;
    margin: 0;
  }

  body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 0.5fr 1fr 0.3fr 0.3fr;
    grid-template-areas:
      "filter filter"
      "selectPacientes selectPacientes"
      "botones botones"
      "formInputsI formInputsD"
      "selectPlan selectPlan";
  }

  #filter {
    grid-area: filter;
    display: flex;
    flex-direction: column;
    place-items: start;
    padding: 3px;
    justify-items: center;
    align-items: center;
    background-color: rgb(58, 78, 78);
  }

  #filter input {
    max-width: 200px;
  }

  #filter label {
    max-width: 200px;
    text-align: start;
  }

  #botones {
    grid-area: botones;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: baseline;
    background-color: rgb(58, 78, 78);
  }

  #selectPacientes {
    grid-area: selectPacientes;
    place-items: start;
    padding: 3px;
    justify-items: center;
    align-items: start;
    background-color: rgb(58, 78, 78);
  }

  #formInputsD {
    grid-area: formInputsD;
  }

  #formInputsI {
    grid-area: formInputsI;
  }

  #formInputsD input {
    text-align: end;
  }

  #formInputsI,
  #formInputsD {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: start;
    padding: 0.5em;
    background-color: rgb(58, 78, 78);
    padding: 3px;
  }

  .formRow {
    display: flex;
    align-items: center;
  }

  .formRow label {
    margin-right: 5px;
  }

  label {
    display: inline;
    margin: 0;
    width: 80%;
    text-align: end;
    color: aliceblue;
    font-size: x-small;
    margin-top: 3px;
  }

  input {
    margin: 0;
    width: 80%;
    font-size: medium;
    background-color: rgb(58, 78, 78);
    color: blanchedalmond;
  }

  .buttons {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    gap: 0.5em;
  }
  
  button {
    background-color: rgb(58, 49, 49);
    color: rgb(193, 176, 150);
  }
</style>
