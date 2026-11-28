const contenedorMotos = document.getElementById("catalogo-motos");
const formAdmin = document.getElementById("formAdmin");
const formEliminar = document.getElementById("formEliminar")

function mostrarMotos() {
  if (!contenedorMotos) return;
  let motos = JSON.parse(localStorage.getItem("motos")) || [];
  
  motos.forEach(function(moto) {
    const tarjeta = document.createElement('section');
    tarjeta.classList.add("tarjeta-moto");
    tarjeta.innerHTML ="<div class='div-img'><img src='" + moto.foto + "'></div>" +"<div class='texto-tarjeta'> <div class='marca-modelo'><h3>" + moto.marca + " " + moto.modelo + "</h3></div><div class='precio-kilometraje'><p><strong style='color: white'>$</strong>" + moto.precio + " <strong style='color: white'>-</strong> " + moto.kilometraje + " <strong style='color: white'>km</strong></p></div><div class='btn-detalle'>Ver detalle</div></div>";
    contenedorMotos.appendChild(tarjeta);

    tarjeta.addEventListener('click', function(){
    window.location.href = `detalles.html?foto=${moto.foto}&marca=${moto.marca}&modelo=${moto.modelo}&kilometraje=${moto.kilometraje}&precio=${moto.precio}&descripcion=${moto.descripcion}`;

    });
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