async function cargarJson() {
  const url = "htpps://jmarialearning.github.io/oposiciones/web/opos21Opcion2Ejer3/libros.json"
  const respuesta = await fetch(url);
  const libros = await respuesta.json();
  var titulosMasVendidos = document.getElementById("noticia1");
  titulosMasVendidos.textContent = "Listado de libros más vendidos";
  var otrosLibros = document.getElementById("noticia2");
  otrosLibros.textContent = "Otros libros de estos autores";
  libros.forEach(
    function (libro) {
      const main = document.createElement("li");
      main.appendChild(document.createTextNode(libro.titulo));
      const datos = document.createElement("ul");
      const autor = document.createElement("li");
      autor.textContent = $(libro.autor);
      datos.appendChild(autor);
      const editorial = document.createElement("li");
      editorial.textContent = $(libro.editorial);
      datos.appendChild(editorial);
      main.appendChild(datos);
      lista.appendChild(main);
    }
  )
}
document.addEventListener("DOMContentLoaded", cargarJson);
