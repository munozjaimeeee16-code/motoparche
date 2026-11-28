const todasMotos = document.getElementById("catalogo-motos");
const catalogoDestacadas = document.getElementById("catalogoDestacadas");
const motosIniciales = [
  {
    foto: "https://grupouma.com/colombia/wp-content/uploads/sites/2/2025/09/grupo-uma-pulsar-ns-200-fi-abs-sc-gris-onix-form.webp",
    marca: "Bajaj",
    modelo: "Pulsar NS 200",
    kilometraje: "15000",
    precio: "12000000",
    descripcion: "Moto en excelente estado, papeles al dia"
  },
  {
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzyxoBcbosvEdX-pvcH_-VpCljbUBowO5QIQNkPfhIcTLVdXIj6F6Fx_w&s=10",
    marca: "Yamaha",
    modelo: "NMax",
    kilometraje: "8000",
    precio: "14500000",
    descripcion: "Automatica, lista para traspaso"
  },
  {
    foto: "https://www.motohithonda.com/wp-content/uploads/2024/12/Honda-CB190R-Azul.webp",
    marca: "Honda",
    modelo: "CB 190R",
    kilometraje: "22000",
    precio: "11000000",
    descripcion: "Muy cuidada, llantas nuevas, SOAT al dia"
  },
  {
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1-4_5M_X5NlfN3zHdQygAWeml_e4KYeZDO0T6pQVIHA&s=10",
    marca: "Suzuki",
    modelo: "Gixxer 250 SF",
    kilometraje: "12000",
    precio: "16500000",
    descripcion: "Deportiva, full inyeccion, unico dueño"
  },
  {
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzyHJCTefa4mdNeQXavSgsaiNx79hgCh1zaMvompJOGA&s=10",
    marca: "AKT",
    modelo: "NKD 125",
    kilometraje: "18000",
    precio: "5200000",
    descripcion: "Economica, ideal para trabajar, papeles al dia"
  },
  {
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEljYfh9vqhvK6dGLn7u0koWkVQ_4pgX5iTWr3Dk2AQw&s=10",
    marca: "KTM",
    modelo: "Duke 200",
    kilometraje: "10000",
    precio: "15800000",
    descripcion: "Potente y liviana, mantenimientos en KTM"
  },
  {
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRexhV9OVTSOgDdhhbddR-IqMQC8aeYmsi_A0yS4ugp6svpJvmAkpeD0aHU&s=10",
    marca: "Yamaha",
    modelo: "MT-03",
    kilometraje: "9500",
    precio: "24500000",
    descripcion: "Casi nueva, sin caidas, lista para traspaso"
  },
  {
    foto: "https://www.motohithonda.com/wp-content/uploads/2023/03/nueva-pcx160-abs-gris.webp",
    marca: "Honda",
    modelo: "PCX 160",
    kilometraje: "5000",
    precio: "17200000",
    descripcion: "Automatica premium, muy comoda para la ciudad"
  }
];


if (todasMotos){
    motosIniciales.forEach(function(moto) {
        const tarjeta = document.createElement('section');
        tarjeta.classList.add("tarjeta-moto");
        tarjeta.innerHTML ="<div class='div-img'><img src='" + moto.foto + "'></div>" +"<div class='texto-tarjeta'> <div class='marca-modelo'><h3>" + moto.marca + " " + moto.modelo + "</h3></div><div class='precio-kilometraje'><p><strong style='color: white'>$</strong>" + moto.precio + " <strong style='color: white'>-</strong> " + moto.kilometraje + " <strong style='color: white'>km</strong></p></div><div class='btn-detalle'>Ver detalle</div></div>";
        todasMotos.appendChild(tarjeta);
        tarjeta.addEventListener('click', function(){
        window.location.href = `detalles.html?foto=${moto.foto}&marca=${moto.marca}&modelo=${moto.modelo}&kilometraje=${moto.kilometraje}&precio=${moto.precio}&descripcion=${moto.descripcion}`;

        });



        return tarjeta;
    });
}else{

        const tresPrimeras = motosIniciales.slice(0, 4);

        tresPrimeras.forEach(function(moto) {
        const tarjeta = document.createElement('section');
        tarjeta.classList.add("tarjeta-moto");
        tarjeta.innerHTML ="<div class='div-img'><img src='" + moto.foto + "'></div>" +"<div class='texto-tarjeta'> <div class='marca-modelo'><h3>" + moto.marca + " " + moto.modelo + "</h3></div><div class='precio-kilometraje'><p><strong style='color: white'>$</strong>" + moto.precio + " <strong style='color: white'>-</strong> " + moto.kilometraje + " <strong style='color: white'>km</strong></p></div><div class='btn-detalle'>Ver detalle</div></div>";
        catalogoDestacadas.appendChild(tarjeta);
        tarjeta.addEventListener('click', function(){
        window.location.href = `detalles.html?foto=${moto.foto}&marca=${moto.marca}&modelo=${moto.modelo}&kilometraje=${moto.kilometraje}&precio=${moto.precio}&descripcion=${moto.descripcion}`;
        });
        return tarjeta;
    });
}


