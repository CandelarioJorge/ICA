import { cargarDatos } from "./Datos.js";

const lista = document.querySelector("#lista-eventos");
const estado = document.querySelector("#estado-eventos");

function crearTarjetaEvento(evento) {
  const columna = document.createElement("div");
  columna.className = "col";

  const tarjeta = document.createElement("article");
  tarjeta.className = "card h-100";

  const cuerpo = document.createElement("div");
  cuerpo.className = "card-body d-flex flex-column align-items-start p-4";

  const titulo = document.createElement("h3");
  titulo.className = "h5 card-title mb-3";
  titulo.textContent = evento.nombre;

  const descripcion = document.createElement("p");
  descripcion.className = "card-text mb-0";
  descripcion.style.whiteSpace = "pre-line";

const lineas = (evento.descripcion ?? "").split(/\r?\n/);

lineas.forEach((linea, indice) => {
  if (indice > 0) descripcion.append("\n");

  const fecha = linea.match(/^\s*(\d{4})\s*·\s*(.+)$/);

  if (fecha) {
    const anio = document.createElement("strong");
    anio.textContent = fecha[1];
    descripcion.append(anio, ` · ${fecha[2]}`);
  } else {
    descripcion.append(linea);
  }
});

  cuerpo.append(titulo, descripcion);

  const enlace = obtenerEnlaceConstancia(evento);

  if (enlace) {
    const pie = document.createElement("div");
    pie.className = "mt-auto pt-4";

    const boton = document.createElement("a");
    boton.className = "btn btn-outline-ica";
    boton.href = enlace;
    boton.textContent = "Ver constancia";
    boton.setAttribute("aria-label", `Ver constancia de ${evento.nombre}`);

    pie.append(boton);
    cuerpo.append(pie);
  }

  tarjeta.append(cuerpo);
  columna.append(tarjeta);

  return columna;
}

function obtenerEnlaceConstancia(evento) {
  if (evento.tieneConstancia !== true || !evento.enlaceConstancia?.trim()) {
    return null;
  }

  try {
    const url = new URL(evento.enlaceConstancia);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

async function mostrarEventos() {
  try {
    const eventos = await cargarDatos("eventos");

    lista.replaceChildren(...eventos.map(crearTarjetaEvento));
    estado.textContent = eventos.length ? "" : "Aún no hay eventos publicados.";
  } catch (error) {
    estado.textContent = "No se pudieron cargar los eventos. Intenta recargar la página.";
    console.error("Error al cargar los eventos del ICA:", error);
  }
}

mostrarEventos();