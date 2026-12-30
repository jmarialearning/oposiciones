async function cargarJson() {
  try {
    const respuesta = await fetch("opos21A.json");

    if (!respuesta.ok) {
      throw new Error(`Error al cargar el JSON: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    document.getElementById("opos21a").textContent = datos.titulo;

    const tabla = document.getElementById("tabla21a");

    datos.contestaciones.forEach((contestacion) => {
      const correcta = datos.correctas.find(
        (item) => item.numero === contestacion.numero
      );

      const fila = document.createElement("tr");

      const celdaPregunta = document.createElement("td");
      celdaPregunta.textContent = contestacion.numero;

      const celdaDada = document.createElement("td");
      celdaDada.textContent = contestacion.opcion || "—";

      const celdaCorrecta = document.createElement("td");
      celdaCorrecta.textContent = correcta?.opcion || "—";

      const celdaPuntuacion = document.createElement("td");
      var puntuacion = 0;
      if (!contestacion.opcion){
        puntuacion = 0;
      }
      else if (contestacion.opcion.toLowerCase() === correcta?.opcion.toLowerCase()){ 
        puntuacion = 0.2;
      }
      else {
        puntuacion = -0.06;
      }
      celdaPuntuacion.dataset.valor = puntuacion;
      celdaPuntuacion.textContent = puntuacion;
      if (puntuacion > 0){
        celdaPuntuacion.classList.add("puntuacionAcertada");
      } else if (puntuacion < 0) {
        celdaPuntuacion.classList.add("puntuacionFallada");
      } else{
        celdaPuntuacion.classList.add("puntuacionNoContestada");
      }
      fila.append(
        celdaPregunta,
        celdaDada,
        celdaCorrecta,
        celdaPuntuacion
      );

      tabla.appendChild(fila);
    });
  } catch (error) {
    console.error("No se pudieron cargar los datos:", error);
  }
  document.getElementById("sumarPuntuaciones").addEventListener("click",() =>{
    const celdas = document.querySelectorAll("#tabla21a td:last-child");
    const total = [...celdas].reduce(
        (suma, celda) => suma + Number(celda.dataset.valor),
        0
    );
    document.getElementById("notaFinal").textContent = total.toFixed(2) + " puntos.";
  });
}

document.addEventListener("DOMContentLoaded", cargarJson);
