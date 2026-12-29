async function cargarJson() {
  const url = "libros.json"
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  var titulosMasVendidos = document.getElementById("noticia1");
  titulosMasVendidos.textContent = datos.noticia1;
  var otrosLibros = document.getElementById("noticia2");
  otrosLibros.textContent = datos.noticia2;
  datos.libros.forEach((libro) => {
    const main = document.createElement("li");
    main.appendChild(document.createTextNode(libro.titulo));
    const datos = document.createElement("ul");
    datos.className += "creadoJS";
    const autor = document.createElement("li");
    autor.textContent = libro.autor;
    datos.appendChild(autor);
    const editorial = document.createElement("li");
    editorial.textContent = libro.editorial;
    datos.appendChild(editorial);
    main.appendChild(datos);
    var lista = document.getElementById("lista");
    lista.appendChild(main);
    var mas = document.getElementById("masLibros");
    libro.otros.forEach((titulo) => {
      const datosMas = document.createElement("li");
      datosMas.textContent = titulo;
      mas.appendChild(datosMas);
    })
    
  });
}
document.addEventListener("DOMContentLoaded", cargarJson);
