# para hacer desde el consultorio que todas las ramas queden como una remota:
git checkout "rama que quiero modificar para que quede como una remota"
  
git reset --hard origin/"rama remota que quiero imitar en la actual"

# deploy en github pages en la carpeta docs, en la rama gh-pages-docs
Se tuvo que hacer así porque no encuentro la manera de hacer que gh-pages me deje seleccionar la carpeta dist para hacer el deploy automatico
Para eso, tuve que cambiar el archivo vite.config.js y agregar las lineas que indican hacer el build en docs
Entonces, cada vez que hago una modificacion a la rama gh-pages-docs del remoto, se hace un deploy automatico.
Para eso hay que hacer:
  git checkout gh-pages-docs
  npm run build
  git add .
  git commit -m"mensaje del commit que va al deploy"
  git push
  
Se recomienda tener esa rama sincronizada con master y main, una vez que se compruebe que los cambios son satisfactorios.
  
# Autenticación

El acceso usa Firebase Authentication con correo y contraseña. En Firebase Console, habilita el proveedor **Correo electrónico/contraseña** y crea las cuentas autorizadas; no hay registro público desde la aplicación. La configuración de Firebase se carga mediante las variables `VITE_FIREBASE_*` definidas en el entorno.

Las reglas de `firestore.rules` permiten leer y modificar cualquier documento solo a usuarios autenticados. En Firebase Console, abre **Firestore Database > Reglas**, copia el contenido de ese archivo y publícalo; todos los usuarios que crees en Firebase tendrán acceso completo. La autenticación de la interfaz por sí sola no protege Firestore. Ya no se utiliza `VITE_PASSWORD`.

# deploy en github pages en la carpeta docs, en la rama gh-pages-docs
Se tuvo que hacer así porque no encuentro la manera de hacer que gh-pages me deje seleccionar la carpeta dist para hacer el deploy automatico
Para eso, tuve que cambiar el archivo vite.config.js y agregar las lineas que indican hacer el build en docs
Entonces, cada vez que hago una modificacion a la rama gh-pages-docs del remoto, se hace un deploy automatico.
Para eso hay que hacer:
  git checkout gh-pages-docs
  npm run build
  git add .
  git commit -m"mensaje del commit que va al deploy"
  git push
  
Se recomienda tener esa rama sincronizada con master y main, una vez que se compruebe que los cambios son satisfactorios.
  

# Svelte + Vite

This template should help get you started developing with Svelte in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Svelte](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode).

## Need an official Svelte framework?

Check out [SvelteKit](https://github.com/sveltejs/kit#readme), which is also powered by Vite. Deploy anywhere with its serverless-first approach and adapt to various platforms, with out of the box support for TypeScript, SCSS, and Less, and easily-added support for mdsvex, GraphQL, PostCSS, Tailwind CSS, and more.

## Technical considerations

**Why use this over SvelteKit?**

- It brings its own routing solution which might not be preferable for some users.
- It is first and foremost a framework that just happens to use Vite under the hood, not a Vite app.

This template contains as little as possible to get started with Vite + Svelte, while taking into account the developer experience with regards to HMR and intellisense. It demonstrates capabilities on par with the other `create-vite` templates and is a good starting point for beginners dipping their toes into a Vite + Svelte project.

Should you later need the extended capabilities and extensibility provided by SvelteKit, the template has been structured similarly to SvelteKit so that it is easy to migrate.

**Why `global.d.ts` instead of `compilerOptions.types` inside `jsconfig.json` or `tsconfig.json`?**

Setting `compilerOptions.types` shuts out all other types not explicitly listed in the configuration. Using triple-slash references keeps the default TypeScript setting of accepting type information from the entire workspace, while also adding `svelte` and `vite/client` type information.

**Why include `.vscode/extensions.json`?**

Other templates indirectly recommend extensions via the README, but this file allows VS Code to prompt the user to install the recommended extension upon opening the project.

**Why enable `checkJs` in the JS template?**

It is likely that most cases of changing variable types in runtime are likely to be accidental, rather than deliberate. This provides advanced typechecking out of the box. Should you like to take advantage of the dynamically-typed nature of JavaScript, it is trivial to change the configuration.

**Why is HMR not preserving my local component state?**

HMR state preservation comes with a number of gotchas! It has been disabled by default in both `svelte-hmr` and `@sveltejs/vite-plugin-svelte` due to its often surprising behavior. You can read the details [here](https://github.com/rixo/svelte-hmr#svelte-hmr).

If you have state that's important to retain within a component, consider creating an external store which would not be replaced by HMR.

```js
// store.js
// An extremely simple external store
import { writable } from 'svelte/store'
export default writable(0)
```
