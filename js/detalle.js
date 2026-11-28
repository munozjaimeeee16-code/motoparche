const parametros = new URLSearchParams(window.location.search);
const det_foto = parametros.get('foto');
const det_marca = parametros.get('marca');
const det_modelo = parametros.get('modelo');
const det_kilometraje = parametros.get('kilometraje');
const det_precio = parametros.get('precio');
const det_descripcion = parametros.get('descripcion');

const fotoDetalle = document.getElementById("foto-detalle");
const nombreDetalle = document.getElementById("nombre-detalle");
const precioDetalle = document.getElementById("precio-detalle");
const marcaDetalle = document.getElementById("detalle_marca");
const modeloDetalle = document.getElementById("detalle_modelo");
const kilometrajeDetalle = document.getElementById("detalle_kilometraje");
const descripcionDetalle = document.getElementById("detalle_descripcion");
const btnPedir = document.getElementById("pedir")

fotoDetalle.innerHTML ="<img src='" + det_foto + "'>"
nombreDetalle.textContent = det_marca + " " + det_modelo;
precioDetalle.textContent= "$"+det_precio
marcaDetalle.textContent= det_marca;
modeloDetalle.textContent= det_modelo;
kilometrajeDetalle.textContent= det_kilometraje + " km";
descripcionDetalle.textContent=det_descripcion;

function whapp(){
  let mensaje = "Hola, quiero información de la moto " + det_marca + " " + det_modelo + " ¿Sigue disponible?";
  let link = "https://wa.me/573136863341?text=" + encodeURIComponent(mensaje);
  window.open(link, "_blank");
}


btnPedir.addEventListener("click", whapp())