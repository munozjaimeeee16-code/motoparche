
        const btnPedir = document.getElementById("pedir");
        const formVender = document.getElementById("formVender");

    function whapp(){
        const venderMarca = document.getElementById("marca").value;
        const venderModelo = document.getElementById("modelo").value;
        const venderKilometraje = document.getElementById("kilometraje").value;




        let mensaje = "Hola, quiero vender mi moto " + venderMarca + " " + venderModelo + " con " + venderKilometraje + " de kilometraje";
        let link = "https://wa.me/573136863341?text=" + encodeURIComponent(mensaje);
        window.open(link, "_blank");
    };

btnPedir.addEventListener("click", whapp);