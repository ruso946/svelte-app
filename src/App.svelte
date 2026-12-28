<script>
  import { onMount } from "svelte";
  import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
  } from "firebase/auth";
  import { auth } from "./configFirebase/firebasePacientes";
  import Padre from "./Padre.svelte";
  let user = null;
  let email = "";
  let password = "";
  let loading = true;
  let submitting = false;
  let error = "";

  onMount(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (authenticatedUser) => {
        user = authenticatedUser;
        loading = false;
      },
      () => {
        error = "No se pudo comprobar la sesión. Recarga la página e inténtalo de nuevo.";
        loading = false;
      }
    );

    return unsubscribe;
  });

  const iniciarSesion = async () => {
    error = "";
    submitting = true;

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (authError) {
      if (
        authError.code === "auth/invalid-credential" ||
        authError.code === "auth/user-not-found" ||
        authError.code === "auth/wrong-password"
      ) {
        error = "El correo o la contraseña no son correctos.";
      } else if (authError.code === "auth/too-many-requests") {
        error = "Demasiados intentos. Espera un momento y vuelve a intentarlo.";
      } else {
        error = "No se pudo iniciar sesión. Inténtalo de nuevo.";
      }
    } finally {
      submitting = false;
    }
  };

  const cerrarSesion = async () => {
    error = "";
    try {
      await signOut(auth);
    } catch {
      error = "No se pudo cerrar la sesión. Inténtalo de nuevo.";
    }
  };
</script>

<main>
  {#if loading}
    <div class="ingreso" aria-live="polite">Comprobando sesión...</div>
  {:else if user}
    <div class="contenedorPadre">
      <header class="barra-sesion">
        <span>{user.email}</span>
        <button class="btn btn-outline-secondary" type="button" on:click={cerrarSesion}>
          Cerrar sesión
        </button>
      </header>
      {#if error}
        <p class="mensaje-error" role="alert">{error}</p>
      {/if}
      <Padre />
    </div>
  {:else}
    <div class="ingreso">
      <form class="formulario-ingreso" on:submit|preventDefault={iniciarSesion}>
        <h1>Iniciar sesión</h1>
        <label for="email">Correo electrónico</label>
        <input
          id="email"
          class="form-control"
          type="email"
          autocomplete="username"
          bind:value={email}
          required
        />
        <label for="password">Contraseña</label>
        <input
          id="password"
          class="form-control"
          type="password"
          autocomplete="current-password"
          bind:value={password}
          required
        />
        {#if error}
          <p class="mensaje-error" role="alert">{error}</p>
        {/if}
        <button class="btn btn-success" type="submit" disabled={submitting}>
          {submitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  {/if}
</main>

<style>
  * {
    margin: 0;
  }

  main {
    margin: auto;
  }

  .contenedorPadre {
    display: flex;
    flex-direction: column;
    max-width: 100vh;
    margin: auto;
  }

  .ingreso {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 1rem;
    background-color: #404040;
    color: #8C8C8C;
  }

  .formulario-ingreso {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: min(100%, 24rem);
  }

  h1 {
    color: #EFF3F5;
  }

  .barra-sesion {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem 0;
  }

  .mensaje-error {
    color: #f8d7da;
    margin: 0;
  }
</style>
