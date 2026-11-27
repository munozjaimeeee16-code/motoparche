const contenedorMotos = document.getElementById("catalogo-motos");
const formAdmin = document.getElementById("formAdmin");
const formEliminar = document.getElementById("formEliminar")

function mostrarMotos() {
  if (!contenedorMotos) return;
  contenedorMotos.innerHTML = "";
  let motos = JSON.parse(localStorage.getItem("motos")) || [];
  
  motos.forEach(function(moto) {
    const tarjeta = document.createElement('section');
    tarjeta.classList.add("tarjeta-moto");
    tarjeta.innerHTML ="<img src='" + moto.foto + "'>" +"<h3>" + moto.marca + " " + moto.modelo + "</h3><p>$" + moto.precio + " - " + moto.kilometraje + " km</p><p>" + moto.descripcion + "</p>";
    contenedorMotos.appendChild(tarjeta);
  });
}

mostrarMotos();

if (formAdmin) {
  formAdmin.addEventListener("submit", function(e){
    e.preventDefault();
    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value;
    const kilometraje = document.getElementById("kilometraje").value;
    const precio = document.getElementById("precio").value;
    const descripcion = document.getElementById("descripcion").value;
    const foto = document.getElementById("foto").value;



    let motos = JSON.parse(localStorage.getItem("motos")) || [];
    motos.push({ foto, marca, modelo, kilometraje, precio, descripcion });
    localStorage.setItem("motos", JSON.stringify(motos));
    formAdmin.reset();
    alert("Moto guardada!");
  });
}

function eliminarMoto(eliminar){
    let motos = JSON.parse(localStorage.getItem("motos")) || [];
    motos.splice(eliminar, 1);
    localStorage.setItem("motos", JSON.stringify(motos));
}

const btnEliminar = document.getElementById("boton-eliminar");

if (btnEliminar) {
  btnEliminar.addEventListener("click", function(){
    const posicion = document.getElementById("ubicStorage").value;
    if (posicion){
      eliminarMoto(posicion);
      mostrarMotos();
  }
  });
}