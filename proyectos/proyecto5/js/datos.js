// datos.js
// Aqui guardo y cargo los libros de la biblioteca usando localStorage

// Esta es la llave con la que se guarda todo en el navegador
const LLAVE = "libros-aurora";

// Guarda la lista de libros en localStorage
// localStorage solo guarda texto, por eso uso JSON.stringify
function guardar(libros) {
  let texto = JSON.stringify(libros);
  localStorage.setItem(LLAVE, texto);
}

// Trae la lista de libros desde localStorage
// Si no hay nada guardado, devuelve una lista vacia
function cargar() {
  let texto = localStorage.getItem(LLAVE);

  // Si no hay nada guardado todavia
  if (texto === null) {
    return [];
  }

  // Convertimos el texto otra vez a un arreglo
  let libros = JSON.parse(texto);
  return libros;
}