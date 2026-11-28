const URL_API = "https://script.google.com/macros/s/AKfycbzaC7ce2TtqPQlpS6RvgmqhU3PPemGMFBdGDHPPBuhpYIhmuOLjEIO4sShRDL_AoBQ/exec";

export async function cargarDatos(recurso) {
  const url = new URL(URL_API);
  url.searchParams.set("recurso", recurso);

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`La API respondió con HTTP ${respuesta.status}.`);
  }

  const resultado = await respuesta.json();

  if (resultado.ok !== true || !Array.isArray(resultado.data)) {
    throw new Error(resultado.mensaje || "La API devolvió un formato inesperado.");
  }

  return resultado.data;
}