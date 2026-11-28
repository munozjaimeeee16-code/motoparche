const contenedorInicio = document.getElementById('catalogoDestacadas');
const tresPrimeras = motosIniciales.slice(0, 3);

tresPrimeras.forEach(function(moto){
  const tarjeta = document.createElement('section');
  tarjeta.classList.add("tarjeta-moto");
  tarjeta.innerHTML ="<div class='div-img'><img src='" + moto.foto + "'></div>" +"<div class='texto-tarjeta'> <div class='marca-modelo'><h3>" + moto.marca + " " + moto.modelo + "</h3></div><div class='precio-kilometraje'><p><strong style='color: white'>$</strong>" + moto.precio + " <strong style='color: white'>-</strong> " + moto.kilometraje + " <strong style='color: white'>km</strong></p></div><div class='btn-detalle'>Ver detalle</div></div>";
  contenedorInicio.appendChild(tarjeta);
});